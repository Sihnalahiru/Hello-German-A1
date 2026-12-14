import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  HelpCircle,
  MessageSquareQuote,
  RotateCw,
  Star,
  X,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CurriculumChapter, GenderArticle, UiLanguage, VocabCard } from '../types';
import { AudioSpeedButtons, DialogueWaveformPlayer } from './AudioControls';
import { ConfettiBurst } from './ConfettiBurst';
import { MascotOwl } from './MascotOwl';
import { VocabGraphic } from './VocabGraphic';
import {
  playClickSound,
  playCorrectSound,
  playFanfareSound,
  playFlipSound,
  playWrongSound,
} from '../utils/soundEffects';

interface LessonPlayerModalProps {
  chapter: CurriculumChapter;
  uiLang: UiLanguage;
  hearts: number;
  learnedVocabIds: string[];
  onClose: () => void;
  onMarkVocabLearned: (vocabId: string) => void;
  onLoseHeart: () => void;
  onRefillHearts?: () => void;
  onCompleteQuiz: (chapterId: string, correctCount: number, totalCount: number) => void;
}

type ChapterTab = 'vocab' | 'redemittel' | 'quiz';

function getArticleStyle(article?: GenderArticle) {
  if (article === 'der') {
    return {
      badge: 'bg-blue-100 text-blue-800 border-blue-300',
      label: 'der · Maskulin',
      ring: 'border-blue-200',
    };
  }
  if (article === 'die') {
    return {
      badge: 'bg-rose-100 text-rose-800 border-rose-300',
      label: 'die · Feminin',
      ring: 'border-rose-200',
    };
  }
  if (article === 'das') {
    return {
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      label: 'das · Neutrum',
      ring: 'border-emerald-200',
    };
  }
  return {
    badge: 'bg-slate-100 text-slate-700 border-slate-300',
    label: 'Verb / Ausdruck',
    ring: 'border-slate-200',
  };
}

export const LessonPlayerModal: React.FC<LessonPlayerModalProps> = ({
  chapter,
  uiLang,
  hearts,
  learnedVocabIds,
  onClose,
  onMarkVocabLearned,
  onLoseHeart,
  onRefillHearts,
  onCompleteQuiz,
}) => {
  const [activeTab, setActiveTab] = useState<ChapterTab>('vocab');
  const [vocabIndex, setVocabIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const activeCard: VocabCard = chapter.vocab[vocabIndex] || chapter.vocab[0];
  const activeQuiz = chapter.quizzes[quizIndex];

  const learnedInChapter = useMemo(
    () => chapter.vocab.filter((v) => learnedVocabIds.includes(v.id)).length,
    [chapter.vocab, learnedVocabIds]
  );

  const handleCheckAnswer = () => {
    if (!selectedOption || !activeQuiz || checked) return;
    setChecked(true);
    const isCorrect = selectedOption === activeQuiz.correctAnswer;
    if (isCorrect) {
      playCorrectSound();
      setCorrectCount((c) => c + 1);
    } else {
      playWrongSound();
      onLoseHeart();
    }
  };

  const handleNextQuestion = () => {
    playClickSound();
    if (quizIndex + 1 >= chapter.quizzes.length) {
      setQuizFinished(true);
      setShowConfetti(true);
      playFanfareSound();
      onCompleteQuiz(chapter.id, correctCount, chapter.quizzes.length);
      return;
    }
    setQuizIndex((i) => i + 1);
    setSelectedOption(null);
    setChecked(false);
  };

  const restartQuiz = () => {
    playClickSound();
    setQuizIndex(0);
    setSelectedOption(null);
    setChecked(false);
    setCorrectCount(0);
    setQuizFinished(false);
    setShowConfetti(false);
  };

  const articleTheme = getArticleStyle(activeCard.article);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/65 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lesson-modal-title"
    >
      <ConfettiBurst active={showConfetti} />

      <motion.div
        initial={{ y: 28, scale: 0.98, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="w-full max-w-4xl h-[100dvh] sm:h-auto sm:max-h-[92vh] flex flex-col rounded-none sm:rounded-3xl border-0 sm:border-2 sm:border-slate-200 bg-[#F7F9FC] shadow-2xl overflow-hidden"
      >
        {/* Top Modal Header */}
        <div className="bg-white border-b-2 border-slate-200 px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#58CC02]">
              <span>
                {chapter.level} · Kapitel {chapter.order}
              </span>
              <span>·</span>
              <span className="text-slate-500">
                {learnedInChapter}/{chapter.vocab.length} {uiLang === 'si' ? 'වචන' : 'Words'}
              </span>
            </div>
            <h2 id="lesson-modal-title" className="text-base sm:text-xl font-black text-slate-900 truncate">
              {chapter.titleDe}{' '}
              <span className="font-bold text-slate-500 text-xs sm:text-sm hidden sm:inline">
                — {uiLang === 'si' ? chapter.titleSi : chapter.titleEn}
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (hearts < 5 && onRefillHearts) {
                  playFanfareSound();
                  onRefillHearts();
                } else {
                  playClickSound();
                }
              }}
              title={
                uiLang === 'si'
                  ? 'අසීමිත පුහුණුව · හදවත් පුරවා ගැනීමට ඔබන්න'
                  : 'Unlimited Practice Active · Tap to refill hearts'
              }
              className="inline-flex items-center gap-1 rounded-xl border-2 border-rose-200 bg-rose-50 hover:bg-rose-100 px-2.5 sm:px-3 py-1.5 text-xs font-black text-[#FF4B4B] cursor-pointer transition-colors"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span className="font-mono-nums">{hearts}/5</span>
              <span className="text-[10px] opacity-80">· ∞</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lesson"
              className="w-10 h-10 rounded-xl border-2 border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3-Tab Sub-Navigation (Horizontally scrollable on ultra-narrow mobile) */}
        <div className="bg-white border-b border-slate-200 px-3 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto shrink-0">
          {(
            [
              {
                id: 'vocab',
                icon: <BookOpen className="w-4 h-4 shrink-0" />,
                label: uiLang === 'si' ? `වචන (${chapter.vocab.length})` : `Flashcards (${chapter.vocab.length})`,
              },
              {
                id: 'redemittel',
                icon: <MessageSquareQuote className="w-4 h-4 shrink-0" />,
                label: uiLang === 'si' ? `Redemittel (${chapter.redemittel.length})` : `Redemittel (${chapter.redemittel.length})`,
              },
              {
                id: 'quiz',
                icon: <HelpCircle className="w-4 h-4 shrink-0" />,
                label: uiLang === 'si' ? `ප්‍රශ්න (${chapter.quizzes.length})` : `Quiz (${chapter.quizzes.length})`,
              },
            ] as const
          ).map((t) => (
            <motion.button
              key={t.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                playClickSound();
                setActiveTab(t.id);
              }}
              className={`inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer min-h-[42px] whitespace-nowrap shrink-0 ${
                activeTab === t.id
                  ? 'border-[#1899D6] bg-[#1CB0F6] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 pb-8">
          <AnimatePresence mode="wait">
            {/* ==================== TAB 1: TRI-LINGUAL ILLUSTRATED FLASHCARDS ==================== */}
            {activeTab === 'vocab' && (
              <motion.div
                key="modal-tab-vocab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="space-y-5"
              >
                {/* Article Color Legend */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <span className="rounded-lg border border-blue-300 bg-blue-100 px-2 py-0.5 sm:px-2.5 sm:py-1 text-blue-800">
                      der · Maskulin
                    </span>
                    <span className="rounded-lg border border-rose-300 bg-rose-100 px-2 py-0.5 sm:px-2.5 sm:py-1 text-rose-800">
                      die · Feminin
                    </span>
                    <span className="rounded-lg border border-emerald-300 bg-emerald-100 px-2 py-0.5 sm:px-2.5 sm:py-1 text-emerald-800">
                      das · Neutrum
                    </span>
                  </div>
                  <span className="font-mono-nums text-slate-600">
                    Card {vocabIndex + 1} / {chapter.vocab.length}
                  </span>
                </div>

                {/* Main 3D Flip Spotlight Flashcard */}
                <div className="max-w-2xl mx-auto">
                  <div className="perspective-1200">
                    <motion.div
                      onClick={() => {
                        playFlipSound();
                        setFlipped((f) => !f);
                      }}
                      animate={{ rotateY: flipped ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      className="preserve-3d relative w-full min-h-[340px] sm:min-h-[325px] cursor-pointer select-none"
                    >
                      {/* FRONT FACE */}
                      <div
                        className={`backface-hidden absolute inset-0 rounded-3xl border-2 border-b-8 ${articleTheme.ring} bg-white p-5 sm:p-8 shadow-sm flex flex-col justify-between gap-4`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex items-center gap-3.5 sm:gap-4">
                            <VocabGraphic visualTag={activeCard.visualTag} alt={activeCard.de} size="lg" />
                            <div className="space-y-1">
                              <span
                                className={`inline-block rounded-lg border px-2.5 py-0.5 text-xs font-extrabold ${articleTheme.badge}`}
                              >
                                {articleTheme.label}
                              </span>
                              <h3 className="text-xl sm:text-3xl font-black text-slate-900">
                                {activeCard.de}
                              </h3>
                              {activeCard.plural && (
                                <p className="text-xs font-semibold text-slate-500">
                                  Plural: <span className="text-slate-700">{activeCard.plural}</span>
                                </p>
                              )}
                            </div>
                          </div>

                          <AudioSpeedButtons text={activeCard.de} />
                        </div>

                        {/* Tri-lingual Quick Meaning Preview */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                          <div className="rounded-2xl bg-slate-50 p-3 border border-slate-200">
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                              English
                            </p>
                            <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                              {activeCard.en}
                            </p>
                          </div>
                          <div className="rounded-2xl bg-sky-50/70 p-3 border border-sky-200">
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#1899D6]">
                              සිංහල (Sinhala)
                            </p>
                            <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                              {activeCard.si}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-2.5 flex items-center justify-center gap-2 text-xs font-bold text-slate-500">
                          <RotateCw className="w-4 h-4 shrink-0" />
                          <span>
                            {uiLang === 'si'
                              ? 'උදාහරණ වාක්‍යය බැලීමට කාඩ්පත හරවන්න'
                              : 'Tap card to flip for Example Sentence'}
                          </span>
                        </div>
                      </div>

                      {/* BACK FACE */}
                      <div
                        className={`backface-hidden rotate-y-180 absolute inset-0 rounded-3xl border-2 border-b-8 ${articleTheme.ring} bg-white p-5 sm:p-8 shadow-sm flex flex-col justify-between gap-4`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <span className="text-xs font-black uppercase tracking-wider text-[#46A302]">
                              Beispielsatz · Example Sentence
                            </span>
                            <h3 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
                              {activeCard.de}
                            </h3>
                          </div>
                          <AudioSpeedButtons text={`${activeCard.de}. ${activeCard.exampleDe}`} />
                        </div>

                        <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/60 p-4 sm:p-5 space-y-2">
                          <p className="text-base sm:text-lg font-black text-slate-900">
                            „{activeCard.exampleDe}“
                          </p>
                          <p className="text-xs sm:text-sm font-medium text-slate-700">
                            {activeCard.exampleEn}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-[#0F2942]">
                            {activeCard.exampleSi}
                          </p>
                        </div>

                        <div className="flex items-center justify-center gap-2 text-xs font-bold text-slate-400">
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>{uiLang === 'si' ? 'ආපසු හැරවීමට ඔබන්න' : 'Tap to flip back'}</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Navigation & Learn Button */}
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2.5 sm:gap-3 mt-4">
                    <button
                      type="button"
                      disabled={vocabIndex === 0}
                      onClick={() => {
                        playClickSound();
                        setFlipped(false);
                        setVocabIndex((i) => Math.max(0, i - 1));
                      }}
                      className="rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-700 disabled:opacity-40 active:translate-y-0.5 active:border-b-2 cursor-pointer min-h-[46px]"
                    >
                      ← {uiLang === 'si' ? 'පෙර' : 'Prev'}
                    </button>

                    <button
                      type="button"
                      disabled={vocabIndex + 1 >= chapter.vocab.length}
                      onClick={() => {
                        playClickSound();
                        setFlipped(false);
                        setVocabIndex((i) => Math.min(chapter.vocab.length - 1, i + 1));
                      }}
                      className="rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#1CB0F6] px-4 py-2.5 text-sm font-extrabold text-white disabled:opacity-40 active:translate-y-0.5 active:border-b-2 cursor-pointer min-h-[46px] sm:order-3"
                    >
                      {uiLang === 'si' ? 'ඊළඟ' : 'Next'} →
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playCorrectSound();
                        onMarkVocabLearned(activeCard.id);
                        if (vocabIndex + 1 < chapter.vocab.length) {
                          setFlipped(false);
                          setVocabIndex((i) => i + 1);
                        }
                      }}
                      className={`col-span-2 sm:col-span-1 sm:order-2 rounded-2xl border-2 border-b-4 px-5 py-2.5 text-sm font-black transition-all active:translate-y-0.5 active:border-b-2 cursor-pointer min-h-[46px] inline-flex items-center justify-center gap-2 ${
                        learnedVocabIds.includes(activeCard.id)
                          ? 'border-emerald-300 bg-emerald-50 text-[#46A302]'
                          : 'border-[#46A302] bg-[#58CC02] text-white hover:brightness-105'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {learnedVocabIds.includes(activeCard.id)
                          ? uiLang === 'si'
                            ? 'ඉගෙනගත්තා ✓'
                            : 'Mastered ✓'
                          : uiLang === 'si'
                          ? 'මතකයි (+5 XP)'
                          : 'Got It! (+5 XP)'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Compact Quick Grid of All 20 Chapter Words */}
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                    {uiLang === 'si'
                      ? `පරිච්ඡේදයේ සියලුම වචන ${chapter.vocab.length}`
                      : `All ${chapter.vocab.length} Vocabulary Words in This Chapter`}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {chapter.vocab.map((item, idx) => {
                      const isActive = idx === vocabIndex;
                      const isLearned = learnedVocabIds.includes(item.id);
                      const art = getArticleStyle(item.article);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            playClickSound();
                            setVocabIndex(idx);
                            setFlipped(false);
                          }}
                          className={`text-left rounded-2xl border-2 p-3 transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#1CB0F6] bg-sky-50'
                              : isLearned
                              ? 'border-emerald-200 bg-emerald-50/40'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${art.badge}`}>
                              {item.article ?? 'verb'}
                            </span>
                            {isLearned && <CheckCircle2 className="w-3.5 h-3.5 text-[#58CC02]" />}
                          </div>
                          <p className="text-xs font-black text-slate-900 mt-1.5 truncate">{item.de}</p>
                          <p className="text-[11px] text-slate-600 truncate">{item.en}</p>
                          <p className="text-[11px] font-semibold text-[#0F2942] truncate">{item.si}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ==================== TAB 2: REDEMITTEL CHEAT SHEET ==================== */}
            {activeTab === 'redemittel' && (
              <motion.div
                key="modal-tab-redemittel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="space-y-4 max-w-3xl mx-auto"
              >
                <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-4 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-black text-slate-900">
                      Redemittel ·{' '}
                      {uiLang === 'si'
                        ? 'කථන සහ ලිවීමේ ප්‍රධාන වාක්‍ය රටා'
                        : 'Essential Speaking & Writing Phrases'}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {uiLang === 'si'
                        ? 'Goethe විභාගයේ Sprechen සහ Schreiben කොටස් සඳහා ඉතා ප්‍රයෝජනවත් වේ.'
                        : 'High-value expressions ready to use in Goethe Speaking & Writing tasks.'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {chapter.redemittel.map((phrase, idx) => (
                    <div
                      key={phrase.id}
                      className="rounded-2xl border-2 border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-slate-700">
                            #{idx + 1} · {phrase.context}
                          </span>
                        </div>
                        <p className="text-base font-black text-slate-900">„{phrase.de}“</p>
                        <p className="text-xs font-medium text-slate-600">{phrase.en}</p>
                        <p className="text-xs font-bold text-[#0F2942]">{phrase.si}</p>
                      </div>

                      <div className="shrink-0">
                        <AudioSpeedButtons text={phrase.de} compact />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ==================== TAB 3: GAMIFIED 12-QUESTION QUIZ ==================== */}
            {activeTab === 'quiz' && (
              <motion.div
                key="modal-tab-quiz"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="max-w-2xl mx-auto"
              >
                {quizFinished ? (
                  <motion.div
                    initial={{ scale: 0.92, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                    className="rounded-3xl border-2 border-b-8 border-emerald-300 bg-white p-6 sm:p-8 text-center space-y-5"
                  >
                    <div className="flex justify-center">
                      <MascotOwl
                        mood="cheering"
                        size="lg"
                        message={
                          uiLang === 'si'
                            ? 'නියමයි! ඔබ පාඩම් පරීක්ෂණය සාර්ථකව අවසන් කළා!'
                            : 'Fantastisch! You completed the chapter challenge!'
                        }
                      />
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      {[1, 2, 3].map((s) => {
                        const ratio = correctCount / chapter.quizzes.length;
                        const earned = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
                        return (
                          <motion.div
                            key={s}
                            initial={{ scale: 0, rotate: -30 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.12 * s, type: 'spring' }}
                          >
                            <Star
                              className={`w-10 h-10 ${
                                earned >= s
                                  ? 'fill-amber-400 text-amber-500'
                                  : 'fill-slate-200 text-slate-300'
                              }`}
                            />
                          </motion.div>
                        );
                      })}
                    </div>

                    <div>
                      <p className="text-3xl font-black text-slate-900 font-mono-nums">
                        {correctCount} / {chapter.quizzes.length}
                      </p>
                      <p className="text-sm font-bold text-[#46A302] mt-1">
                        +{correctCount * 10 + (correctCount / chapter.quizzes.length >= 0.8 ? 25 : 10)} XP ·{' '}
                        {uiLang === 'si' ? 'ප්‍රගතිය සුරැකුණි' : 'Progress Saved'}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={restartQuiz}
                        className="rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[46px]"
                      >
                        {uiLang === 'si' ? 'නැවත කරන්න' : 'Try Again'}
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="rounded-2xl border-2 border-b-4 border-[#46A302] bg-[#58CC02] px-6 py-3 text-sm font-black text-white hover:brightness-105 cursor-pointer min-h-[46px]"
                      >
                        {uiLang === 'si' ? 'මාවතට ආපසු යන්න' : 'Continue Path'}
                      </button>
                    </div>
                  </motion.div>
                ) : activeQuiz ? (
                  <div className="space-y-5">
                    {/* Quiz Progress Bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-4 rounded-full bg-slate-200 overflow-hidden p-0.5">
                        <div
                          className="h-full rounded-full bg-[#58CC02] transition-all duration-300"
                          style={{
                            width: `${Math.round(((quizIndex + (checked ? 1 : 0)) / chapter.quizzes.length) * 100)}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs font-black font-mono-nums text-slate-600">
                        {quizIndex + 1} / {chapter.quizzes.length}
                      </span>
                    </div>

                    {hearts < 5 && (
                      <div className="rounded-2xl border border-rose-200 bg-rose-50/75 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-rose-900">
                          {uiLang === 'si'
                            ? '∞ හදවත් අසීමිතයි — බාධාවකින් තොරව දිගටම පුහුණු වන්න!'
                            : '∞ Unlimited Practice Active — keep learning with zero lockouts!'}
                        </span>
                        {onRefillHearts && (
                          <button
                            type="button"
                            onClick={() => {
                              playFanfareSound();
                              onRefillHearts();
                            }}
                            className="rounded-xl bg-white border border-rose-300 px-2.5 py-1 text-[11px] font-black text-[#FF4B4B] hover:bg-rose-100 cursor-pointer"
                          >
                            {uiLang === 'si' ? 'හදවත් පුරවන්න (5/5)' : 'Free Refill (5/5)'}
                          </button>
                        )}
                      </div>
                    )}

                    {/* Question Card */}
                    <motion.div
                      key={activeQuiz.id}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-6 space-y-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-xl bg-sky-100 text-[#1899D6] px-3 py-1 text-xs font-black uppercase tracking-wider">
                          {activeQuiz.type}
                        </span>
                        <MascotOwl
                          mood={
                            checked
                              ? selectedOption === activeQuiz.correctAnswer
                                ? 'cheering'
                                : 'sad'
                              : 'encouraging'
                          }
                          size="sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-lg sm:text-xl font-black text-slate-900">
                          {activeQuiz.promptDe}
                        </h3>
                        <p className="text-xs font-medium text-slate-600">{activeQuiz.promptEn}</p>
                        <p className="text-xs font-bold text-[#0F2942]">{activeQuiz.promptSi}</p>
                      </div>

                      {/* Optional Audio / Dialogue Player inside Quiz */}
                      {activeQuiz.dialogueLines && activeQuiz.dialogueLines.length > 0 && (
                        <DialogueWaveformPlayer lines={activeQuiz.dialogueLines} />
                      )}
                      {activeQuiz.audioText && (
                        <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs font-extrabold text-[#1899D6]">
                            {uiLang === 'si' ? 'ශ්‍රව්‍ය පටය අසන්න:' : 'Listen to the German audio:'}
                          </span>
                          <AudioSpeedButtons text={activeQuiz.audioText} />
                        </div>
                      )}

                      {/* Answer Options with Shake on Wrong */}
                      <div className="grid grid-cols-1 gap-2.5">
                        {activeQuiz.options.map((opt) => {
                          const isSelected = selectedOption === opt;
                          const isAnswer = opt === activeQuiz.correctAnswer;
                          const isWrongPicked = checked && isSelected && !isAnswer;

                          let styleClass =
                            'border-slate-200 border-b-4 bg-white text-slate-800 hover:bg-slate-50';

                          if (checked) {
                            if (isAnswer) {
                              styleClass =
                                'border-[#46A302] border-b-4 bg-emerald-50 text-[#347D00]';
                            } else if (isWrongPicked) {
                              styleClass =
                                'border-[#EA2B2B] border-b-4 bg-rose-50 text-[#B91C1C]';
                            } else {
                              styleClass = 'border-slate-200 bg-slate-50 text-slate-400';
                            }
                          } else if (isSelected) {
                            styleClass =
                              'border-[#1899D6] border-b-4 bg-sky-50 text-[#0F2942]';
                          }

                          return (
                            <motion.button
                              key={opt}
                              type="button"
                              disabled={checked}
                              whileTap={!checked ? { scale: 0.98 } : undefined}
                              animate={isWrongPicked ? { x: [-8, 8, -5, 5, 0] } : { x: 0 }}
                              transition={{ duration: 0.35 }}
                              onClick={() => {
                                playClickSound();
                                setSelectedOption(opt);
                              }}
                              className={`w-full text-left rounded-2xl border-2 px-4 py-3.5 text-sm font-bold transition-colors cursor-pointer flex items-center justify-between gap-3 min-h-[50px] ${styleClass}`}
                            >
                              <span>{opt}</span>
                              {checked && isAnswer && (
                                <CheckCircle2 className="w-5 h-5 text-[#58CC02] shrink-0" />
                              )}
                              {isWrongPicked && (
                                <XCircle className="w-5 h-5 text-[#FF4B4B] shrink-0" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Feedback Banner */}
                      {checked && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`rounded-2xl border-2 p-4 space-y-1 ${
                            selectedOption === activeQuiz.correctAnswer
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                              : 'border-rose-300 bg-rose-50 text-rose-950'
                          }`}
                        >
                          <p className="text-sm font-black">
                            {selectedOption === activeQuiz.correctAnswer
                              ? uiLang === 'si'
                                ? 'නිවැරදියි! (+10 XP)'
                                : 'Richtig! Great job! (+10 XP)'
                              : uiLang === 'si'
                              ? `වැරදියි! නිවැරදි පිළිතුර: ${activeQuiz.correctAnswer}`
                              : `Not quite! Correct answer: ${activeQuiz.correctAnswer}`}
                          </p>
                          <p className="text-xs font-medium">{activeQuiz.explanationEn}</p>
                          <p className="text-xs font-bold">{activeQuiz.explanationSi}</p>
                        </motion.div>
                      )}

                      {/* Sticky Mobile-Friendly Action CTA */}
                      <div className="sticky bottom-0 sm:static bg-white/95 sm:bg-transparent backdrop-blur-xs pt-2 pb-1 -mx-1 px-1 flex justify-end">
                        {!checked ? (
                          <button
                            type="button"
                            disabled={!selectedOption}
                            onClick={handleCheckAnswer}
                            className="w-full sm:w-auto rounded-2xl border-2 border-b-4 border-[#46A302] bg-[#58CC02] px-7 py-3 text-sm font-black text-white disabled:opacity-40 hover:brightness-105 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer min-h-[48px]"
                          >
                            {uiLang === 'si' ? 'පරීක්ෂා කරන්න' : 'Check Answer'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleNextQuestion}
                            className="w-full sm:w-auto rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#1CB0F6] px-7 py-3 text-sm font-black text-white hover:brightness-105 active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer min-h-[48px] inline-flex items-center justify-center gap-2"
                          >
                            <span>
                              {quizIndex + 1 >= chapter.quizzes.length
                                ? uiLang === 'si'
                                  ? 'ප්‍රතිඵල බලන්න'
                                  : 'Finish Lesson'
                                : uiLang === 'si'
                                ? 'ඊළඟ ප්‍රශ්නය'
                                : 'Continue'}
                            </span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  </div>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};
