import React from 'react';
import { motion } from 'motion/react';

export type OwlMood = 'happy' | 'cheering' | 'sad' | 'encouraging';

interface MascotOwlProps {
  mood?: OwlMood;
  size?: 'sm' | 'md' | 'lg';
  message?: string;
}

export const MascotOwl: React.FC<MascotOwlProps> = ({
  mood = 'happy',
  size = 'md',
  message,
}) => {
  const pxSize = size === 'sm' ? 52 : size === 'lg' ? 96 : 70;

  const animateProps =
    mood === 'cheering'
      ? { y: [0, -8, 0], rotate: [0, -5, 5, 0] }
      : mood === 'sad'
      ? { y: [0, 2, 0], rotate: [0, -2, 0] }
      : { y: [0, -4, 0] };

  const bodyColor =
    mood === 'sad' ? '#7FB800' : mood === 'cheering' ? '#58CC02' : '#58CC02';

  return (
    <div className="inline-flex items-center gap-3">
      <motion.div
        animate={animateProps}
        transition={{
          duration: mood === 'cheering' ? 0.9 : 2.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="shrink-0"
      >
        <svg
          width={pxSize}
          height={pxSize}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="HelloGerman Owl Mascot"
        >
          {/* Shadow */}
          <ellipse cx="50" cy="93" rx="28" ry="5" fill="#0F172A" fillOpacity="0.1" />
          {/* Left & Right Wings */}
          <motion.ellipse
            cx="18"
            cy="56"
            rx="11"
            ry="18"
            transform="rotate(-15 18 56)"
            fill="#46A302"
            animate={mood === 'cheering' ? { rotate: [-25, -45, -25] } : undefined}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
          <motion.ellipse
            cx="82"
            cy="56"
            rx="11"
            ry="18"
            transform="rotate(15 82 56)"
            fill="#46A302"
            animate={mood === 'cheering' ? { rotate: [25, 45, 25] } : undefined}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
          {/* Body */}
          <rect x="20" y="20" width="60" height="68" rx="30" fill={bodyColor} />
          {/* Ear Tufts */}
          <path d="M26 24 L20 10 L37 19 Z" fill={bodyColor} />
          <path d="M74 24 L80 10 L63 19 Z" fill={bodyColor} />
          {/* Light Belly */}
          <ellipse cx="50" cy="68" rx="19" ry="15" fill="#89E219" />
          {/* Eye Patches */}
          <circle cx="37" cy="40" r="14" fill="#FFFFFF" />
          <circle cx="63" cy="40" r="14" fill="#FFFFFF" />
          {/* Pupils */}
          {mood === 'sad' ? (
            <>
              <path d="M31 41 Q37 45 43 41" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M57 41 Q63 45 69 41" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="39" cy="40" r="7" fill="#1E293B" />
              <circle cx="61" cy="40" r="7" fill="#1E293B" />
              <circle cx="41.5" cy="37.5" r="2.5" fill="#FFFFFF" />
              <circle cx="63.5" cy="37.5" r="2.5" fill="#FFFFFF" />
            </>
          )}
          {/* Beak */}
          <path d="M44 48 L56 48 L50 57 Z" fill="#FF9600" stroke="#E57B00" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Feet */}
          <rect x="33" y="84" width="11" height="7" rx="3.5" fill="#FF9600" />
          <rect x="56" y="84" width="11" height="7" rx="3.5" fill="#FF9600" />
          {/* German Flag Cheek Pin */}
          <rect x="44" y="64" width="12" height="3" fill="#111827" />
          <rect x="44" y="67" width="12" height="3" fill="#EF4444" />
          <rect x="44" y="70" width="12" height="3" fill="#FACC15" />
        </svg>
      </motion.div>

      {message && (
        <div className="relative rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 shadow-xs max-w-xs">
          <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
            {message}
          </p>
        </div>
      )}
    </div>
  );
};
