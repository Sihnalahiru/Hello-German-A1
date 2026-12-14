import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Gem, Heart, Sparkles } from 'lucide-react';

export interface FloatingRewardToast {
  id: string;
  label: string;
  kind: 'xp' | 'gems' | 'heart';
}

interface FloatingXpToastProps {
  toasts: FloatingRewardToast[];
}

export const FloatingXpToast: React.FC<FloatingXpToastProps> = ({ toasts }) => {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-16 right-4 sm:right-8 z-50 flex flex-col items-end gap-2"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const style =
            toast.kind === 'xp'
              ? 'border-[#46A302] bg-[#58CC02] text-white'
              : toast.kind === 'gems'
              ? 'border-[#1899D6] bg-[#1CB0F6] text-white'
              : 'border-[#EA2B2B] bg-[#FF4B4B] text-white';

          const Icon =
            toast.kind === 'xp' ? Sparkles : toast.kind === 'gems' ? Gem : Heart;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -22, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className={`inline-flex items-center gap-1.5 rounded-2xl border-2 border-b-4 px-3.5 py-1.5 text-xs font-black shadow-lg ${style}`}
            >
              <Icon className="w-3.5 h-3.5 fill-current" />
              <span className="font-mono-nums">{toast.label}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
