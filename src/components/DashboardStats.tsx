import React from 'react';
import { motion } from 'motion/react';
import { Clock, CheckCircle2, Zap, Heart } from 'lucide-react';
import { formatDurationWords } from '../utils';

interface DashboardStatsProps {
  todaySeconds: number;
  completedCount: number;
  activeProjectName: string | null;
  greetingMessage: string;
}

export default function DashboardStats({
  todaySeconds,
  completedCount,
  activeProjectName,
  greetingMessage,
}: DashboardStatsProps) {
  // Convert seconds to readable text
  const formattedTodayTime = formatDurationWords(todaySeconds);

  return (
    <div id="stats-dashboard-row" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Stat 1: Total Study Duration Today */}
      <motion.div
        id="stat-card-total-time"
        whileHover={{ y: -2 }}
        className="glass-card rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden"
      >
        <div className="p-3.5 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/15">
          <Clock className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-medium text-white/40 block uppercase tracking-wider">
            今日专注时长
          </span>
          <span className="text-xl font-bold text-white mt-1 block font-mono">
            {todaySeconds > 0 ? formattedTodayTime : '0秒'}
          </span>
        </div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl -mr-4 -mt-4 pointer-events-none" />
      </motion.div>

      {/* Stat 2: Number of projects studied today */}
      <motion.div
        id="stat-card-projects-count"
        whileHover={{ y: -2 }}
        className="glass-card rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden"
      >
        <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-medium text-white/40 block uppercase tracking-wider">
            今日已开始项目
          </span>
          <span className="text-xl font-bold text-white mt-1 block font-mono">
            {completedCount} <span className="text-xs font-normal text-white/40">个</span>
          </span>
        </div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl -mr-4 -mt-4 pointer-events-none" />
      </motion.div>

      {/* Stat 3: Active timing project indicator */}
      <motion.div
        id="stat-card-active-project"
        whileHover={{ y: -2 }}
        className={`glass-card rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden transition-all duration-300 ${
          activeProjectName ? 'border-amber-500/30 bg-amber-500/[0.02]' : 'border-white/5'
        }`}
      >
        <div className={`p-3.5 rounded-2xl border transition-colors duration-300 ${
          activeProjectName 
            ? 'bg-amber-500/10 text-amber-400 border-amber-500/15'
            : 'bg-white/5 text-white/30 border-white/5'
        }`}>
          <Zap className={`w-6 h-6 ${activeProjectName ? 'active-pulse-green' : ''}`} />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium text-white/40 block uppercase tracking-wider">
            当前进行中
          </span>
          <span className="text-xl font-bold text-white mt-1 block truncate">
            {activeProjectName || '深度静心中'}
          </span>
        </div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl -mr-4 -mt-4 pointer-events-none" />
      </motion.div>
    </div>
  );
}
