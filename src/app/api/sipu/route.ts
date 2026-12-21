import { NextRequest } from "next/server";
import { SIPU_SYSTEM_INSTRUCTION } from "@/lib/sipuContext";

export const runtime = "nodejs";

interface IncomingMessage {
  role: "user" | "model";
  text: string;
}

interface GeminiStreamPart {
  text?: string;
}

interface GeminiStreamChunk {
  candidates?: {
    content?: {
      parts?: GeminiStreamPart[];
    };
  }[];
}

const MODEL_CHAIN: {
  model: string;
  connectTimeoutMs: number;
  thinkingLevel?: "LOW" | "MINIMAL";
}[] = [
  { model: "gemini-3.8-flash", connectTimeoutMs: 2800, thinkingLevel: "LOW" },
  { model: "gemini-4-hydrogen", connectTimeoutMs: 2800, thinkingLevel: "LOW" },
  { model: "gemini-3.5-flash-lite", connectTimeoutMs: 9000, thinkingLevel: "MINIMAL" },
  { model: "gemini-flash-latest", connectTimeoutMs: 9000 },
];

function extractDeltaFromSseBuffer(
  buffer: string,
  onDelta: (delta: string) => void
): string {
  const lines = buffer.split(/\r?\n/);
  const remainder = lines.pop() ?? "";

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line.startsWith("data:")) continue;
    const jsonStr = line.slice(5).trim();
    if (!jsonStr || jsonStr === "[DONE]") continue;

    try {
      const parsed = JSON.parse(jsonStr) as GeminiStreamChunk;
      const parts = parsed.candidates?.[0]?.content?.parts;
      if (!parts) continue;
      for (const part of parts) {
        if (part.text) onDelta(part.text);
      }
    } catch {
      // Ignore partial or non-JSON keepalive frames
    }
  }

  return remainder;
}

async function openWorkingModelStream(
  apiKey: string,
  contents: { role: "user" | "model"; parts: { text: string }[] }[]
): Promise<{
  model: string;
  reader: ReadableStreamDefaultReader<Uint8Array>;
  initialChunk: Uint8Array;
  decoder: TextDecoder;
} | null> {
  for (const entry of MODEL_CHAIN) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), entry.connectTimeoutMs);

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${entry.model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`;
      const generationConfig: Record<string, unknown> = {
        temperature: 0.45,
        maxOutputTokens: 600,
      };
      if (entry.thinkingLevel) {
        generationConfig.thinkingConfig = {
          thinkingLevel: entry.thinkingLevel,
        };
      }

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SIPU_SYSTEM_INSTRUCTION }],
          },
          contents,
          generationConfig,
        }),
      });

      if (!res.ok || !res.body) {
        await res.body?.cancel();
        clearTimeout(timer);
        continue;
      }

      const reader = res.body.getReader();
      const firstRead = await reader.read();
      clearTimeout(timer);

      if (firstRead.done || !firstRead.value) {
        reader.releaseLock();
        continue;
      }

      return {
        model: entry.model,
        reader,
        initialChunk: firstRead.value,
        decoder: new TextDecoder(),
      };
    } catch {
      clearTimeout(timer);
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "SIPU API key is not configured on the server." },
      { status: 500 }
    );
  }

  let body: { messages?: unknown };
  try {
    body = (await req.json()) as { messages?: unknown };
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!Array.isArray(body.messages)) {
    return Response.json(
      { error: "Expected a messages array." },
      { status: 400 }
    );
  }

  const sanitized = body.messages
    .filter((m): m is IncomingMessage => {
      if (!m || typeof m !== "object") return false;
      const role = (m as IncomingMessage).role;
      const text = (m as IncomingMessage).text;
      return (
        (role === "user" || role === "model") &&
        typeof text === "string" &&
        text.trim().length > 0
      );
    })
    .slice(-12)
    .map((m) => ({
      role: m.role,
      parts: [{ text: m.text.trim().slice(0, 1500) }],
    }));

  if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== "user") {
    return Response.json(
      { error: "Last message must be a non-empty user question." },
      { status: 400 }
    );
  }

  const streamHandle = await openWorkingModelStream(apiKey, sanitized);
  if (!streamHandle) {
    return Response.json(
      { error: "SIPU is temporarily busy right now. Please try again in a moment." },
      { status: 503 }
    );
  }

  const encoder = new TextEncoder();
  const { model, reader, initialChunk, decoder } = streamHandle;

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sseBuffer = "";

      const emitDelta = (delta: string) => {
        const tokens = delta.match(/\S+\s*|\s+/g) ?? [delta];
        for (const token of tokens) {
          const payload = JSON.stringify({ delta: token, model });
          controller.enqueue(encoder.encode(`data: ${payload}\n\n`));
        }
      };

      try {
        sseBuffer += decoder.decode(initialChunk, { stream: true });
        sseBuffer = extractDeltaFromSseBuffer(sseBuffer, emitDelta);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          sseBuffer += decoder.decode(value, { stream: true });
          sseBuffer = extractDeltaFromSseBuffer(sseBuffer, emitDelta);
        }

        sseBuffer += decoder.decode();
        if (sseBuffer.trim()) {
          extractDeltaFromSseBuffer(`${sseBuffer}\n`, emitDelta);
        }

        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ done: true, model })}\n\n`)
        );
        controller.close();
      } catch {
        controller.enqueue(
          encoder.encode(
            `data: ${JSON.stringify({ error: "Stream interrupted." })}\n\n`
          )
        );
        controller.close();
      } finally {
        reader.releaseLock();
      }
    },
    async cancel() {
      await reader.cancel();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Sipu-Model": model,
    },
  });
}
