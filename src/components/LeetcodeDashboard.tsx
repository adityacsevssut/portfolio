"use client";

import { motion } from "framer-motion";
import { ExternalLink, Trophy, Flame, Award, TrendingUp } from "lucide-react";

export function LeetcodeDashboard() {
  // Real User Data (Synced from LeetCode profile screenshot)
  const stats = {
    totalSolved: 464,
    totalQuestions: 4138,
    attempting: 5,
    easy: { solved: 194, total: 979, color: "#00b8a3" },
    medium: { solved: 220, total: 2160, color: "#ffc01e" },
    hard: { solved: 50, total: 999, color: "#ff375f" },
    globalRank: "256,438",
    contestRating: "1,540",
    contestGlobalRank: "309,014 / 894,850",
    contestsAttended: 16,
    topPercentage: "Top 34.92%",
    badges: 7,
    recentBadge: "200 Days Badge 2026",
    submissionsPastYear: 779,
    activeDays: 205,
    maxStreak: 168,
  };

  return (
    <section id="leetcode" className="scroll-mt-20 py-20 bg-[#0A0A0A]/50 border-t border-[#262626] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center justify-center text-center mb-12 gap-5">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-mono text-white flex items-center justify-center gap-3">
              <span className="text-[#FFA116]">{"{ }"}</span>
              LeetCode
            </h2>
            <p className="text-[var(--color-text-secondary)] mt-3 font-mono text-sm md:text-base">
              {"// DSA Problem Solving & Competitions • @adityacsevssut"}
            </p>
          </div>
          <a 
            href="https://leetcode.com/u/adityacsevssut/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#FFA116]/10 text-[#FFA116] border border-[#FFA116]/30 hover:bg-[#FFA116]/20 transition-colors font-mono font-bold text-sm shadow-[0_0_15px_rgba(255,161,22,0.15)]"
          >
            View Profile <ExternalLink size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          
          {/* Ring Chart Panel */}
          <div className="bg-[#121212] border border-[#262626] rounded-xl p-6 shadow-xl flex flex-col sm:flex-row items-center gap-8 hover:border-[#333] transition-colors">
            
            {/* SVG Donut Chart */}
            <div className="flex flex-col items-center gap-2.5 flex-shrink-0">
              <div className="relative w-36 h-36">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background Track */}
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#262626" strokeWidth="6" />
                  
                  {/* Hard (Red) */}
                  <circle 
                    cx="50" cy="50" r="40" fill="transparent" stroke={stats.hard.color} strokeWidth="6"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - (stats.easy.solved + stats.medium.solved + stats.hard.solved) / stats.totalQuestions)}`}
                    className="transition-all duration-1000 ease-out"
                  />
                  
                  {/* Medium (Yellow) */}
                  <circle 
                    cx="50" cy="50" r="40" fill="transparent" stroke={stats.medium.color} strokeWidth="6"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - (stats.easy.solved + stats.medium.solved) / stats.totalQuestions)}`}
                    className="transition-all duration-1000 ease-out"
                  />

                  {/* Easy (Teal) */}
                  <circle 
                    cx="50" cy="50" r="40" fill="transparent" stroke={stats.easy.color} strokeWidth="6"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - stats.easy.solved / stats.totalQuestions)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-white leading-none">{stats.totalSolved}</span>
                  <span className="text-[10px] text-[var(--color-text-secondary)] font-mono mt-1 mb-1">/ {stats.totalQuestions}</span>
                  <span className="text-xs text-[#00b8a3] font-mono">Solved</span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-[var(--color-text-secondary)] bg-[#1A1A1A] border border-[#262626] px-2.5 py-0.5 rounded-full">
                {stats.attempting} Attempting
              </span>
            </div>

            {/* Problem Breakdown */}
            <div className="flex-1 w-full flex flex-col gap-3">
              {[
                { label: "Easy", solved: stats.easy.solved, total: stats.easy.total, color: stats.easy.color },
                { label: "Medium", solved: stats.medium.solved, total: stats.medium.total, color: stats.medium.color },
                { label: "Hard", solved: stats.hard.solved, total: stats.hard.total, color: stats.hard.color }
              ].map(level => (
                <div key={level.label} className="flex flex-col gap-1 w-full">
                  <div className="flex justify-between text-xs font-mono">
                    <span style={{ color: level.color }}>{level.label}</span>
                    <span className="text-white font-bold">{level.solved} <span className="text-[#666] font-normal">/ {level.total}</span></span>
                  </div>
                  <div className="w-full bg-[#262626] h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(level.solved / level.total) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: level.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Panel (Rank, Contest Rating, Streak, Badges) */}
          <div className="bg-[#121212] border border-[#262626] rounded-xl p-5 shadow-xl grid grid-cols-2 gap-4 lg:col-span-1 hover:border-[#333] transition-colors">
            <div className="bg-[#050505] border border-[#262626] rounded-lg p-4 flex flex-col items-center justify-center text-center">
              <Trophy size={20} className="text-[#FFA116] mb-2" />
              <span className="text-[var(--color-text-secondary)] text-xs font-mono mb-1">Global Rank</span>
              <span className="text-2xl font-bold text-white">{stats.globalRank}</span>
              <span className="text-[11px] font-mono text-[#737373] mt-1">Profile Rank</span>
            </div>

            <div className="bg-[#050505] border border-[#262626] rounded-lg p-4 flex flex-col items-center justify-center text-center">
              <TrendingUp size={20} className="text-[#FFA116] mb-2" />
              <span className="text-[var(--color-text-secondary)] text-xs font-mono mb-1">Contest Rating</span>
              <span className="text-2xl font-bold text-white">{stats.contestRating}</span>
              <span className="text-[11px] font-mono text-[#FFA116] mt-1">{stats.topPercentage}</span>
            </div>

            <div className="bg-[#050505] border border-[#262626] rounded-lg p-4 flex flex-col items-center justify-center text-center">
              <Flame size={20} className="text-[#ff375f] mb-2" />
              <span className="text-[var(--color-text-secondary)] text-xs font-mono mb-1">Max Streak</span>
              <span className="text-2xl font-bold text-white">{stats.maxStreak} <span className="text-xs font-normal text-[#737373]">days</span></span>
              <span className="text-[11px] font-mono text-[#00b8a3] mt-1">{stats.activeDays} active days</span>
            </div>

            <div className="bg-[#050505] border border-[#262626] rounded-lg p-4 flex flex-col items-center justify-center text-center">
              <Award size={20} className="text-[#00b8a3] mb-2" />
              <span className="text-[var(--color-text-secondary)] text-xs font-mono mb-1">Badges</span>
              <span className="text-2xl font-bold text-white">{stats.badges}</span>
              <span className="text-[11px] font-mono text-[#737373] mt-1 truncate max-w-full">{stats.recentBadge}</span>
            </div>
          </div>

        </div>

        {/* Contest & Annual Submissions Strip */}
        <div className="max-w-5xl mx-auto mt-6 bg-[#121212] border border-[#262626] rounded-xl px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-white font-mono">{stats.submissionsPastYear}</span>
            <span className="text-xs text-[var(--color-text-secondary)] font-mono">Submissions in Past Year</span>
          </div>
          <div className="flex flex-col items-center justify-center sm:border-x sm:border-[#262626]">
            <span className="text-lg font-bold text-white font-mono">{stats.contestsAttended}</span>
            <span className="text-xs text-[var(--color-text-secondary)] font-mono">Contests Attended</span>
          </div>
          <div className="flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-white font-mono">{stats.contestGlobalRank}</span>
            <span className="text-xs text-[var(--color-text-secondary)] font-mono">Contest Global Ranking</span>
          </div>
        </div>
      </div>
    </section>
  );
}
