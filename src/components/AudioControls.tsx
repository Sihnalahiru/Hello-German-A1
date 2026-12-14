import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Play, Square } from 'lucide-react';
import { motion } from 'motion/react';
import { ExamDialogueLine } from '../types';
import { speakDialogue, speakGerman, stopGermanSpeech } from '../utils/speech';

interface AudioSpeedButtonsProps {
  text: string;
  compact?: boolean;
}

export const AudioSpeedButtons: React.FC<AudioSpeedButtonsProps> = ({
  text,
  compact = false,
}) => {
  const [speakingMode, setSpeakingMode] = useState<'normal' | 'slow' | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const play = (mode: 'normal' | 'slow') => {
    if (speakingMode === mode) {
      stopGermanSpeech();
      setSpeakingMode(null);
      return;
    }
    setSpeakingMode(mode);
    speakGerman(text, {
      rate: mode === 'slow' ? 0.65 : 0.96,
      onEnd: () => {
        if (mountedRef.current) {
          setSpeakingMode(null);
        }
      },
    });
  };

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          play('normal');
        }}
        title="Normal Speed (1.0x)"
        aria-label="Play German audio at normal speed"
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-b-4 font-bold transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer ${
          speakingMode === 'normal'
            ? 'border-[#1899D6] bg-[#1CB0F6] text-white'
            : 'border-sky-200 bg-sky-50 text-[#1899D6] hover:bg-sky-100'
        } ${compact ? 'px-2.5 py-1.5 text-xs min-h-[38px]' : 'px-3.5 py-2 text-xs min-h-[42px]'}`}
      >
        <Volume2 className="w-4 h-4 shrink-0" />
        <span>1.0×</span>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          play('slow');
        }}
        title="Slow Speed (0.65x Turtle)"
        aria-label="Play German audio slowly"
        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-b-4 font-bold transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer ${
          speakingMode === 'slow'
            ? 'border-[#46A302] bg-[#58CC02] text-white'
            : 'border-emerald-200 bg-emerald-50 text-[#46A302] hover:bg-emerald-100'
        } ${compact ? 'px-2.5 py-1.5 text-xs min-h-[38px]' : 'px-3.5 py-2 text-xs min-h-[42px]'}`}
      >
        <span aria-hidden="true" className="text-sm leading-none">
          🐢
        </span>
        <span>0.65×</span>
      </button>
    </div>
  );
};

interface DialogueWaveformPlayerProps {
  lines: ExamDialogueLine[];
  label?: string;
}

export const DialogueWaveformPlayer: React.FC<DialogueWaveformPlayerProps> = ({
  lines,
  label = 'Hören · Dialog abspielen',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [slowMode, setSlowMode] = useState(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      stopGermanSpeech();
      setIsPlaying(false);
      setActiveLineIdx(-1);
      return;
    }

    setIsPlaying(true);
    speakDialogue(lines, {
      rate: slowMode ? 0.72 : 0.96,
      onLineStart: (idx) => {
        if (mountedRef.current) setActiveLineIdx(idx);
      },
      onComplete: () => {
        if (mountedRef.current) {
          setIsPlaying(false);
          setActiveLineIdx(-1);
        }
      },
    });
  };

  const bars = [0.45, 0.85, 0.55, 1, 0.7, 0.95, 0.4, 0.8, 0.65, 0.9, 0.5, 0.75];

  return (
    <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center justify-center w-12 h-12 rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#1CB0F6] text-white hover:brightness-105 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer shrink-0"
            aria-label={isPlaying ? 'Stop audio' : 'Play dialogue'}
          >
            {isPlaying ? <Square className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-[#1899D6]">
              {label}
            </p>
            <p className="text-xs text-slate-600 font-medium">
              {isPlaying && activeLineIdx >= 0
                ? `Sprecher ${lines[activeLineIdx]?.speaker} (${activeLineIdx + 1}/${lines.length})`
                : `${lines.length} Dialogzeilen · de-DE`}
            </p>
          </div>
        </div>

        {/* Waveform bars + speed toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-end gap-1 h-8 px-2" aria-hidden="true">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className={`w-1.5 rounded-full ${isPlaying ? 'bg-[#1CB0F6]' : 'bg-sky-300'}`}
                animate={
                  isPlaying
                    ? { scaleY: [0.3, h, 0.35] }
                    : { scaleY: h * 0.45 }
                }
                transition={{
                  duration: 0.55,
                  repeat: isPlaying ? Infinity : 0,
                  delay: i * 0.06,
                }}
                style={{ height: '100%', transformOrigin: 'bottom' }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSlowMode((prev) => !prev)}
            className={`px-3 py-1.5 rounded-xl border-2 text-xs font-bold cursor-pointer transition-colors ${
              slowMode
                ? 'border-[#46A302] bg-[#58CC02] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            🐢 {slowMode ? '0.7×' : '1.0×'}
          </button>
        </div>
      </div>
    </div>
  );
};
