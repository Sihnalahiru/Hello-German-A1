import React from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Car,
  Check,
  CloudSun,
  Compass,
  Dumbbell,
  Flame,
  Gift,
  HeartPulse,
  Home,
  Landmark,
  Laptop,
  MapPin,
  Plane,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  Utensils,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CurriculumChapter, GameProgressState } from '../types';
import { MascotOwl } from './MascotOwl';
import { GermanAtmosphereStrip } from './StudyAnimations';
import { playClickSound } from '../utils/soundEffects';

interface SkillPathViewProps {
  chapters: CurriculumChapter[];
  progress: GameProgressState;
  onSelectChapter: (chapter: CurriculumChapter) => void;
  onOpenAlphabet: () => void;
  onOpenExam: () => void;
}

const DESKTOP_OFFSETS = [0, 44, 62, 44, 0, -44, -62, -44];
const MOBILE_OFFSETS = [0, 14, 20, 14, 0, -14, -20, -14];

function renderChapterIcon(iconName: string) {
  const cls = 'w-8 h-8 text-white';
  switch (iconName) {
    case 'hand':
      return <Compass className={cls} />;
    case 'clock':
      return <Sparkles className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'utensils':
      return <Utensils className={cls} />;
    case 'home':
      return <Home className={cls} />;
    case 'map-pin':
      return <MapPin className={cls} />;
    case 'briefcase':
      return <Briefcase className={cls} />;
    case 'heart-pulse':
      return <HeartPulse className={cls} />;
    case 'plane':
      return <Plane className={cls} />;
    case 'shopping-bag':
      return <ShoppingBag className={cls} />;
    case 'laptop':
      return <Laptop className={cls} />;
    case 'cloud-sun':
      return <CloudSun className={cls} />;
    case 'gift':
      return <Gift className={cls} />;
    case 'landmark':
      return <Landmark className={cls} />;
    case 'sport':
      return <Dumbbell className={cls} />;
    case 'car':
      return <Car className={cls} />;
    default:
      return <BookOpen className={cls} />;
  }
}

export const SkillPathView: React.FC<SkillPathViewProps> = ({
  chapters,
  progress,
  onSelectChapter,
  onOpenAlphabet,
  onOpenExam,
}) => {
  const { uiLang, level, dailyXp, dailyGoalXp, streakDays, chapterStars, learnedVocabIds, examHistory } = progress;

  const pct = Math.min(100, Math.round((dailyXp / dailyGoalXp) * 100));
  const circumference = 2 * Math.PI * 26;
  const strokeOffset = circumference - (pct / 100) * circumference;

  const completedInLevel = chapters.filter((ch) => (chapterStars[ch.id] ?? 0) > 0).length;
  const totalStarsInLevel = chapters.reduce((acc, ch) => acc + (chapterStars[ch.id] ?? 0), 0);
  const totalVocabInLevel = chapters.reduce((acc, ch) => acc + ch.vocab.length, 0);

  const levelExamRecords = examHistory.filter((r) => r.level === level);
  const examBonus = levelExamRecords.some((r) => r.passed) ? 20 : levelExamRecords.length > 0 ? 10 : 0;
  const readinessPct = Math.min(
    100,
    Math.round(
      (completedInLevel / Math.max(1, chapters.length)) * 55 +
        Math.min(1, learnedVocabIds.length / Math.max(1, totalVocabInLevel)) * 25 +
        examBonus
    )
  );

  return (
    <div className="space-y-6 pb-10">
      {/* Top Unit Banner + Daily Goal Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className={`lg:col-span-8 rounded-3xl border-2 border-b-4 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white ${
            level === 'A1'
              ? 'bg-[#58CC02] border-[#46A302]'
              : 'bg-[#1CB0F6] border-[#1899D6]'
          }`}
        >
          <div className="space-y-1.5">
            <span className="inline-block rounded-xl bg-white/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider">
              {level === 'A1'
                ? 'Goethe-Zertifikat A1 · Start Deutsch 1'
                : 'Goethe-Zertifikat A2 · Fit in Deutsch'}
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              {uiLang === 'si'
                ? `${level} ජර්මන් ඉගෙනුම් මාවත`
                : `${level} German Learning Path`}
            </h1>
            <p className="text-sm font-medium text-white/95 max-w-xl">
              {uiLang === 'si'
                ? `පරිච්ඡේද ${chapters.length}ම සම්පූර්ණ කර තරු ${chapters.length * 3}ක් දිනාගන්න — වචන ${totalVocabInLevel}, Redemittel සහ ප්‍රශ්න පත්‍ර.`
                : `Master all ${chapters.length} chapters (${totalVocabInLevel} tri-lingual flashcards, 100 Redemittel phrases & 120 quiz challenges).`}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-black/15 px-3 py-1.5">
                <Check className="w-4 h-4" />
                {completedInLevel} / {chapters.length} {uiLang === 'si' ? 'පරිච්ඡේද' : 'Chapters'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-black/15 px-3 py-1.5">
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                {totalStarsInLevel} / {chapters.length * 3} {uiLang === 'si' ? 'තරු' : 'Stars'}
              </span>
            </div>
          </div>

          <div className="shrink-0 hidden sm:block">
            <MascotOwl mood={pct >= 100 ? 'cheering' : 'happy'} size="lg" />
          </div>
        </motion.div>

        {/* Daily Goal & Quick Actions Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.06 }}
          className="lg:col-span-4 rounded-3xl border-2 border-slate-200 border-b-4 bg-white p-5 flex flex-col justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="26" fill="none" stroke="#E2E8F0" strokeWidth="6" />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  fill="none"
                  stroke="#58CC02"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                />
              </svg>
              <span className="absolute text-xs font-black text-slate-800 font-mono-nums">
                {pct}%
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#FF9600]">
                <Flame className="w-4 h-4 fill-current" />
                <span>
                  {streakDays} {uiLang === 'si' ? 'දින ධාරාව' : 'Day Streak'}
                </span>
              </div>
              <p className="text-base font-black text-slate-900 font-mono-nums">
                {dailyXp} / {dailyGoalXp} XP
              </p>
              <p className="text-xs text-slate-500">
                {learnedVocabIds.length}{' '}
                {uiLang === 'si' ? 'වචන ඉගෙනගෙන ඇත' : 'words mastered'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                playClickSound();
                onOpenAlphabet();
              }}
              className="rounded-2xl border-2 border-b-4 border-amber-300 bg-amber-50 px-3 py-2.5 text-xs font-extrabold text-amber-800 hover:bg-amber-100 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer min-h-[44px]"
            >
              Ä Ö Ü ß · {uiLang === 'si' ? 'හෝඩිය' : 'Alphabet'}
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                playClickSound();
                onOpenExam();
              }}
              className="rounded-2xl border-2 border-b-4 border-sky-300 bg-sky-50 px-3 py-2.5 text-xs font-extrabold text-[#1899D6] hover:bg-sky-100 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer min-h-[44px] inline-flex items-center justify-center gap-1"
            >
              <Award className="w-4 h-4 shrink-0" />
              <span>{uiLang === 'si' ? 'Goethe විභාග' : 'Goethe Exam'}</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Authentic German Atmosphere & Exam Readiness Card */}
      <GermanAtmosphereStrip uiLang={uiLang} level={level} readinessPct={readinessPct} />

      {/* Winding Zig-Zag Duolingo Stepping-Stone Path */}
      <div className="relative rounded-3xl border-2 border-slate-200 bg-white py-8 px-3 sm:px-8 overflow-hidden">
        <div className="flex flex-col items-center gap-7 max-w-xl mx-auto">
          {chapters.map((chapter, idx) => {
            const stars = chapterStars[chapter.id] ?? 0;
            const desktopOffset = DESKTOP_OFFSETS[idx % DESKTOP_OFFSETS.length];
            const mobileOffset = MOBILE_OFFSETS[idx % MOBILE_OFFSETS.length];
            const isFirstIncomplete =
              stars === 0 &&
              chapters.slice(0, idx).every((prev) => (chapterStars[prev.id] ?? 0) > 0);

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.35) }}
                className="relative flex flex-col items-center path-node-offset"
                style={
                  {
                    '--offset-mobile': `${mobileOffset}px`,
                    '--offset-desktop': `${desktopOffset}px`,
                  } as React.CSSProperties
                }
              >
                {/* Connecting vertical dotted line */}
                {idx < chapters.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute top-20 h-10 w-1.5 rounded-full bg-slate-200 -z-0"
                  />
                )}

                {isFirstIncomplete && (
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                    className="mb-2 rounded-xl border-2 border-[#58CC02] bg-white px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#46A302] shadow-sm"
                  >
                    {uiLang === 'si' ? 'මීළඟ පාඩම START' : 'START HERE'}
                  </motion.div>
                )}

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    playClickSound();
                    onSelectChapter(chapter);
                  }}
                  className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
                >
                  {/* Active node pulsing aura */}
                  {isFirstIncomplete && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.24, 1], opacity: [0.55, 0, 0.55] }}
                      transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute top-0 w-20 h-20 rounded-full"
                      style={{ backgroundColor: chapter.accentColor }}
                    />
                  )}

                  {/* 3D Chunky Stepping Stone Button */}
                  <div
                    className="relative z-10 w-20 h-20 rounded-full border-4 border-b-8 flex items-center justify-center shadow-md transition-all group-active:translate-y-1 group-active:border-b-4"
                    style={{
                      backgroundColor: chapter.accentColor,
                      borderColor: 'rgba(15, 23, 42, 0.22)',
                    }}
                  >
                    {renderChapterIcon(chapter.iconName)}
                  </div>

                  {/* Chapter Number Badge */}
                  <span className="z-20 absolute -top-1 -right-1 w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center border-2 border-white">
                    {chapter.order}
                  </span>

                  {/* 0-3 Star Crowns */}
                  <div className="flex items-center gap-1 mt-2">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          stars >= s
                            ? 'fill-amber-400 text-amber-500'
                            : 'fill-slate-200 text-slate-300'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Chapter Title Label */}
                  <div className="mt-1.5 text-center w-[210px] sm:w-[235px] rounded-2xl border border-slate-200 bg-slate-50/95 px-3 py-2 group-hover:border-slate-300 transition-colors">
                    <p className="text-sm font-extrabold text-slate-900 leading-tight">
                      {chapter.titleDe}
                    </p>
                    <p className="text-xs font-semibold text-slate-600 mt-0.5">
                      {uiLang === 'si' ? chapter.titleSi : chapter.titleEn}
                    </p>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
