import React from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  Gem,
  Heart,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { DailyGoalXp, GameProgressState } from '../types';
import { MascotOwl } from './MascotOwl';
import { PWAInstallButton } from './PWAInstallButton';
import { playClickSound, playFanfareSound } from '../utils/soundEffects';

interface ProfileQuestsViewProps {
  progress: GameProgressState;
  onSetDailyGoal: (xp: DailyGoalXp) => void;
  onClaimQuest: (questId: string, gems: number) => void;
  onRefillHearts: (costGems: number) => void;
  onResetProgress: () => void;
}

const DAILY_GOALS: Array<{ xp: DailyGoalXp; labelEn: string; labelSi: string }> = [
  { xp: 20, labelEn: 'Casual', labelSi: 'සැහැල්ලු' },
  { xp: 50, labelEn: 'Regular', labelSi: 'සාමාන්‍ය' },
  { xp: 100, labelEn: 'Serious', labelSi: 'උනන්දු' },
  { xp: 150, labelEn: 'Intense', labelSi: 'වේගවත්' },
];

export const ProfileQuestsView: React.FC<ProfileQuestsViewProps> = ({
  progress,
  onSetDailyGoal,
  onClaimQuest,
  onRefillHearts,
  onResetProgress,
}) => {
  const {
    uiLang,
    totalXp,
    dailyXp,
    dailyGoalXp,
    streakDays,
    gems,
    hearts,
    learnedVocabIds,
    completedTodayQuizzes,
    highAccuracyQuizToday,
    wordsLearnedToday,
    claimedQuestsToday,
    examHistory,
  } = progress;

  const quests = [
    {
      id: 'q_daily_xp',
      titleEn: `Earn ${dailyGoalXp} XP today`,
      titleSi: `අද XP ${dailyGoalXp} ක් ලබා ගන්න`,
      current: Math.min(dailyXp, dailyGoalXp),
      target: dailyGoalXp,
      gems: 20,
    },
    {
      id: 'q_learn_words',
      titleEn: 'Master 5 new vocabulary cards today',
      titleSi: 'අද නව වචන 5ක් ප්‍රගුණ කරන්න',
      current: Math.min(wordsLearnedToday, 5),
      target: 5,
      gems: 15,
    },
    {
      id: 'q_quiz_80',
      titleEn: 'Score 80%+ on any chapter quiz today',
      titleSi: 'අද පරිච්ඡේද ප්‍රශ්න පත්‍රයක 80%+ ලබා ගන්න',
      current: highAccuracyQuizToday ? 1 : completedTodayQuizzes > 0 ? 0 : 0,
      target: 1,
      gems: 25,
    },
  ];

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Top Profile Stats Banner */}
      <div className="rounded-3xl border-2 border-slate-200 border-b-4 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <MascotOwl mood={dailyXp >= dailyGoalXp ? 'cheering' : 'happy'} size="lg" />
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900">
              {uiLang === 'si' ? 'ඔබේ ප්‍රගතිය සහ අභියෝග' : 'Learner Profile & Daily Quests'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              {uiLang === 'si'
                ? 'සියලුම දත්ත ඔබගේ උපාංගයේ සුරැකී පවතී (Offline Ready).'
                : 'All XP, streaks, words, and exam certificates are saved locally for offline study.'}
            </p>
            <div className="pt-1">
              <PWAInstallButton uiLang={uiLang} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
          <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 px-3.5 py-2.5 text-center">
            <Flame className="w-5 h-5 text-[#FF9600] mx-auto fill-current" />
            <p className="text-lg font-black font-mono-nums text-slate-900">{streakDays}</p>
            <p className="text-[11px] font-bold text-slate-600">Streak</p>
          </div>
          <div className="rounded-2xl border-2 border-sky-200 bg-sky-50 px-3.5 py-2.5 text-center">
            <Gem className="w-5 h-5 text-[#1CB0F6] mx-auto" />
            <p className="text-lg font-black font-mono-nums text-slate-900">{gems}</p>
            <p className="text-[11px] font-bold text-slate-600">Gems</p>
          </div>
          <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-center">
            <Trophy className="w-5 h-5 text-[#58CC02] mx-auto" />
            <p className="text-lg font-black font-mono-nums text-slate-900">{totalXp}</p>
            <p className="text-[11px] font-bold text-slate-600">Total XP</p>
          </div>
          <div className="rounded-2xl border-2 border-purple-200 bg-purple-50 px-3.5 py-2.5 text-center">
            <Sparkles className="w-5 h-5 text-[#CE82FF] mx-auto" />
            <p className="text-lg font-black font-mono-nums text-slate-900">
              {learnedVocabIds.length}
            </p>
            <p className="text-[11px] font-bold text-slate-600">Words</p>
          </div>
        </div>
      </div>

      {/* Daily Quests + Daily XP Target & Hearts Refill */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Daily Quests */}
        <div className="lg:col-span-7 rounded-3xl border-2 border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#FF9600]">
            <Target className="w-5 h-5" />
            <h2 className="text-lg font-black text-slate-900">
              {uiLang === 'si' ? 'දෛනික අභියෝග (Daily Quests)' : 'Daily Quests'}
            </h2>
          </div>

          <div className="space-y-3">
            {quests.map((q) => {
              const ready = q.current >= q.target;
              const claimed = claimedQuestsToday.includes(q.id);
              const pct = Math.min(100, Math.round((q.current / q.target) * 100));
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1 space-y-1.5">
                    <p className="text-sm font-black text-slate-900">
                      {uiLang === 'si' ? q.titleSi : q.titleEn}
                    </p>
                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 h-3 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#FF9600] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs font-black font-mono-nums text-slate-600">
                        {q.current} / {q.target}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!ready || claimed}
                    onClick={() => {
                      playFanfareSound();
                      onClaimQuest(q.id, q.gems);
                    }}
                    className={`rounded-2xl border-2 border-b-4 px-4 py-2 text-xs font-black min-h-[42px] shrink-0 cursor-pointer transition-all ${
                      claimed
                        ? 'border-emerald-200 bg-emerald-50 text-[#46A302]'
                        : ready
                        ? 'border-[#1899D6] bg-[#1CB0F6] text-white hover:brightness-105'
                        : 'border-slate-200 bg-white text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {claimed ? (
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Claimed
                      </span>
                    ) : (
                      `+${q.gems} Gems`
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Goal & Hearts Refill */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg font-black text-slate-900">
              {uiLang === 'si' ? 'දෛනික XP ඉලක්කය' : 'Daily XP Target'}
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              {DAILY_GOALS.map((g) => {
                const selected = dailyGoalXp === g.xp;
                return (
                  <button
                    key={g.xp}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      onSetDailyGoal(g.xp);
                    }}
                    className={`rounded-2xl border-2 border-b-4 p-3 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-[#46A302] bg-emerald-50 text-[#347D00]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-base font-black font-mono-nums">{g.xp} XP</p>
                    <p className="text-xs font-bold">{uiLang === 'si' ? g.labelSi : g.labelEn}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border-2 border-rose-200 bg-rose-50/50 p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#FF4B4B]">
                <Heart className="w-5 h-5 fill-current" />
                <h3 className="text-base font-black text-slate-900">
                  Hearts: <span className="font-mono-nums">{hearts} / 5</span>
                </h3>
              </div>
            </div>
            <p className="text-xs text-slate-600">
              {uiLang === 'si'
                ? 'ප්‍රශ්න වැරදීමෙන් අඩු වූ හදවත් (Hearts) නැවත පුරවා ගන්න.'
                : 'Refill your quiz hearts anytime using 20 Gems or free daily study boost.'}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={hearts >= 5 || gems < 20}
                onClick={() => {
                  playFanfareSound();
                  onRefillHearts(20);
                }}
                className="rounded-2xl border-2 border-b-4 border-[#EA2B2B] bg-[#FF4B4B] px-4 py-2 text-xs font-black text-white disabled:opacity-40 cursor-pointer min-h-[42px]"
              >
                Refill 5 Hearts (20 Gems)
              </button>
              <button
                type="button"
                disabled={hearts >= 5}
                onClick={() => {
                  playFanfareSound();
                  onRefillHearts(0);
                }}
                className="rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-4 py-2 text-xs font-black text-slate-700 disabled:opacity-40 cursor-pointer min-h-[42px]"
              >
                Free Practice Boost
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Goethe Exam History */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[#0F2942]">
            <Award className="w-5 h-5" />
            <h2 className="text-lg font-black text-slate-900">
              {uiLang === 'si' ? 'Goethe විභාග ප්‍රතිඵල ඉතිහාසය' : 'Goethe Exam Certificates History'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              playClickSound();
              onResetProgress();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 hover:border-rose-200 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{uiLang === 'si' ? 'ප්‍රගතිය මුලට ගන්න' : 'Reset Local Data'}</span>
          </button>
        </div>

        {examHistory.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">
            {uiLang === 'si'
              ? 'තවමත් විභාග ප්‍රතිඵල නොමැත. "Exam" කොටසට ගොස් පූර්ණ විභාගයක් කරන්න!'
              : 'No completed mock exams yet. Enter Exam Mode to earn your first Goethe-Zertifikat score!'}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {examHistory.map((rec) => (
              <div
                key={rec.id}
                className={`rounded-2xl border-2 p-4 flex items-center justify-between gap-3 ${
                  rec.passed
                    ? 'border-emerald-200 bg-emerald-50/40'
                    : 'border-rose-200 bg-rose-50/40'
                }`}
              >
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs font-black uppercase text-slate-500">
                    {rec.level} · {rec.dateIso}
                  </p>
                  <p className="text-sm font-black text-slate-900 truncate">{rec.examTitle}</p>
                  <p className="text-xs font-semibold text-slate-600">
                    H {rec.hoerenScore} · L {rec.lesenScore} · S {rec.schreibenScore} · Sp{' '}
                    {rec.sprechenScore}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p
                    className={`text-xl font-black font-mono-nums ${
                      rec.passed ? 'text-[#46A302]' : 'text-[#EA2B2B]'
                    }`}
                  >
                    {rec.totalScore}/100
                  </p>
                  <span className="text-[11px] font-black uppercase">
                    {rec.passed ? 'Bestanden' : 'Nicht bestanden'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Offline PWA & GitHub Pages Hosting Note */}
      <div className="rounded-3xl border-2 border-sky-200 bg-sky-50/70 p-5 text-xs sm:text-sm text-slate-700 space-y-1.5">
        <p className="font-black text-[#0F2942]">
          {uiLang === 'si'
            ? 'PWA & GitHub Pages සැකසුම් සටහන'
            : 'PWA & GitHub Pages Deployment Note'}
        </p>
        <p>
          {uiLang === 'si'
            ? 'GitHub Pages හි publish කිරීමේදී Repository Settings → Pages → Source හි "GitHub Actions" තෝරන්න. එවිට සම්පූර්ණ app එක දෝෂයකින් තොරව Mobile සහ Web දෙකෙහිම ක්‍රියාත්මක වේ.'
            : 'When deploying on GitHub Pages, set Settings → Pages → Build and deployment Source to "GitHub Actions" so the compiled PWA bundle loads cleanly on both mobile and desktop.'}
        </p>
      </div>
    </div>
  );
};
