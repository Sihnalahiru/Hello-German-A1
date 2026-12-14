import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Dumbbell,
  Flame,
  Gem,
  Heart,
  Trophy,
} from 'lucide-react';
import { A1_CURRICULUM } from './data/a1Curriculum';
import { A2_CURRICULUM } from './data/a2Curriculum';
import { CurriculumChapter, MainTab } from './types';
import { useGameProgress } from './hooks/useGameProgress';
import { SkillPathView } from './components/SkillPathView';
import { LessonPlayerModal } from './components/LessonPlayerModal';
import { PracticeHubView, PracticeSubTab } from './components/PracticeHubView';
import { GrammarView } from './components/GrammarView';
import { GoetheExamView } from './components/GoetheExamView';
import { ProfileQuestsView } from './components/ProfileQuestsView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { playClickSound } from './utils/soundEffects';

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

  const levelChapters = useMemo(
    () => (state.level === 'A1' ? A1_CURRICULUM : A2_CURRICULUM),
    [state.level]
  );

  // Strict 100% German labels whenever inside Exam Mode (tab === 'exam')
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
    <div className="min-h-screen bg-[#F7F9FC] text-slate-900 flex flex-col md:flex-row">
      {/* Desktop Duolingo-Style Left Sidebar */}
      <aside className="hidden md:flex md:w-64 lg:w-72 md:flex-col md:fixed md:inset-y-0 bg-white border-r-2 border-slate-200 px-4 py-6 z-30 justify-between">
        <div className="space-y-6">
          {/* Brand Logo */}
          <div className="px-2 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#58CC02] border-2 border-b-4 border-[#46A302] flex items-center justify-center text-white font-black text-xl shadow-xs shrink-0">
              DE
            </div>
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
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center gap-3.5 rounded-2xl border-2 px-4 py-3 text-sm font-black uppercase tracking-wide transition-all cursor-pointer min-h-[48px] ${
                    isActive
                      ? item.activeColor
                      : 'border-transparent text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{getNavLabel(item)}</span>
                </button>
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
                className="h-full rounded-full bg-[#58CC02]"
                style={{
                  width: `${Math.min(100, Math.round((state.dailyXp / state.dailyGoalXp) * 100))}%`,
                }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 lg:pl-72 flex flex-col min-h-screen pb-20 md:pb-6">
        {/* Top Gamified Status Bar */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b-2 border-slate-200 px-3 sm:px-6 py-3">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
            {/* Left: Level Switcher + Language Toggle (Hidden inside strict German Exam Mode) */}
            <div className="flex items-center gap-2">
              {!isGermanImmersion ? (
                <>
                  <div className="inline-flex rounded-2xl border-2 border-slate-200 bg-slate-100 p-1">
                    {(['A1', 'A2'] as const).map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => {
                          playClickSound();
                          setLevel(lv);
                        }}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-black transition-all cursor-pointer min-h-[34px] ${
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

                  <div className="inline-flex rounded-2xl border-2 border-slate-200 bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setUiLang('en');
                      }}
                      className={`rounded-xl px-3 py-1.5 text-xs font-black transition-all cursor-pointer min-h-[34px] ${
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
                      className={`rounded-xl px-3 py-1.5 text-xs font-black transition-all cursor-pointer min-h-[34px] ${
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
                <div className="inline-flex items-center gap-2 rounded-2xl bg-[#0F2942] px-4 py-2 text-xs font-black text-white uppercase tracking-wider">
                  <span>Goethe-Institut Prüfungsmodus · 100 % Deutsch</span>
                </div>
              )}
            </div>

            {/* Right: Streak, Gems, Hearts */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div
                title="Streak"
                className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-black text-[#FF9600]"
              >
                <Flame className="w-4 h-4 fill-current" />
                <span className="font-mono-nums">{state.streakDays}</span>
              </div>

              <div
                title="XP Gems"
                className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-black text-[#1899D6]"
              >
                <Gem className="w-4 h-4" />
                <span className="font-mono-nums">{state.gems}</span>
              </div>

              <div
                title="Hearts"
                className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-black text-[#FF4B4B]"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span className="font-mono-nums">{state.hearts}/5</span>
              </div>
            </div>
          </div>
        </header>

        {/* Active View Content */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 pt-5">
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
              onMarkVocabLearned={markVocabLearned}
            />
          )}

          {activeTab === 'grammar' && (
            <GrammarView
              uiLang={state.uiLang}
              defaultLevel={state.level}
              onXpEarned={(amt) => addXp(amt, 2)}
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
              onClaimQuest={claimQuestReward}
              onRefillHearts={refillHearts}
              onResetProgress={resetProgress}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-slate-200 px-2 py-1.5 pb-safe grid grid-cols-5 gap-1"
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
              className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[10px] font-black cursor-pointer min-h-[48px] ${
                isActive ? 'text-[#58CC02] bg-emerald-50/70' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="truncate max-w-full px-1">{getNavLabel(item)}</span>
            </button>
          );
        })}
      </nav>

      {/* Chapter Interactive Lesson Modal */}
      {activeChapter && (
        <LessonPlayerModal
          chapter={activeChapter}
          uiLang={state.uiLang}
          hearts={state.hearts}
          learnedVocabIds={state.learnedVocabIds}
          onClose={() => setActiveChapter(null)}
          onMarkVocabLearned={markVocabLearned}
          onLoseHeart={loseHeart}
          onCompleteQuiz={recordChapterQuiz}
        />
      )}

      {!isGermanImmersion && <OfflineIndicator uiLang={state.uiLang} />}
    </div>
  );
}
