import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Square, History, Calendar, Award, Trash2 } from 'lucide-react';
import { StudyProject, HistoryRecord, PRESET_TAGS } from '../types';
import { formatDurationHMS, formatDurationWords } from '../utils';

interface ProjectDetailPanelProps {
  selectedProject: StudyProject | null;
  historyRecords: HistoryRecord[];
  onStart: (id: string) => void;
  onPause: (id: string) => void;
  onEnd: (id: string) => void;
  onDeleteHistory: (recordId: string) => void;
}

export default function ProjectDetailPanel({
  selectedProject,
  historyRecords,
  onStart,
  onPause,
  onEnd,
  onDeleteHistory,
}: ProjectDetailPanelProps) {
  
  if (!selectedProject) {
    return (
      <div id="detail-panel-empty" className="glass-panel rounded-3xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[500px]">
        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/30 mb-4">
          <Calendar className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-medium text-white/80">未选中学习项目</h3>
        <p className="text-sm text-white/40 mt-2 max-w-xs">
          请在左侧列表选择一个项目，即可查看深度专注详情、控制计时并同步今日历史。
        </p>
      </div>
    );
  }

  const isRunning = selectedProject.status === 'running';
  const isPaused = selectedProject.status === 'paused';
  const hasActiveSession = selectedProject.currentSessionSeconds > 0;

  // Resolve tag style config
  const tagConfig = PRESET_TAGS[selectedProject.tag] || {
    name: selectedProject.tag,
    colorName: 'gray',
    bgClass: 'bg-white/5 hover:bg-white/10',
    textClass: 'text-gray-300',
    borderClass: 'border-white/10'
  };

  // Filter history records for this specific project or display all today?
  // The user prompt says: "显示今日学习记录列表，包含项目名、开始时间、结束时间、持续时长"
  // So displaying ALL today's records on the right panel is perfect, or we can spotlight the list.
  // Let's list today's history records nicely in chronological order!

  return (
    <div id={`detail-panel-${selectedProject.id}`} className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between h-full gap-8">
      {/* 1. Header Segment and Title */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            专注工作台
          </span>
          <span 
            className={`px-3 py-1 text-sm font-medium rounded-full border ${tagConfig.bgClass} ${tagConfig.textClass} ${tagConfig.borderClass}`}
          >
            {selectedProject.tag}
          </span>
        </div>
        
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white via-white/95 to-white/70 bg-clip-text text-transparent">
            {selectedProject.name}
          </h2>
          <p className="text-sm text-white/40 mt-1">
            {isRunning ? '当前专注于此项目计时' : isPaused ? '已临时暂停计时，点击继续' : '准备开始一次专注记录'}
          </p>
        </div>
      </div>

      {/* 2. Primary Stopwatch Clock Display */}
      <div className="flex flex-col items-center justify-center my-4">
        <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full flex items-center justify-center border border-white/5 bg-white/[0.01]">
          {/* Neon circular gradient ring */}
          <div className={`absolute inset-0 rounded-full border-2 transition-all duration-1000 ${
            isRunning 
              ? 'border-blue-500/40 shadow-[inset_0_0_20px_rgba(59,130,246,0.15),0_0_15px_rgba(59,130,246,0.1)]' 
              : isPaused 
              ? 'border-amber-500/30' 
              : 'border-white/10'
          }`} />

          {/* Clock face readouts */}
          <div className="text-center z-10">
            <span className="block text-[10px] uppercase tracking-widest text-white/30 font-medium font-sans mb-1">
              本次时长
            </span>
            <div className="text-4xl md:text-5xl font-bold font-mono text-white tracking-tight tabular-nums">
              {formatDurationHMS(selectedProject.currentSessionSeconds)}
            </div>
            
            {/* Auxiliary status indicator pill */}
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 border border-white/5">
              <span className={`w-2 h-2 rounded-full ${
                isRunning ? 'bg-emerald-500 active-pulse-green' : isPaused ? 'bg-amber-400' : 'bg-white/20'
              }`} />
              <span className="text-[11px] font-medium text-white/60">
                {isRunning ? '进行中' : isPaused ? '已暂停' : '就绪'}
              </span>
            </div>
          </div>
        </div>

        {/* Stopwatch control bar */}
        <div className="flex items-center justify-center gap-4 mt-8 w-full max-w-sm">
          {!isRunning ? (
            <button
              id="detail-start-btn"
              onClick={() => onStart(selectedProject.id)}
              className="flex-1 capsule-btn bg-white hover:bg-white/90 text-slate-950 font-semibold text-sm py-3.5 px-6 flex items-center justify-center gap-2 shadow-lg shadow-white/5 active:scale-95 duration-200"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{isPaused ? '继续计时' : '开始计时'}</span>
            </button>
          ) : (
            <button
              id="detail-pause-btn"
              onClick={() => onPause(selectedProject.id)}
              className="flex-1 capsule-btn bg-amber-500 hover:bg-amber-500/90 text-slate-950 font-semibold text-sm py-3.5 px-6 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 active:scale-95 duration-200"
            >
              <Pause className="w-4 h-4 fill-current" />
              <span>暂时挂起</span>
            </button>
          )}

          <button
            id="detail-end-btn"
            disabled={!hasActiveSession}
            onClick={() => onEnd(selectedProject.id)}
            className={`capsule-btn font-semibold text-sm py-3.5 px-6 flex items-center justify-center gap-2 transition-all duration-200 ${
              hasActiveSession
                ? 'bg-rose-500/20 hover:bg-rose-500/35 border border-rose-500/30 text-rose-300'
                : 'bg-white/5 text-white/20 cursor-not-allowed border border-transparent'
            }`}
          >
            <Square className="w-4 h-4 fill-current" />
            <span>结束并保存</span>
          </button>
        </div>
      </div>

      {/* 3. Comparative accumulated statistics of this project */}
      <div className="grid grid-cols-2 gap-4 border-t border-b border-white/5 py-4">
        <div className="text-center md:text-left md:pl-4">
          <span className="text-[10px] uppercase tracking-wider text-white/30 block">今日在此项目累计</span>
          <span className="text-lg font-bold text-white/90 block font-mono mt-1">
            {formatDurationWords(selectedProject.todaySeconds)}
          </span>
        </div>
        <div className="text-center md:text-right md:pr-4 border-l border-white/5">
          <span className="text-[10px] uppercase tracking-wider text-white/30 block">总累计学时</span>
          <span className="text-lg font-bold text-white/90 block font-mono mt-1">
            {formatDurationWords(selectedProject.totalSeconds)}
          </span>
        </div>
      </div>

      {/* 4. Timeline records lists for today */}
      <div className="flex-1 flex flex-col min-h-[160px] text-left">
        <div className="flex items-center gap-2 mb-3 mt-1 justify-between">
          <div className="flex items-center gap-1.5 text-white/60">
            <History className="w-4 h-4 text-blue-400" />
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/60">今日学习日志 timeline</h4>
          </div>
          <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded-full text-white/40 font-mono">
            {historyRecords.length} 条记录
          </span>
        </div>

        {/* Scrollable logs */}
        <div className="overflow-y-auto max-h-[180px] pr-1 flex-1 flex flex-col gap-2 custom-logs-scroller">
          {historyRecords.length === 0 ? (
            <div className="text-center py-6 text-white/30 border border-dashed border-white/5 rounded-xl flex-1 flex flex-col items-center justify-center">
              <span className="text-[11px]">今日暂无专注存留记录，开启时钟吧！</span>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {historyRecords.map((item, index) => {
                const recTagConfig = PRESET_TAGS[item.tag] || {
                  name: item.tag,
                  colorName: 'gray',
                  bgClass: 'bg-white/5',
                  textClass: 'text-gray-400',
                  borderClass: 'border-white/5'
                };
                return (
                  <div
                    id={`history-row-${item.id}`}
                    key={item.id}
                    className="flex items-start justify-between p-3 rounded-xl bg-white/[0.015] hover:bg-white/[0.03] border border-white/5 transition-all text-xs"
                  >
                    <div className="flex-1 min-w-0 pr-2">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-semibold text-white/80 max-w-[120px] truncate">
                          {item.projectName}
                        </span>
                        <span className={`px-1.5 py-0.2 px-2 text-[9px] font-medium rounded-full ${recTagConfig.bgClass} ${recTagConfig.textClass} scale-90 origin-left`}>
                          {item.tag}
                        </span>
                      </div>
                      <div className="text-[10px] text-white/40 font-mono flex items-center gap-1">
                        <span>{item.startTime}</span>
                        <span> 至 </span>
                        <span>{item.endTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                        +{formatDurationWords(item.durationSeconds)}
                      </span>
                      <button
                        id={`btn-del-record-${item.id}`}
                        onClick={() => onDeleteHistory(item.id)}
                        title="删除此记录"
                        className="p-1 rounded-full text-white/20 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
