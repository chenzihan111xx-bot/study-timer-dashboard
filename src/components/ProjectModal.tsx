import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Edit3, Tag } from 'lucide-react';
import { PRESET_TAGS } from '../types';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, tag: string) => void;
  initialName?: string;
  initialTag?: string;
  isEditMode?: boolean;
}

export default function ProjectModal({
  isOpen,
  onClose,
  onSave,
  initialName = '',
  initialTag = '英语',
  isEditMode = false,
}: ProjectModalProps) {
  const [name, setName] = useState(initialName);
  const [tag, setTag] = useState(initialTag);
  const [customTag, setCustomTag] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [error, setError] = useState('');

  // Sync state with props when opening modal or switching project
  useEffect(() => {
    if (isOpen) {
      setName(initialName);
      setError('');
      
      const isPreset = Object.keys(PRESET_TAGS).includes(initialTag);
      if (isPreset) {
        setTag(initialTag);
        setShowCustomInput(false);
        setCustomTag('');
      } else {
        setTag('自定义');
        setCustomTag(initialTag);
        setShowCustomInput(true);
      }
    }
  }, [isOpen, initialName, initialTag]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim();
    if (!finalName) {
      setError('请输入学习项目名称');
      return;
    }

    const finalTag = showCustomInput ? customTag.trim() : tag;
    if (!finalTag) {
      setError('请选择或输入标签分类');
      return;
    }

    onSave(finalName, finalTag);
    onClose();
  };

  return (
    <div id="modal-container-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dimmed glass background backdrop */}
      <div 
        id="modal-backdrop"
        onClick={onClose} 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Glassmorphic Alert Box */}
      <motion.div
        id="modal-box-card"
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="relative w-full max-w-md rounded-3xl bg-[#141b34]/90 border border-white/10 p-6 md:p-8 shadow-2xl backdrop-blur-2xl z-10 text-left"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              {isEditMode ? <Edit3 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </span>
            <h3 className="text-lg font-bold text-white">
              {isEditMode ? '修改学习项目' : '新增学习项目'}
            </h3>
          </div>
          <button
            id="modal-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-white/40 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form area */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Name label */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
              项目名称 *
            </label>
            <input
              id="input-project-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (e.target.value.trim()) setError('');
              }}
              placeholder="例如：量子化学预习、毛概论文、力学高数作业"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 focus:bg-white/[0.08] transition-all"
              autoFocus
            />
          </div>

          {/* 2. Tag selectors */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
              分类标签 *
            </label>
            
            {/* Tag Selection Row */}
            <div className="flex flex-wrap gap-2 mb-3">
              {Object.keys(PRESET_TAGS).map((presetKey) => {
                const config = PRESET_TAGS[presetKey];
                const isSelected = !showCustomInput && tag === presetKey;
                return (
                  <button
                    id={`tag-btn-preset-${presetKey}`}
                    key={presetKey}
                    type="button"
                    onClick={() => {
                      setTag(presetKey);
                      setShowCustomInput(false);
                      setError('');
                    }}
                    className={`px-3 py-1.5 text-xs rounded-full border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? `bg-${config.colorName}-500/20 text-white border-${config.colorName}-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]`
                        : `${config.bgClass} ${config.textClass} ${config.borderClass}`
                    }`}
                  >
                    {presetKey}
                  </button>
                );
              })}

              {/* Custom tag select button */}
              <button
                id="tag-btn-custom-trigger"
                type="button"
                onClick={() => {
                  setShowCustomInput(true);
                  setTag('自定义');
                  setError('');
                }}
                className={`px-3 py-1.5 text-xs rounded-full border transition-all duration-200 cursor-pointer ${
                  showCustomInput
                    ? 'bg-blue-500/20 text-white border-blue-400'
                    : 'bg-white/5 text-white/60 border-white/5 hover:border-white/15'
                }`}
              >
                自定义 +
              </button>
            </div>

            {/* Custom tag input panel */}
            <AnimatePresence>
              {showCustomInput && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mt-3"
                >
                  <input
                    id="input-custom-tag-name"
                    type="text"
                    value={customTag}
                    onChange={(e) => {
                      setCustomTag(e.target.value);
                      if (e.target.value.trim()) setError('');
                    }}
                    placeholder="输入自定义标签名称"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder-white/20 focus:outline-none focus:border-blue-500 transition-all font-sans"
                    maxLength={10}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Validation Error reporting */}
          {error && (
            <div id="modal-form-error" className="text-rose-400 text-xs px-1">
              • {error}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              id="modal-cancel-btn"
              type="button"
              onClick={onClose}
              className="capsule-btn px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs font-semibold"
            >
              取消
            </button>
            <button
              id="modal-submit-save-btn"
              type="submit"
              className="capsule-btn px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold shadow-lg shadow-blue-500/10"
            >
              {isEditMode ? '修改完成' : '立即创建'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
