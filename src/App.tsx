import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Dumbbell,
  Flame,
  Gem,
  Heart,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { A1_CURRICULUM } from './data/a1Curriculum';
import { A2_CURRICULUM } from './data/a2Curriculum';
import { CurriculumChapter, MainTab } from './types';
import { useGameProgress } from './hooks/useGameProgress';
import { SkillPathView } from './components/SkillPathView';
import type { PracticeSubTab } from './components/PracticeHubView';

// Lazy-load the heavier tab views (and their data) so the first screen
// only downloads the Learn path instead of the whole app at once.
const LessonPlayerModal = lazy(async () => ({
  default: (await import('./components/LessonPlayerModal')).LessonPlayerModal,
}));
const PracticeHubView = lazy(async () => ({
  default: (await import('./components/PracticeHubView')).PracticeHubView,
}));
const GrammarView = lazy(async () => ({
  default: (await import('./components/GrammarView')).GrammarView,
}));
const GoetheExamView = lazy(async () => ({
  default: (await import('./components/GoetheExamView')).GoetheExamView,
}));
const ProfileQuestsView = lazy(async () => ({
  default: (await import('./components/ProfileQuestsView')).ProfileQuestsView,
}));

const ViewLoading = () => (
  <div className="py-16 text-center text-sm font-black text-slate-400" role="status">
    Laden…
  </div>
);
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { FloatingRewardToast, FloatingXpToast } from './components/FloatingXpToast';
import { ILLUSTRATIONS } from './assets/illustrations';
import { isSoundMuted, playClickSound, playFanfareSound, setSoundMuted } from './utils/soundEffects';

export default function App() {
  const {
    state,
    setLevel,
    setUiLang,
    setDailyGoalXp,
    addXp,
    loseHeart,
    refillHearts,
    markVocabLearned,
    recordChapterQuiz,
    claimQuestReward,
    saveExamResult,
    resetProgress,
  } = useGameProgress();

  const [activeTab, setActiveTab] = useState<MainTab>('learn');
  const [practiceInitialTab, setPracticeInitialTab] = useState<PracticeSubTab>('flashcards');
  const [activeChapter, setActiveChapter] = useState<CurriculumChapter | null>(null);
  const [examSessionActive, setExamSessionActive] = useState(false);
  const [muted, setMuted] = useState<boolean>(isSoundMuted);
  const [toasts, setToasts] = useState<FloatingRewardToast[]>([]);

  const pushToast = useCallback((label: string, kind: FloatingRewardToast['kind']) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, label, kind }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 1700);
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
    if (!next) {
      playClickSound();
    }
  };

  const handleEarnXp = useCallback(
    (xp: number, gems = 0) => {
      addXp(xp, gems);
      if (xp > 0) pushToast(`+${xp} XP`, 'xp');
      if (gems > 0) pushToast(`+${gems} Gems`, 'gems');
    },
    [addXp, pushToast]
  );

  const handleMarkVocab = useCallback(
    (vocabId: string) => {
      const alreadyLearned = state.learnedVocabIds.includes(vocabId);
      markVocabLearned(vocabId);
      if (!alreadyLearned) {
        pushToast('+5 XP', 'xp');
      }
    },
    [markVocabLearned, pushToast, state.learnedVocabIds]
  );

  const handleLoseHeart = useCallback(() => {
    loseHeart();
    pushToast('-1 Heart', 'heart');
  }, [loseHeart, pushToast]);

  const handleCompleteQuiz = useCallback(
    (chapterId: string, correctCount: number, totalCount: number) => {
      recordChapterQuiz(chapterId, correctCount, totalCount);
      const ratio = totalCount > 0 ? correctCount / totalCount : 0;
      const earnedXp = correctCount * 10 + (ratio >= 0.8 ? 25 : 10);
      const earnedStars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
      const earnedGems = earnedStars * 5 + 5;
      pushToast(`+${earnedXp} XP`, 'xp');
      pushToast(`+${earnedGems} Gems`, 'gems');
    },
    [pushToast, recordChapterQuiz]
  );

  const handleClaimQuest = useCallback(
    (questId: string, gems: number) => {
      claimQuestReward(questId, gems);
      pushToast(`+${gems} Gems`, 'gems');
    },
    [claimQuestReward, pushToast]
  );

  const levelChapters = useMemo(
    () => (state.level === 'A1' ? A1_CURRICULUM : A2_CURRICULUM),
    [state.level]
  );

  // Strict 100% German labels whenever inside Exam Mode
  const isGermanImmersion = activeTab === 'exam' || examSessionActive;

  const navItems: Array<{
    id: MainTab;
    labelEn: string;
    labelSi: string;
    labelDe: string;
    icon: typeof Compass;
    activeColor: string;
  }> = [
    {
      id: 'learn',
      labelEn: 'Learn',
      labelSi: 'ඉගෙනුම',
      labelDe: 'Lernpfad',
      icon: Compass,
      activeColor: 'border-[#58CC02] bg-emerald-50 text-[#46A302]',
    },
    {
      id: 'practice',
      labelEn: 'Practice',
      labelSi: 'පුහුණුව',
      labelDe: 'Training',
      icon: Dumbbell,
      activeColor: 'border-[#1CB0F6] bg-sky-50 text-[#1899D6]',
    },
    {
      id: 'grammar',
      labelEn: 'Grammar',
      labelSi: 'ව්‍යාකරණ',
      labelDe: 'Grammatik',
      icon: BookOpen,
      activeColor: 'border-[#CE82FF] bg-purple-50 text-purple-700',
    },
    {
      id: 'exam',
      labelEn: 'Exam',
      labelSi: 'විභාගය',
      labelDe: 'Prüfung',
      icon: Award,
      activeColor: 'border-[#FF9600] bg-amber-50 text-amber-700',
    },
    {
      id: 'profile',
      labelEn: 'Quests',
      labelSi: 'ප්‍රගතිය',
      labelDe: 'Profil',
      icon: Trophy,
      activeColor: 'border-rose-400 bg-rose-50 text-rose-600',
    },
  ];

  const getNavLabel = (item: (typeof navItems)[number]) => {
    if (isGermanImmersion) return item.labelDe;
    return state.uiLang === 'si' ? item.labelSi : item.labelEn;
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col md:flex-row overflow-x-hidden">
      <FloatingXpToast toasts={toasts} />

      {/* Desktop Duolingo-Style Left Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-72 md:flex-col md:fixed md:inset-y-0 bg-white border-r-2 border-slate-200 px-4 py-6 z-30 justify-between">
        <div className="space-y-6">
          {/* Brand Logo */}
          <div className="px-2 flex items-center gap-3">
            <img
              src={ILLUSTRATIONS.appIconPremium}
              alt="HelloGerman Crest"
              className="w-11 h-11 rounded-2xl border-2 border-[#0F2942] object-cover shadow-xs shrink-0"
            />
            <div>
              <p className="text-lg font-black tracking-tight text-slate-900 leading-none">
                HelloGerman
              </p>
              <p className="text-[11px] font-extrabold text-[#1899D6] mt-1">
                {isGermanImmersion ? 'Goethe Prüfungssimulator' : 'A1 · A2 · සිංහල'}
              </p>
            </div>
          </div>

          {/* Primary Nav */}
          <nav className="space-y-2" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    playClickSound();
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center gap-3.5 rounded-2xl border-2 px-4 py-3 text-sm font-black uppercase tracking-wide transition-colors cursor-pointer min-h-[48px] ${
                    isActive
                      ? item.activeColor
                      : 'border-transparent text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{getNavLabel(item)}</span>
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* Bottom PWA Install & Streak Summary */}
        <div className="space-y-3 pt-4 border-t border-slate-200">
          {!isGermanImmersion && <PWAInstallButton uiLang={state.uiLang} compact />}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs font-bold text-slate-600">
            <div className="flex items-center justify-between">
              <span>{isGermanImmersion ? 'Tagesziel' : 'Daily XP'}</span>
              <span className="font-mono-nums font-black text-[#46A302]">
                {state.dailyXp}/{state.dailyGoalXp}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 mt-1.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#58CC02] transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.round((state.dailyXp / state.dailyGoalXp) * 100))}%`,
                }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 lg:pl-72 flex flex-col min-h-screen pb-24 md:pb-6">
        {/* Top Gamified Status Bar with Schwarz-Rot-Gold Accent */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b-2 border-slate-200">
          <div
            aria-hidden="true"
            className="h-1 w-full grid grid-cols-3"
          >
            <span className="bg-[#111827]" />
            <span className="bg-[#DD0000]" />
            <span className="bg-[#FFCE00]" />
          </div>
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 px-3 sm:px-6 py-2.5 sm:py-3">
            {/* Left: Level Switcher + Language Toggle (Hidden inside strict German Exam Mode) */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {!isGermanImmersion ? (
                <>
                  <div className="inline-flex rounded-2xl border-2 border-slate-200 bg-slate-100 p-0.5 sm:p-1">
                    {(['A1', 'A2'] as const).map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => {
                          playClickSound();
                          setLevel(lv);
                        }}
                        className={`rounded-xl px-3 sm:px-3.5 py-1.5 text-xs font-black transition-all cursor-pointer min-h-[34px] ${
                          state.level === lv
                            ? lv === 'A1'
                              ? 'bg-[#58CC02] text-white shadow-xs'
                              : 'bg-[#1CB0F6] text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {lv}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-2xl border-2 border-slate-200 bg-slate-100 p-0.5 sm:p-1">
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setUiLang('en');
                      }}
                      className={`rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-black transition-all cursor-pointer min-h-[34px] ${
                        state.uiLang === 'en'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setUiLang('si');
                      }}
                      className={`rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-black transition-all cursor-pointer min-h-[34px] ${
                        state.uiLang === 'si'
                          ? 'bg-white text-[#0F2942] shadow-xs'
                          : 'text-slate-600'
                      }`}
                    >
                      සිංහල
                    </button>
                  </div>
                </>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-2xl bg-[#0F2942] px-3.5 py-2 text-[11px] sm:text-xs font-black text-white uppercase tracking-wider">
                  <span>Goethe-Institut Prüfungsmodus · 100 % Deutsch</span>
                </div>
              )}
            </div>

            {/* Right: SFX Mute + Streak, Gems, Hearts */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isGermanImmersion ? 'Effektton umschalten' : 'Toggle sound effects'}
                title={isGermanImmersion ? 'Ton' : muted ? 'Unmute SFX' : 'Mute SFX'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-2xl border-2 border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-[#1899D6]" />}
              </button>

              <div
                title="Streak"
                className="inline-flex items-center gap-1 rounded-2xl border-2 border-orange-200 bg-orange-50 px-2.5 sm:px-3 py-1.5 text-xs font-black text-[#FF9600]"
              >
                <Flame className="w-4 h-4 fill-current" />
                <span className="font-mono-nums">{state.streakDays}</span>
              </div>

              <div
                title="XP Gems"
                className="inline-flex items-center gap-1 rounded-2xl border-2 border-sky-200 bg-sky-50 px-2.5 sm:px-3 py-1.5 text-xs font-black text-[#1899D6]"
              >
                <Gem className="w-4 h-4" />
                <span className="font-mono-nums">{state.gems}</span>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (state.hearts < 5) {
                    playFanfareSound();
                    refillHearts(0);
                    pushToast(
                      state.uiLang === 'si' ? 'හදවත් 5/5 පිරුණා! ∞' : '5/5 Hearts Restored · ∞',
                      'heart'
                    );
                  } else {
                    playClickSound();
                    pushToast(
                      state.uiLang === 'si' ? 'අසීමිත පුහුණුව සක්‍රීයයි ∞' : 'Unlimited Practice Active ∞',
                      'heart'
                    );
                  }
                }}
                title={
                  state.uiLang === 'si'
                    ? 'හදවත් අසීමිතයි — පුරවා ගැනීමට ඔබන්න'
                    : 'Unlimited Practice Active · Tap to refill hearts'
                }
                className="inline-flex items-center gap-1 rounded-2xl border-2 border-rose-200 bg-rose-50 hover:bg-rose-100 px-2.5 sm:px-3 py-1.5 text-xs font-black text-[#FF4B4B] cursor-pointer transition-colors"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span className="font-mono-nums">{state.hearts}/5</span>
                <span className="text-[10px] font-black opacity-80">· ∞</span>
              </button>
            </div>
          </div>
        </header>

        {/* Active View Content with Smooth Motion Transition */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 pt-4 sm:pt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${state.level}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <Suspense fallback={<ViewLoading />}>
              {activeTab === 'learn' && (
                <SkillPathView
                  chapters={levelChapters}
                  progress={state}
                  onSelectChapter={(ch) => setActiveChapter(ch)}
                  onOpenAlphabet={() => {
                    setPracticeInitialTab('alphabet');
                    setActiveTab('practice');
                  }}
                  onOpenExam={() => setActiveTab('exam')}
                />
              )}

              {activeTab === 'practice' && (
                <PracticeHubView
                  uiLang={state.uiLang}
                  level={state.level}
                  chapters={levelChapters}
                  learnedVocabIds={state.learnedVocabIds}
                  initialSubTab={practiceInitialTab}
                  onMarkVocabLearned={handleMarkVocab}
                  onEarnXp={handleEarnXp}
                />
              )}

              {activeTab === 'grammar' && (
                <GrammarView
                  uiLang={state.uiLang}
                  defaultLevel={state.level}
                  onXpEarned={(amt) => handleEarnXp(amt, 2)}
                />
              )}

              {activeTab === 'exam' && (
                <GoetheExamView
                  defaultLevel={state.level}
                  onSaveResult={saveExamResult}
                  onExamSessionChange={setExamSessionActive}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileQuestsView
                  progress={state}
                  onSetDailyGoal={setDailyGoalXp}
                  onClaimQuest={handleClaimQuest}
                  onRefillHearts={refillHearts}
                  onResetProgress={resetProgress}
                />
              )}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-xs border-t-2 border-slate-200 px-1.5 py-1.5 pb-safe grid grid-cols-5 gap-1"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClickSound();
                setActiveTab(item.id);
              }}
              className={`relative flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-black cursor-pointer min-h-[48px] transition-colors ${
                isActive ? 'text-[#58CC02] bg-emerald-50/80' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="truncate max-w-full px-1">{getNavLabel(item)}</span>
            </button>
          );
        })}
      </nav>

      {/* Chapter Interactive Lesson Modal */}
      <AnimatePresence>
        {activeChapter && (
          <Suspense fallback={null}>
          <LessonPlayerModal
            chapter={activeChapter}
            uiLang={state.uiLang}
            hearts={state.hearts}
            learnedVocabIds={state.learnedVocabIds}
            onClose={() => setActiveChapter(null)}
            onMarkVocabLearned={handleMarkVocab}
            onLoseHeart={handleLoseHeart}
            onRefillHearts={() => refillHearts(0)}
            onCompleteQuiz={handleCompleteQuiz}
          />
          </Suspense>
        )}
      </AnimatePresence>

      {!isGermanImmersion && <OfflineIndicator uiLang={state.uiLang} />}
    </div>
  );
}
