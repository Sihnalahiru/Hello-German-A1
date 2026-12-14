import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface ConfettiBurstProps {
  active: boolean;
}

const COLORS = ['#58CC02', '#1CB0F6', '#FF9600', '#CE82FF', '#FF4B4B', '#FFC800'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active }) => {
  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }, (_, idx) => ({
        id: idx,
        x: (idx * 29) % 100,
        delay: (idx % 7) * 0.06,
        duration: 1.5 + (idx % 4) * 0.25,
        color: COLORS[idx % COLORS.length],
        rotate: ((idx % 2 === 0 ? 1 : -1) * (120 + idx * 17)),
        size: 8 + (idx % 3) * 4,
      })),
    []
  );

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -30, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: '105vh', opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            top: 0,
            width: p.size,
            height: p.size * 0.65,
            borderRadius: 3,
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
};
