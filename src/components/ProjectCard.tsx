import React from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Square, Edit2, Trash2, Clock } from 'lucide-react';
import { StudyProject, PRESET_TAGS } from '../types';
import { formatDurationHMS, formatDurationWords } from '../utils';

interface ProjectCardProps {
  key?: string;
  project: StudyProject;
  isActiveSelection: boolean;
  onSelect: () => void;
  onStart: () => void;
  onPause: () => void;
  onEnd: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ProjectCard({
  project,
  isActiveSelection,
  onSelect,
  onStart,
  onPause,
  onEnd,
  onEdit,
  onDelete,
}: ProjectCardProps) {
  const isRunning = project.status === 'running';
  const isPaused = project.status === 'paused';
  const hasActiveSession = project.currentSessionSeconds > 0;

  // Resolve tag style config
  const tagConfig = PRESET_TAGS[project.tag] || {
    name: project.tag,
    colorName: 'gray',
    bgClass: 'bg-white/5 hover:bg-white/10',
    textClass: 'text-gray-300',
    borderClass: 'border-white/10'
  };

  return (
    <motion.div
      id={`project-card-${project.id}`}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      onClick={onSelect}
      className={`relative cursor-pointer rounded-2xl flex flex-col justify-between p-5 transition-all duration-300 border ${
        isRunning
          ? 'bg-white/[0.07] border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.25)]'
          : isActiveSelection
          ? 'bg-white/[0.05] border-white/20'
          : 'bg-white/[0.02] border-white/5 hover:border-white/10'
      }`}
    >
      {/* Top row: Name & Tag */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-white/90 truncate leading-snug">
              {project.name}
            </h3>
          </div>
          <span 
            className={`px-2.5 py-0.5 text-xs font-medium rounded-full border ${tagConfig.bgClass} ${tagConfig.textClass} ${tagConfig.borderClass} transition-colors duration-200`}
          >
            {project.tag}
          </span>
        </div>

        {/* Status display / Timing count */}
        <div className="flex items-center gap-1.5 mt-1 text-sm">
          {isRunning ? (
            <div className="flex items-center gap-1.5 text-emerald-400 font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 active-pulse-green" />
              <span>进行中: {formatDurationHMS(project.currentSessionSeconds)}</span>
            </div>
          ) : isPaused ? (
            <div className="flex items-center gap-1.5 text-amber-400 font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>已暂停: {formatDurationHMS(project.currentSessionSeconds)}</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-white/40">
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span>空闲</span>
            </div>
          )}
        </div>
      </div>

      {/* Middle Row: Stats summaries */}
      <div className="mt-4 pt-3 border-t border-white/5 flex justify-between text-xs text-white/50">
        <div>
          <span className="block text-[10px] uppercase tracking-wider text-white/30">今日累计</span>
          <span className="font-semibold text-white/80 mt-0.5 block font-mono">
            {formatDurationWords(project.todaySeconds)}
          </span>
        </div>
        <div className="text-right">
          <span className="block text-[10px] uppercase tracking-wider text-white/30">总累计</span>
          <span className="font-semibold text-white/80 mt-0.5 block font-mono">
            {formatDurationWords(project.totalSeconds)}
          </span>
        </div>
      </div>

      {/* Bottom Row Actions */}
      <div className="mt-4 flex items-center justify-between gap-3">
        {/* Quick action capsule controls */}
        <div className="flex items-center gap-1 bg-black/20 p-1 rounded-full border border-white/5">
          {/* Start / Continue Button */}
          {!isRunning ? (
            <button
              id={`btn-start-${project.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onStart();
              }}
              title="开始计时"
              className="p-1.5 px-3 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 hover:text-emerald-300 text-xs font-medium flex items-center gap-1 transition-all duration-200"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>开始</span>
            </button>
          ) : (
            /* Pause Button */
            <button
              id={`btn-pause-${project.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onPause();
              }}
              title="暂停计时"
              className="p-1.5 px-3 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 hover:text-amber-300 text-xs font-medium flex items-center gap-1 transition-all duration-200"
            >
              <Pause className="w-3 h-3 fill-current" />
              <span>暂停</span>
            </button>
          )}

          {/* End Session Button */}
          <button
            id={`btn-end-${project.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onEnd();
            }}
            disabled={!hasActiveSession}
            title={hasActiveSession ? "结束并存入记录" : "无当前活动记录"}
            className={`p-1.5 px-3 rounded-full text-xs font-medium flex items-center gap-1 transition-all duration-200 ${
              hasActiveSession
                ? 'bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 hover:text-rose-300'
                : 'bg-white/5 text-white/20 cursor-not-allowed'
            }`}
          >
            <Square className="w-3 h-3 fill-current" />
            <span>结束</span>
          </button>
        </div>

        {/* Editing and Deletion controls */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200 card-utility-btns">
          {/* We'll show these utility buttons inline by default but elegant/subtle */}
          <button
            id={`btn-edit-${project.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            title="修改项目信息"
            className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors duration-150"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          
          <button
            id={`btn-delete-${project.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            title="删除项目"
            className="p-2 rounded-full hover:bg-rose-500/10 text-rose-400/70 hover:text-rose-400 transition-colors duration-150"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
