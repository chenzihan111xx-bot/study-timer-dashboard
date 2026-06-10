import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div id="confirm-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dimmed backdrop */}
      <div 
        id="confirm-backdrop"
        onClick={onClose} 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Alert element container */}
      <motion.div
        id="confirm-box"
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="relative w-full max-w-sm rounded-3xl bg-[#1a0e1c]/80 border border-rose-500/15 p-6 md:p-8 shadow-[0_0_50px_rgba(244,63,94,0.1)] backdrop-blur-2xl z-10 text-center"
      >
        <div className="flex flex-col items-center">
          {/* Warn Icon */}
          <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mb-4">
            <AlertTriangle className="w-5 h-5" />
          </div>

          <h3 className="text-lg font-bold text-white mb-2">
            {title}
          </h3>
          
          <p className="text-sm text-white/50 leading-relaxed mb-6">
            {message}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-3 w-full">
            <button
              id="confirm-btn-cancel"
              onClick={onClose}
              className="flex-1 capsule-btn py-2.5 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs font-semibold"
            >
              取消
            </button>
            <button
              id="confirm-btn-action"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex-1 capsule-btn py-2.5 bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold shadow-lg shadow-rose-500/10 flex items-center justify-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>删除</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
