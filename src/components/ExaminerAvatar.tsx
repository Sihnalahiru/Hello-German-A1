import React from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Mic, Clock, CheckCircle2 } from 'lucide-react';
import { ILLUSTRATIONS } from '../assets/illustrations';
import { UiLanguage } from '../types';

export type ExaminerPhase = 'briefing' | 'listening' | 'marking' | 'completed';

interface ExaminerAvatarProps {
  phase: ExaminerPhase;
  isSpeaking: boolean;
  messageDe: string;
  messageSi?: string;
  messageEn?: string;
  uiLang: UiLanguage;
  voiceMuted: boolean;
  germanOnly?: boolean;
  onToggleMute: () => void;
  onReplayVoice?: () => void;
}

const PHASE_LABELS: Record<ExaminerPhase, { de: string; si: string; en: string }> = {
  briefing: {
    de: 'Prüferin erklärt die Regeln',
    si: 'පරීක්ෂකවරිය උපදෙස් ලබා දෙයි',
    en: 'Examiner Briefing',
  },
  listening: {
    de: 'Hörsequenz läuft',
    si: 'ශ්‍රව්‍ය පටය ක්‍රියාත්මක වේ',
    en: 'Audio Sequence Playing',
  },
  marking: {
    de: 'Bitte Antwort ankreuzen',
    si: 'දැන් පිළිතුර සලකුණු කරන්න',
    en: 'Select Your Answer',
  },
  completed: {
    de: 'Prüfung ausgewertet',
    si: 'විභාගය අවසන් · ලකුණු සූදානම්',
    en: 'Examination Graded',
  },
};

export const ExaminerAvatar: React.FC<ExaminerAvatarProps> = ({
  phase,
  isSpeaking,
  messageDe,
  messageSi,
  messageEn,
  uiLang,
  voiceMuted,
  germanOnly = false,
  onToggleMute,
  onReplayVoice,
}) => {
  const phaseInfo = PHASE_LABELS[phase];

  return (
    <div className="rounded-2xl border-2 border-slate-200 bg-white p-4 sm:p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
        {/* Animated Examiner Portrait Stage */}
        <div className="relative shrink-0 mx-auto sm:mx-0">
          {isSpeaking && (
            <>
              <motion.div
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl border-2 border-[#1CB0F6]/50"
                animate={{ scale: [1, 1.06, 1], opacity: [0.65, 0.15, 0.65] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute -inset-3.5 rounded-3xl border border-[#0F2942]/20"
                animate={{ scale: [1, 1.09, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </>
          )}

          <motion.div
            className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-100"
            animate={
              isSpeaking
                ? { y: [0, -2, 0], scale: [1, 1.015, 1] }
                : { y: [0, -1, 0] }
            }
            transition={{
              duration: isSpeaking ? 0.9 : 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <img
              src={ILLUSTRATIONS.examinerFrauWeber}
              alt="Frau Dr. Weber — Goethe-Prüferin"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent px-2.5 py-1.5 flex items-center justify-between">
              <span className="text-[11px] font-bold text-white tracking-tight truncate">
                Dr. Weber
              </span>
              {isSpeaking ? (
                <div className="flex items-end gap-0.5 h-3.5" aria-label="Spricht">
                  {[0.4, 0.95, 0.6, 1, 0.5].map((heightRatio, idx) => (
                    <motion.span
                      key={idx}
                      className="w-1 rounded-full bg-amber-400"
                      animate={{ scaleY: [0.3, heightRatio, 0.4] }}
                      transition={{
                        duration: 0.55,
                        repeat: Infinity,
                        delay: idx * 0.08,
                        ease: 'easeInOut',
                      }}
                      style={{ height: '100%', transformOrigin: 'bottom' }}
                    />
                  ))}
                </div>
              ) : (
                <span className="text-[10px] text-slate-200 font-semibold">Goethe</span>
              )}
            </div>
          </motion.div>
        </div>

        {/* Examiner Transcript & Controls */}
        <div className="flex-1 min-w-0 w-full">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
              {phase === 'completed' ? (
                <CheckCircle2 className="w-4 h-4 text-[#58CC02] shrink-0" />
              ) : phase === 'listening' ? (
                <Mic className="w-4 h-4 text-[#1CB0F6] shrink-0" />
              ) : (
                <Clock className="w-4 h-4 text-[#0F2942] shrink-0" />
              )}
              <span>{phaseInfo.de}</span>
              {!germanOnly && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-500 font-medium">
                    {uiLang === 'si' ? phaseInfo.si : phaseInfo.en}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              {onReplayVoice && (
                <button
                  type="button"
                  onClick={onReplayVoice}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors min-h-[36px] cursor-pointer whitespace-nowrap"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#0F2942]" />
                  <span>
                    {germanOnly
                      ? 'Ansage wiederholen'
                      : uiLang === 'si'
                      ? 'නැවත අසන්න'
                      : 'Replay Voice'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={voiceMuted ? 'Ton einschalten' : 'Ton ausschalten'}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors min-h-[36px] cursor-pointer whitespace-nowrap"
              >
                {voiceMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-slate-500" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#1CB0F6]" />
                )}
                <span>
                  {germanOnly
                    ? voiceMuted
                      ? 'Ton aus'
                      : 'Ton an'
                    : voiceMuted
                    ? 'Muted'
                    : 'Voice On'}
                </span>
              </button>
            </div>
          </div>

          <motion.div
            key={messageDe}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-3 space-y-1.5"
          >
            <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              „{messageDe}“
            </p>
            {!germanOnly && uiLang === 'en' && messageEn && (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{messageEn}</p>
            )}
            {!germanOnly && uiLang === 'si' && messageSi && (
              <p className="text-xs sm:text-sm text-[#0F2942] leading-relaxed font-medium">
                {messageSi}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
