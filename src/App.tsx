import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Sparkles, 
  Clock, 
  Briefcase, 
  BookOpen, 
  TrendingUp, 
  Calendar,
  Layers,
  Award
} from 'lucide-react';
import { StudyProject, HistoryRecord, PRESET_TAGS } from './types';
import { getInitialProjects, formatDurationWords, getGreetingMessage } from './utils';
import GlowBackground from './components/GlowBackground';
import ProjectCard from './components/ProjectCard';
import DashboardStats from './components/DashboardStats';
import ProjectDetailPanel from './components/ProjectDetailPanel';
import ProjectModal from './components/ProjectModal';
import ConfirmDialog from './components/ConfirmDialog';

export default function App() {
  // --- 1. State Declarations ---
  const [projects, setProjects] = useState<StudyProject[]>(() => {
    try {
      const stored = localStorage.getItem('study_timer_projects');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn("Failed to load study projects from localStorage", e);
    }
    return getInitialProjects();
  });

  const [history, setHistory] = useState<HistoryRecord[]>(() => {
    try {
      const stored = localStorage.getItem('study_timer_history');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn("Failed to load history from localStorage", e);
    }
    return [];
  });

  const [selectedProjectId, setSelectedProjectId] = useState<string>(() => {
    return projects.length > 0 ? projects[0].id : '';
  });

  const [filterTag, setFilterTag] = useState<string>('全部');
  const [greeting, setGreeting] = useState('');
  const [currentTimeStr, setCurrentTimeStr] = useState('');

  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState<StudyProject | null>(null);

  // Deletion confirm state
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<StudyProject | null>(null);

  // --- 2. Live Time Clock & Welcoming Message ---
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setGreeting(getGreetingMessage(now.getHours()));
      
      const options: Intl.DateTimeFormatOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        weekday: 'long' 
      };
      setCurrentTimeStr(now.toLocaleDateString('zh-CN', options));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 60000); // update every minute
    return () => clearInterval(interval);
  }, []);

  // --- 3. Optimized React Timer Interval Ticker ---
  // Ticks only when a running timer actually exists to prevent useless idle loops!
  const hasRunningTimer = projects.some(p => p.status === 'running');

  useEffect(() => {
    if (!hasRunningTimer) return;

    const tickInterval = setInterval(() => {
      setProjects(prevProjects => 
        prevProjects.map(p => {
          if (p.status === 'running') {
            return {
              ...p,
              currentSessionSeconds: p.currentSessionSeconds + 1,
              todaySeconds: p.todaySeconds + 1,
              totalSeconds: p.totalSeconds + 1,
            };
          }
          return p;
        })
      );
    }, 1000);

    return () => clearInterval(tickInterval);
  }, [hasRunningTimer]);

  // --- 4. Synchronization Persistence with LocalStorage ---
  useEffect(() => {
    localStorage.setItem('study_timer_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('study_timer_history', JSON.stringify(history));
  }, [history]);

  // --- 5. Interactive Event Handlers ---

  // Timer: Start
  const handleStartTimer = (id: string) => {
    setProjects(prev => 
      prev.map(p => {
        if (p.id === id) {
          return { ...p, status: 'running', lastStartedAt: Date.now() };
        }
        if (p.status === 'running') {
          // Pause currently active items to ensure only ONE runs at a time
          return { ...p, status: 'paused' };
        }
        return p;
      })
    );
  };

  // Timer: Pause
  const handlePauseTimer = (id: string) => {
    setProjects(prev => 
      prev.map(p => {
        if (p.id === id) {
          return { ...p, status: 'paused' };
        }
        return p;
      })
    );
  };

  // Timer: End (and append to History Timeline log)
  const handleEndTimer = (id: string) => {
    const targetProject = projects.find(p => p.id === id);
    if (!targetProject) return;

    if (targetProject.currentSessionSeconds > 0) {
      const endTime = new Date();
      const startTime = new Date(endTime.getTime() - targetProject.currentSessionSeconds * 1000);

      const formatClock = (d: Date) => {
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const ss = String(d.getSeconds()).padStart(2, '0');
        return `${hh}:${mm}:${ss}`;
      };

      const newRecord: HistoryRecord = {
        id: `record-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        projectId: id,
        projectName: targetProject.name,
        tag: targetProject.tag,
        startTime: formatClock(startTime),
        endTime: formatClock(endTime),
        durationSeconds: targetProject.currentSessionSeconds,
        dateStr: endTime.toISOString().split('T')[0]
      };

      setHistory(prev => [newRecord, ...prev]);
    }

    // Reset status and session counter
    setProjects(prev => 
      prev.map(p => {
        if (p.id === id) {
          return {
            ...p,
            status: 'idle',
            currentSessionSeconds: 0,
            lastStartedAt: undefined
          };
        }
        return p;
      })
    );
  };

  // Deleting timeline record manually
  const handleDeleteHistory = (recordId: string) => {
    setHistory(prev => prev.filter(r => r.id !== recordId));
  };

  // CRUD: Add project
  const handleSaveAddProject = (name: string, tag: string) => {
    const newProj: StudyProject = {
      id: `p-${Date.now()}`,
      name,
      tag,
      status: 'idle',
      currentSessionSeconds: 0,
      todaySeconds: 0,
      totalSeconds: 0
    };
    setProjects(prev => [...prev, newProj]);
    setSelectedProjectId(newProj.id); // Auto-jump focus to new card
  };

  // CRUD: Edit project triggers
  const handleSaveEditProject = (name: string, tag: string) => {
    if (!projectToEdit) return;
    setProjects(prev => 
      prev.map(p => {
        if (p.id === projectToEdit.id) {
          return { ...p, name, tag };
        }
        return p;
      })
    );
    setProjectToEdit(null);
  };

  // CRUD: Delete project triggers
  const handleConfirmDeleteProject = () => {
    if (!projectToDelete) return;
    
    // Remove project
    setProjects(prev => prev.filter(p => p.id !== projectToDelete.id));
    
    // Automatically reset selection if deleted item was selected
    if (selectedProjectId === projectToDelete.id) {
      const remaining = projects.filter(p => p.id !== projectToDelete.id);
      setSelectedProjectId(remaining.length > 0 ? remaining[0].id : '');
    }
    
    setProjectToDelete(null);
  };

  // Total daily accumulated state across ALL cards in seconds
  const todayTotalSeconds = projects.reduce((total, p) => total + p.todaySeconds, 0);

  // Completed items count today (or rather number of unique active items with logged today values)
  const completedProjectsCount = projects.filter(p => p.todaySeconds > 0).length;

  // Active working project
  const activeProject = projects.find(p => p.status === 'running') || null;

  // Currently focused selected project
  const selectedProject = projects.find(p => p.id === selectedProjectId) || null;

  // Filtered projects list to render on left grid
  const filteredProjects = projects.filter(p => {
    if (filterTag === '全部') return true;
    return p.tag === filterTag;
  });

  return (
    <div id="study-timer-dashboard-main" className="relative min-h-screen px-4 py-8 md:p-8 lg:p-12 font-sans overflow-y-auto">
      {/* 1. Animated aesthetic background glowing layer */}
      <GlowBackground />

      {/* 2. Top Navigation Bar / Branding */}
      <div id="top-branding-bar" className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white/[0.02] border border-white/5 p-5 pr-8 rounded-3xl backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 text-white/50 text-xs font-semibold uppercase tracking-widest leading-none mb-1.5">
            <Sparkles className="w-4.5 h-4.5 text-blue-400" />
            <span>Time Canvas • 专注艺术级看板</span>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text text-transparent">
            学习项目计时面板
          </h1>
        </div>

        {/* Dynamic Greeting & Live Clock info */}
        <div className="text-left md:text-right border-l md:border-l-0 md:border-r border-white/10 pl-4 pr-0 md:pl-0 md:pr-4">
          <p className="text-sm font-medium text-blue-400 font-sans tracking-wide">
            {greeting}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-white/40 mt-1">
            <Calendar className="w-3.5 h-3.5 text-white/30" />
            <span>{currentTimeStr || '2026年6月10日 星期三'}</span>
          </div>
        </div>
      </div>

      {/* 3. Integrated Watch-style statistics indicator bar */}
      <div className="max-w-7xl mx-auto">
        <DashboardStats 
          todaySeconds={todayTotalSeconds}
          completedCount={completedProjectsCount}
          activeProjectName={activeProject ? activeProject.name : null}
          greetingMessage={greeting}
        />
      </div>

      {/* 4. Double Splitted Workspace Grid layout */}
      <div id="primary-grid-layout" className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* --- LEFT HAND SECTION: STUDY PROJECTS GRID (7 Columns) --- */}
        <section id="left-section-projects-area" className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center justify-between flex-wrap gap-4 bg-white/[0.015] border border-white/5 p-4 rounded-2xl backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-400" />
              <h2 className="text-base font-semibold text-white/90">
                学习计划库
              </h2>
              <span className="text-xs text-white/40 bg-white/5 px-2 py-0.5 rounded-full font-mono">
                {projects.length} 项
              </span>
            </div>

            {/* Quick Action: New project button */}
            <button
              id="add-project-trigger-btn"
              onClick={() => setIsAddOpen(true)}
              className="capsule-btn px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold shadow-lg shadow-blue-500/10 flex items-center gap-1.5 transition-all duration-200"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>新增项目</span>
            </button>
          </div>

          {/* Filtering quick tabs row */}
          <div id="filter-tabs-bar" className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full custom-filter-scrollbar scroll-m-0">
            {['全部', ...Object.keys(PRESET_TAGS)].map((tagKey) => {
              const isSelected = filterTag === tagKey;
              return (
                <button
                  id={`filter-tag-pill-${tagKey}`}
                  key={tagKey}
                  onClick={() => setFilterTag(tagKey)}
                  className={`px-4 py-1.5 text-xs rounded-full cursor-pointer border transition-all duration-200 shrink-0 ${
                    isSelected
                      ? 'bg-white/10 text-white border-white/20 font-medium shadow-md shadow-black/10'
                      : 'bg-white/[0.02] text-white/50 border-transparent hover:border-white/5 hover:text-white/85'
                  }`}
                >
                  {tagKey}
                </button>
              );
            })}
          </div>

          {/* Study Projects list or empty alert */}
          <div id="projects-grid-root" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProjects.length === 0 ? (
                <div id="filtered-projects-empty" className="col-span-full py-16 text-center border border-dashed border-white/5 bg-white/[0.01] rounded-3xl flex flex-col items-center justify-center">
                  <span className="text-sm text-white/30">
                    该分类标签下暂无学习项目
                  </span>
                  <button
                    id="inner-add-project-btn"
                    onClick={() => {
                      setFilterTag('全部');
                      setIsAddOpen(true);
                    }}
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors mt-3 font-semibold underline"
                  >
                    立即新增一个项目 +
                  </button>
                </div>
              ) : (
                filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isActiveSelection={selectedProjectId === project.id}
                    onSelect={() => setSelectedProjectId(project.id)}
                    onStart={() => handleStartTimer(project.id)}
                    onPause={() => handlePauseTimer(project.id)}
                    onEnd={() => handleEndTimer(project.id)}
                    onEdit={() => {
                      setProjectToEdit(project);
                      setIsEditOpen(true);
                    }}
                    onDelete={() => {
                      setProjectToDelete(project);
                      setIsConfirmOpen(true);
                    }}
                  />
                ))
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* --- RIGHT HAND SECTION: SELECTED PROJECT DETAILS (5 Columns) --- */}
        <section id="right-section-workspace-area" className="lg:col-span-5 h-full">
          <ProjectDetailPanel
            selectedProject={selectedProject}
            historyRecords={history}
            onStart={handleStartTimer}
            onPause={handlePauseTimer}
            onEnd={handleEndTimer}
            onDeleteHistory={handleDeleteHistory}
          />
        </section>

      </div>

      {/* FOOTER credit and legal tag */}
      <footer id="branding-footer" className="max-w-7xl mx-auto mt-16 pt-6 border-t border-white/5 text-center text-xs text-white/30 font-sans tracking-wide">
        <p>iOS • visionOS 风格研习专注工坊面板</p>
        <p className="mt-1 flex items-center justify-center gap-1.5 font-mono text-[10px]">
          <span>© 100% Client-Side Local State Persistence</span>
          <span>•</span>
          <span>No Backend Analytics</span>
        </p>
      </footer>

      {/* --- 5. Modal and Alerts Overlays --- */}

      {/* A. Create Project Modal */}
      <ProjectModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSave={handleSaveAddProject}
        isEditMode={false}
      />

      {/* B. Edit Project Modal */}
      {projectToEdit && (
        <ProjectModal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setProjectToEdit(null);
          }}
          onSave={handleSaveEditProject}
          initialName={projectToEdit.name}
          initialTag={projectToEdit.tag}
          isEditMode={true}
        />
      )}

      {/* C. Delete Confirm Modal */}
      {projectToDelete && (
        <ConfirmDialog
          isOpen={isConfirmOpen}
          onClose={() => {
            setIsConfirmOpen(false);
            setProjectToDelete(null);
          }}
          onConfirm={handleConfirmDeleteProject}
          title="确认删除该学习计划吗？"
          message={`您正准备删除学习项目「${projectToDelete.name}」。
          此操作将彻底移除本项目的详情卡片以及今日专注时间累加器，且不可撤销。`}
        />
      )}
    </div>
  );
}
