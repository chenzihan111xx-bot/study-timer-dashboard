/**
 * Helper to Pad numeric values with leading zero
 */
export const padZero = (num: number): string => {
  return num < 10 ? `0${num}` : `${num}`;
};

/**
 * Formats seconds into HH:MM:SS (e.g. "02:15:09")
 */
export const formatDurationHMS = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;
};

/**
 * Formats seconds into a short readable text like "1小时20分30秒" or "45分12秒"
 */
export const formatDurationWords = (totalSeconds: number): string => {
  if (totalSeconds <= 0) return '0秒';
  
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  const parts: string[] = [];
  if (hours > 0) {
    parts.push(`${hours}小时`);
  }
  if (minutes > 0 || hours > 0) {
    parts.push(`${minutes}分`);
  }
  parts.push(`${seconds}秒`);
  
  return parts.join(' ');
};

/**
 * Gets a friendly welcome greeting based on current time
 */
export const getGreetingMessage = (hour: number = new Date().getHours()): string => {
  if (hour < 5) return '夜深了，注意休息';
  if (hour < 9) return '早晨好，开启高效的一天';
  if (hour < 12) return '上午好，专注学习时间';
  if (hour < 14) return '中午好，适当午休精力更充沛';
  if (hour < 18) return '下午好，继续保持好状态';
  if (hour < 22) return '晚上好，今天收获满满';
  return '夜深了，规划一下明天吧';
};

/**
 * Generates initial preset study projects
 */
import { StudyProject } from './types';

export const getInitialProjects = (): StudyProject[] => {
  return [
    {
      id: 'p1',
      name: '背单词',
      tag: '英语',
      status: 'idle',
      currentSessionSeconds: 0,
      todaySeconds: 0,
      totalSeconds: 0,
    },
    {
      id: 'p2',
      name: '高数作业',
      tag: '数学',
      status: 'idle',
      currentSessionSeconds: 0,
      todaySeconds: 0,
      totalSeconds: 0,
    },
    {
      id: 'p3',
      name: '英语阅读',
      tag: '英语',
      status: 'idle',
      currentSessionSeconds: 0,
      todaySeconds: 0,
      totalSeconds: 0,
    },
    {
      id: 'p4',
      name: '复盘错题',
      tag: '复盘',
      status: 'idle',
      currentSessionSeconds: 0,
      todaySeconds: 0,
      totalSeconds: 0,
    },
    {
      id: 'p5',
      name: '专业课预习',
      tag: '专业课',
      status: 'idle',
      currentSessionSeconds: 0,
      todaySeconds: 0,
      totalSeconds: 0,
    },
    {
      id: 'p6',
      name: '论文/报告写作',
      tag: '写作',
      status: 'idle',
      currentSessionSeconds: 0,
      todaySeconds: 0,
      totalSeconds: 0,
    },
  ];
};
