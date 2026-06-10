export type TimerStatus = 'idle' | 'running' | 'paused';

export interface StudyProject {
  id: string;
  name: string;
  tag: string; // Let's keep tag as a string
  status: TimerStatus;
  currentSessionSeconds: number; // Running time in the current active session
  todaySeconds: number; // Total seconds accumulated today
  totalSeconds: number; // All-time accumulated seconds
  lastStartedAt?: number; // Milliseconds timestamp of last run start
}

export interface HistoryRecord {
  id: string;
  projectId: string;
  projectName: string;
  tag: string;
  startTime: string; // e.g. "10:34:25"
  endTime: string;   // e.g. "11:15:20"
  durationSeconds: number;
  dateStr: string; // e.g. "2026-06-10" to filter history by day if we want, or default simple string
}

export interface TagConfig {
  name: string;
  colorName: string; // Tailwind color prefix (e.g., 'blue', 'orange')
  bgClass: string;
  textClass: string;
  borderClass: string;
}

export const PRESET_TAGS: Record<string, TagConfig> = {
  '英语': {
    name: '英语',
    colorName: 'emerald',
    bgClass: 'bg-emerald-500/10 hover:bg-emerald-500/20',
    textClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/20'
  },
  '数学': {
    name: '数学',
    colorName: 'indigo',
    bgClass: 'bg-indigo-500/10 hover:bg-indigo-500/20',
    textClass: 'text-indigo-400',
    borderClass: 'border-indigo-500/20'
  },
  '阅读': {
    name: '阅读',
    colorName: 'amber',
    bgClass: 'bg-amber-500/10 hover:bg-amber-500/20',
    textClass: 'text-amber-400',
    borderClass: 'border-amber-500/20'
  },
  '复盘': {
    name: '复盘',
    colorName: 'orange',
    bgClass: 'bg-orange-500/10 hover:bg-orange-500/20',
    textClass: 'text-orange-400',
    borderClass: 'border-orange-500/20'
  },
  '专业课': {
    name: '专业课',
    colorName: 'violet',
    bgClass: 'bg-violet-500/10 hover:bg-violet-500/20',
    textClass: 'text-violet-400',
    borderClass: 'border-violet-500/20'
  },
  '写作': {
    name: '写作',
    colorName: 'cyan',
    bgClass: 'bg-cyan-500/10 hover:bg-cyan-500/20',
    textClass: 'text-cyan-400',
    borderClass: 'border-cyan-500/20'
  }
};
