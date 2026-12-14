import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  CheckCircle2,
  Flame,
  Layers,
  MessageSquareQuote,
  RotateCcw,
  RotateCw,
  Search,
  Shuffle,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IRREGULAR_VERBS } from '../data/irregularVerbsData';
import { EXAM_PASS_FLASHCARDS_A1, EXAM_PASS_FLASHCARDS_A2 } from '../data/examFlashcardsData';
import { CurriculumChapter, Level, UiLanguage, VocabCard } from '../types';
import { AlphabetView } from './AlphabetView';
import { AudioSpeedButtons } from './AudioControls';
import { ConfettiBurst } from './ConfettiBurst';
import { VocabGraphic } from './VocabGraphic';
import {
  playClickSound,
  playCorrectSound,
  playFanfareSound,
  playFlipSound,
  playWrongSound,
} from '../utils/soundEffects';

export type PracticeSubTab = 'flashcards' | 'verbs' | 'redemittel' | 'blitz' | 'alphabet';

interface PracticeHubViewProps {
  uiLang: UiLanguage;
  level: Level;
  chapters: CurriculumChapter[];
  learnedVocabIds: string[];
  initialSubTab?: PracticeSubTab;
  onMarkVocabLearned: (id: string) => void;
  onEarnXp?: (xp: number, gems?: number) => void;
}

interface BlitzQuestion {
  id: string;
  mode: 'article' | 'meaning';
  card: VocabCard;
  promptDe: string;
  promptSub: string;
  options: string[];
  correctAnswer: string;
}

function buildBlitzRound(chapters: CurriculumChapter[], seed: number): BlitzQuestion[] {
  const allVocab = chapters.flatMap((c) => c.vocab);
  if (allVocab.length === 0) return [];

  const shuffled = [...allVocab].sort((a, b) => {
    const ha = (a.id.charCodeAt(a.id.length - 1) * 31 + a.de.length * 17 + seed * 19) % 101;
    const hb = (b.id.charCodeAt(b.id.length - 1) * 31 + b.de.length * 17 + seed * 23) % 101;
    return ha - hb;
  });

  const picked = shuffled.slice(0, Math.min(10, shuffled.length));

  return picked.map((card, idx) => {
    const canAskArticle = Boolean(card.article) && idx % 2 === 0;
    if (canAskArticle && card.article) {
      const nounWithoutArticle = card.de.replace(/^(der|die|das)\s+/i, '');
      return {
        id: `blitz_${seed}_${card.id}`,
        mode: 'article',
        card,
        promptDe: `___ ${nounWithoutArticle}`,
        promptSub: `${card.en} · ${card.si}`,
        options: ['der', 'die', 'das'],
        correctAnswer: card.article,
      };
    }

    const distractors = allVocab
      .filter((other) => other.id !== card.id)
      .slice(idx * 3, idx * 3 + 15)
      .sort((a, b) => ((a.de.length + seed) % 7) - ((b.de.length + seed) % 7))
      .slice(0, 3)
      .map((d) => `${d.en} · ${d.si}`);

    const correctLabel = `${card.en} · ${card.si}`;
    const opts = [correctLabel, ...distractors].sort(
      (a, b) => ((a.length * 13 + seed) % 11) - ((b.length * 13 + seed) % 11)
    );

    return {
      id: `blitz_${seed}_${card.id}`,
      mode: 'meaning',
      card,
      promptDe: card.de,
      promptSub: card.exampleDe,
      options: Array.from(new Set(opts)),
      correctAnswer: correctLabel,
    };
  });
}

export const PracticeHubView: React.FC<PracticeHubViewProps> = ({
  uiLang,
  level,
  chapters,
  learnedVocabIds,
  initialSubTab = 'flashcards',
  onMarkVocabLearned,
  onEarnXp,
}) => {
  const [subTab, setSubTab] = useState<PracticeSubTab>(initialSubTab);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  // Flashcards state
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [deckIdx, setDeckIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Irregular Verbs state
  const [verbQuery, setVerbQuery] = useState('');
  const [verbLevelFilter, setVerbLevelFilter] = useState<'ALL' | 'A1' | 'A2'>('ALL');
  const [verbAuxFilter, setVerbAuxFilter] = useState<'ALL' | 'haben' | 'sein'>('ALL');

  // Redemittel Vault state
  const [phraseQuery, setPhraseQuery] = useState('');
  const [phraseChapterId, setPhraseChapterId] = useState<string>('all');

  // Blitz Rush state
  const [blitzSeed, setBlitzSeed] = useState(1);
  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzSelected, setBlitzSelected] = useState<string | null>(null);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [blitzScore, setBlitzScore] = useState(0);
  const [blitzFinished, setBlitzFinished] = useState(false);
  const [blitzRewardClaimed, setBlitzRewardClaimed] = useState(false);

  const examPassCards = useMemo(
    () => (level === 'A1' ? EXAM_PASS_FLASHCARDS_A1 : EXAM_PASS_FLASHCARDS_A2),
    [level]
  );

  const deck = useMemo(() => {
    const raw =
      selectedChapterId === 'exam-pass'
        ? examPassCards
        : selectedChapterId === 'all'
        ? [...examPassCards, ...chapters.flatMap((c) => c.vocab)]
        : chapters.find((c) => c.id === selectedChapterId)?.vocab ?? [];
    if (shuffleSeed === 0) return raw;
    return [...raw].sort((a, b) => {
      const ha = (a.id.charCodeAt(a.id.length - 1) + shuffleSeed * 7) % 97;
      const hb = (b.id.charCodeAt(b.id.length - 1) + shuffleSeed * 13) % 97;
      return ha - hb;
    });
  }, [chapters, examPassCards, selectedChapterId, shuffleSeed]);

  const safeDeckIdx = deck.length > 0 ? Math.min(deckIdx, deck.length - 1) : 0;
  const currentCard = deck[safeDeckIdx] ?? deck[0];

  const filteredVerbs = useMemo(() => {
    const q = verbQuery.trim().toLowerCase();
    return IRREGULAR_VERBS.filter((v) => {
      if (verbLevelFilter !== 'ALL' && v.level !== verbLevelFilter) return false;
      if (verbAuxFilter !== 'ALL' && v.auxiliary !== verbAuxFilter) return false;
      if (!q) return true;
      return (
        v.infinitiv.toLowerCase().includes(q) ||
        v.praeteritum.toLowerCase().includes(q) ||
        v.perfekt.toLowerCase().includes(q) ||
        v.en.toLowerCase().includes(q) ||
        v.si.toLowerCase().includes(q)
      );
    });
  }, [verbQuery, verbLevelFilter, verbAuxFilter]);

  const filteredRedemittel = useMemo(() => {
    const q = phraseQuery.trim().toLowerCase();
    const list = chapters.flatMap((ch) =>
      ch.redemittel.map((r) => ({
        ...r,
        chapterId: ch.id,
        chapterOrder: ch.order,
        chapterTitle: ch.titleDe,
      }))
    );
    return list.filter((item) => {
      if (phraseChapterId !== 'all' && item.chapterId !== phraseChapterId) return false;
      if (!q) return true;
      return (
        item.de.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.si.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q)
      );
    });
  }, [chapters, phraseChapterId, phraseQuery]);

  const blitzQuestions = useMemo(
    () => buildBlitzRound(chapters, blitzSeed),
    [chapters, blitzSeed]
  );
  const currentBlitz = blitzQuestions[blitzIdx];

  const handlePickBlitzOption = (option: string) => {
    if (!currentBlitz || blitzSelected !== null) return;
    setBlitzSelected(option);
    const isCorrect = option === currentBlitz.correctAnswer;
    if (isCorrect) {
      playCorrectSound();
      setBlitzScore((s) => s + 1);
      setBlitzStreak((st) => st + 1);
    } else {
      playWrongSound();
      setBlitzStreak(0);
    }

    window.setTimeout(() => {
      if (blitzIdx + 1 >= blitzQuestions.length) {
        setBlitzFinished(true);
        playFanfareSound();
        const finalCorrect = isCorrect ? blitzScore + 1 : blitzScore;
        if (!blitzRewardClaimed) {
          setBlitzRewardClaimed(true);
          onEarnXp?.(finalCorrect * 8 + 15, finalCorrect >= 7 ? 12 : 5);
        }
      } else {
        setBlitzIdx((i) => i + 1);
        setBlitzSelected(null);
      }
    }, 680);
  };

  const resetBlitz = () => {
    playClickSound();
    setBlitzSeed((s) => s + 1);
    setBlitzIdx(0);
    setBlitzSelected(null);
    setBlitzStreak(0);
    setBlitzScore(0);
    setBlitzFinished(false);
    setBlitzRewardClaimed(false);
  };

  const totalPhrasesCount = useMemo(
    () => chapters.reduce((acc, ch) => acc + ch.redemittel.length, 0),
    [chapters]
  );

  return (
    <div className="space-y-6 pb-10">
      {/* Sub-navigation Header */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900">
              {uiLang === 'si' ? 'පුහුණු මධ්‍යස්ථානය (Practice Arena)' : 'German Practice Arena'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              {uiLang === 'si'
                ? `${level} වචන ${deck.length}, Redemittel ${totalPhrasesCount}, ක්‍රියාපද ${IRREGULAR_VERBS.length} සහ Article Blitz`
                : `${level} Flashcards (${deck.length}), ${totalPhrasesCount} Phrases, ${IRREGULAR_VERBS.length} Irregular Verbs & Blitz`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {(
            [
              {
                id: 'flashcards',
                icon: <Layers className="w-4 h-4 shrink-0" />,
                label: 'Flashcards',
              },
              {
                id: 'verbs',
                icon: <BookMarked className="w-4 h-4 shrink-0" />,
                label: uiLang === 'si' ? `ක්‍රියාපද (${IRREGULAR_VERBS.length})` : `Verbs (${IRREGULAR_VERBS.length})`,
              },
              {
                id: 'redemittel',
                icon: <MessageSquareQuote className="w-4 h-4 shrink-0" />,
                label: uiLang === 'si' ? `වාක්‍ය (${totalPhrasesCount})` : `Phrases (${totalPhrasesCount})`,
              },
              {
                id: 'blitz',
                icon: <Zap className="w-4 h-4 shrink-0" />,
                label: uiLang === 'si' ? 'වේගවත් Blitz' : 'Speed Blitz',
              },
              {
                id: 'alphabet',
                icon: <Sparkles className="w-4 h-4 shrink-0" />,
                label: uiLang === 'si' ? 'හෝඩිය ÄÖÜß' : 'Alphabet',
              },
            ] as const
          ).map((t) => (
            <motion.button
              key={t.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                playClickSound();
                setSubTab(t.id);
              }}
              className={`inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0 ${
                subTab === t.id
                  ? 'border-[#46A302] bg-[#58CC02] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* ==================== 1. 3D FLASHCARDS TRAINER ==================== */}
        {subTab === 'flashcards' && currentCard && (
          <motion.div
            key="tab-flashcards"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-5 max-w-3xl mx-auto"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <select
                  value={selectedChapterId}
                  onChange={(e) => {
                    setSelectedChapterId(e.target.value);
                    setDeckIdx(0);
                    setFlipped(false);
                  }}
                  className="flex-1 sm:flex-none rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 min-h-[44px]"
                >
                  <option value="all">
                    {level} — All {examPassCards.length + chapters.reduce((a, c) => a + c.vocab.length, 0)} Cards
                  </option>
                  <option value="exam-pass">
                    Goethe {level} Exam Pass Deck ({examPassCards.length} High-Yield Cards)
                  </option>
                  {chapters.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Kapitel {ch.order}: {ch.titleDe}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setSelectedChapterId((prev) => (prev === 'exam-pass' ? 'all' : 'exam-pass'));
                    setDeckIdx(0);
                    setFlipped(false);
                  }}
                  className={`rounded-2xl border-2 border-b-4 px-3.5 py-2 text-xs font-black transition-all cursor-pointer min-h-[44px] inline-flex items-center gap-1.5 ${
                    selectedChapterId === 'exam-pass'
                      ? 'border-[#091A2B] bg-[#0F2942] text-amber-300'
                      : 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {uiLang === 'si'
                      ? `විභාග සමත් වචන (${examPassCards.length})`
                      : `Exam Pass Deck (${examPassCards.length})`}
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                <span className="text-xs font-black font-mono-nums text-slate-600">
                  {safeDeckIdx + 1} / {deck.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    setShuffleSeed((s) => s + 1);
                    setDeckIdx(0);
                    setFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 cursor-pointer min-h-[42px]"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>{uiLang === 'si' ? 'මිශ්‍ර කරන්න' : 'Shuffle'}</span>
                </button>
              </div>
            </div>

            {/* True 3D Spring Flip Card */}
            <div className="perspective-1200">
              <motion.div
                onClick={() => {
                  playFlipSound();
                  setFlipped((f) => !f);
                }}
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className="preserve-3d relative w-full min-h-[300px] sm:min-h-[310px] cursor-pointer select-none"
              >
                {/* FRONT FACE */}
                <div className="backface-hidden absolute inset-0 rounded-3xl border-2 border-b-8 border-slate-200 bg-white p-5 sm:p-8 flex flex-col justify-between shadow-xs">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <motion.div
                        key={currentCard.id}
                        initial={{ scale: 0.88, rotate: -3 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      >
                        <VocabGraphic visualTag={currentCard.visualTag} alt={currentCard.de} size="lg" />
                      </motion.div>
                      <div>
                        {currentCard.article && (
                          <span
                            className={`inline-block rounded-lg border px-2.5 py-0.5 text-xs font-extrabold mb-1 ${
                              currentCard.article === 'der'
                                ? 'bg-blue-100 text-blue-800 border-blue-300'
                                : currentCard.article === 'die'
                                ? 'bg-rose-100 text-rose-800 border-rose-300'
                                : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                            }`}
                          >
                            {currentCard.article}
                          </span>
                        )}
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                          {currentCard.de}
                        </h2>
                        {currentCard.plural && (
                          <p className="text-xs font-semibold text-slate-500">
                            Plural: {currentCard.plural}
                          </p>
                        )}
                      </div>
                    </div>

                    <AudioSpeedButtons text={currentCard.de} />
                  </div>

                  <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-4 sm:p-5 text-center text-xs sm:text-sm font-bold text-slate-500 flex items-center justify-center gap-2">
                    <RotateCw className="w-4 h-4 shrink-0" />
                    <span>
                      {uiLang === 'si'
                        ? 'ඉංග්‍රීසි, සිංහල තේරුම සහ උදාහරණය බැලීමට කාඩ්පත ඔබන්න'
                        : 'Tap card to flip for English + Sinhala translation & example'}
                    </span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-3xl border-2 border-b-8 border-sky-200 bg-white p-5 sm:p-8 flex flex-col justify-between shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-black uppercase tracking-wider text-[#1899D6]">
                        {currentCard.de}
                      </span>
                      <p className="text-xs font-semibold text-slate-400">
                        {uiLang === 'si' ? 'ආපසු හැරවීමට ඔබන්න' : 'Tap to flip back'}
                      </p>
                    </div>
                    <AudioSpeedButtons text={`${currentCard.de}. ${currentCard.exampleDe}`} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5">
                      <p className="text-[11px] font-extrabold uppercase text-slate-400">English</p>
                      <p className="text-base font-bold text-slate-900">{currentCard.en}</p>
                    </div>
                    <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3.5">
                      <p className="text-[11px] font-extrabold uppercase text-[#1899D6]">සිංහල</p>
                      <p className="text-base font-bold text-slate-900">{currentCard.si}</p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3.5 sm:p-4 space-y-1">
                    <p className="text-sm font-black text-slate-900">„{currentCard.exampleDe}“</p>
                    <p className="text-xs text-slate-600">{currentCard.exampleEn}</p>
                    <p className="text-xs font-bold text-[#0F2942]">{currentCard.exampleSi}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-between gap-2.5 sm:gap-3">
              <button
                type="button"
                disabled={safeDeckIdx === 0}
                onClick={() => {
                  playClickSound();
                  setFlipped(false);
                  setDeckIdx((i) => Math.max(0, i - 1));
                }}
                className="rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-4 py-2.5 text-sm font-extrabold text-slate-700 disabled:opacity-40 active:translate-y-0.5 active:border-b-2 cursor-pointer min-h-[46px]"
              >
                ← {uiLang === 'si' ? 'පෙර' : 'Previous'}
              </button>

              <button
                type="button"
                disabled={safeDeckIdx + 1 >= deck.length}
                onClick={() => {
                  playClickSound();
                  setFlipped(false);
                  setDeckIdx((i) => Math.min(deck.length - 1, i + 1));
                }}
                className="rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#1CB0F6] px-4 py-2.5 text-sm font-extrabold text-white disabled:opacity-40 active:translate-y-0.5 active:border-b-2 cursor-pointer min-h-[46px] sm:order-3"
              >
                {uiLang === 'si' ? 'ඊළඟ' : 'Next'} →
              </button>

              <button
                type="button"
                onClick={() => {
                  playCorrectSound();
                  onMarkVocabLearned(currentCard.id);
                  setFlipped(false);
                  setDeckIdx((i) => (i + 1) % deck.length);
                }}
                className="col-span-2 sm:col-span-1 sm:order-2 rounded-2xl border-2 border-b-4 border-[#46A302] bg-[#58CC02] px-6 py-2.5 text-sm font-black text-white hover:brightness-105 active:translate-y-0.5 active:border-b-2 cursor-pointer min-h-[46px] inline-flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {learnedVocabIds.includes(currentCard.id)
                    ? uiLang === 'si'
                      ? 'මතකයි · ඊළඟ'
                      : 'Mastered · Next'
                    : uiLang === 'si'
                    ? 'මතක තබා ගත්තා (+5 XP)'
                    : 'Mark Learned (+5 XP)'}
                </span>
              </button>
            </div>
          </motion.div>
        )}

        {/* ==================== 2. TOP 80 IRREGULAR VERBS (MOBILE CARDS + DESKTOP TABLE) ==================== */}
        {subTab === 'verbs' && (
          <motion.div
            key="tab-verbs"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={verbQuery}
                    onChange={(e) => setVerbQuery(e.target.value)}
                    placeholder={
                      uiLang === 'si'
                        ? 'ක්‍රියාපදය සොයන්න (German, English හෝ සිංහල)...'
                        : 'Search verb (Infinitiv, Präteritum, Perfekt, EN, SI)...'
                    }
                    className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm font-medium text-slate-900 focus:border-[#1CB0F6] focus:bg-white focus:outline-none min-h-[44px]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(['ALL', 'A1', 'A2'] as const).map((lv) => (
                    <button
                      key={lv}
                      type="button"
                      onClick={() => setVerbLevelFilter(lv)}
                      className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold cursor-pointer min-h-[38px] ${
                        verbLevelFilter === lv
                          ? 'border-[#1899D6] bg-[#1CB0F6] text-white'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      {lv}
                    </button>
                  ))}
                  {(['ALL', 'haben', 'sein'] as const).map((aux) => (
                    <button
                      key={aux}
                      type="button"
                      onClick={() => setVerbAuxFilter(aux)}
                      className={`rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold cursor-pointer min-h-[38px] ${
                        verbAuxFilter === aux
                          ? 'border-[#46A302] bg-[#58CC02] text-white'
                          : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      {aux === 'ALL' ? 'haben + sein' : aux}
                    </button>
                  ))}
                  <span className="text-xs font-bold text-slate-500 ml-1">
                    ({filteredVerbs.length})
                  </span>
                </div>
              </div>

              {/* Mobile Card List (No cramping / horizontal scroll!) */}
              <div className="grid grid-cols-1 gap-3 md:hidden">
                {filteredVerbs.map((verb) => (
                  <div
                    key={verb.infinitiv}
                    className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black rounded px-1.5 py-0.5 bg-slate-200 text-slate-700">
                            {verb.level}
                          </span>
                          <h3 className="text-base font-black text-slate-900">{verb.infinitiv}</h3>
                        </div>
                        <p className="text-xs font-bold text-slate-700 mt-0.5">{verb.en}</p>
                        <p className="text-xs font-bold text-[#0F2942]">{verb.si}</p>
                      </div>
                      <AudioSpeedButtons
                        text={`${verb.infinitiv}, ${verb.praeteritum}, ${verb.perfekt}. ${verb.exampleDe}`}
                        compact
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="rounded-xl bg-white border border-slate-200 p-2">
                        <p className="text-[10px] font-bold uppercase text-slate-400">er/sie/es</p>
                        <p className="font-extrabold text-slate-800">{verb.praesensEr}</p>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-2">
                        <p className="text-[10px] font-bold uppercase text-slate-400">Präteritum</p>
                        <p className="font-extrabold text-[#1899D6]">{verb.praeteritum}</p>
                      </div>
                      <div
                        className={`rounded-xl border p-2 ${
                          verb.auxiliary === 'sein'
                            ? 'bg-amber-50 border-amber-200 text-amber-900'
                            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        }`}
                      >
                        <p className="text-[10px] font-bold uppercase opacity-75">Perfekt</p>
                        <p className="font-extrabold">{verb.perfekt}</p>
                      </div>
                    </div>

                    <p className="text-xs italic text-slate-600">„{verb.exampleDe}“</p>
                  </div>
                ))}
              </div>

              {/* Desktop Full Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-200 text-[11px] font-black uppercase tracking-wider text-slate-500">
                      <th className="py-3 px-3">Infinitiv</th>
                      <th className="py-3 px-3">er/sie/es</th>
                      <th className="py-3 px-3">Präteritum</th>
                      <th className="py-3 px-3">Perfekt</th>
                      <th className="py-3 px-3">English · සිංහල</th>
                      <th className="py-3 px-3 text-right">Audio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredVerbs.map((verb) => (
                      <tr key={verb.infinitiv} className="hover:bg-sky-50/40 transition-colors">
                        <td className="py-3 px-3 font-black text-slate-900">
                          <span className="mr-1.5 text-[10px] font-extrabold rounded px-1.5 py-0.5 bg-slate-100 text-slate-600">
                            {verb.level}
                          </span>
                          {verb.infinitiv}
                        </td>
                        <td className="py-3 px-3 font-semibold text-slate-700">{verb.praesensEr}</td>
                        <td className="py-3 px-3 font-bold text-[#1899D6]">{verb.praeteritum}</td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-block rounded-lg px-2 py-0.5 text-xs font-extrabold ${
                              verb.auxiliary === 'sein'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {verb.perfekt}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <p className="text-xs font-bold text-slate-800">{verb.en}</p>
                          <p className="text-xs font-semibold text-[#0F2942]">{verb.si}</p>
                          <p className="text-[11px] text-slate-500 italic mt-0.5">„{verb.exampleDe}“</p>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <AudioSpeedButtons
                            text={`${verb.infinitiv}, ${verb.praeteritum}, ${verb.perfekt}. ${verb.exampleDe}`}
                            compact
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* ==================== 3. REDEMITTEL PHRASE VAULT (100 PER LEVEL) ==================== */}
        {subTab === 'redemittel' && (
          <motion.div
            key="tab-redemittel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={phraseQuery}
                    onChange={(e) => setPhraseQuery(e.target.value)}
                    placeholder={
                      uiLang === 'si'
                        ? 'Redemittel වාක්‍ය සොයන්න (Deutsch, English, සිංහල)...'
                        : 'Search speaking & writing phrases (DE, EN, SI)...'
                    }
                    className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm font-medium text-slate-900 focus:border-[#1CB0F6] focus:bg-white focus:outline-none min-h-[44px]"
                  />
                </div>
                <select
                  value={phraseChapterId}
                  onChange={(e) => setPhraseChapterId(e.target.value)}
                  className="rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-800 min-h-[44px]"
                >
                  <option value="all">
                    {level} — All {totalPhrasesCount} Phrases
                  </option>
                  {chapters.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Kapitel {ch.order}: {ch.titleDe}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredRedemittel.map((phrase) => (
                  <div
                    key={phrase.id}
                    className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-black">
                          Kap. {phrase.chapterOrder} · {phrase.context}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base font-black text-slate-900">
                        „{phrase.de}“
                      </p>
                      <p className="text-xs font-medium text-slate-600">{phrase.en}</p>
                      <p className="text-xs font-bold text-[#0F2942]">{phrase.si}</p>
                    </div>
                    <div className="flex justify-end">
                      <AudioSpeedButtons text={phrase.de} compact />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ==================== 4. SPEED BLITZ / ARTICLE RUSH ==================== */}
        {subTab === 'blitz' && (
          <motion.div
            key="tab-blitz"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <ConfettiBurst active={blitzFinished && blitzScore >= 6} />

            {blitzFinished ? (
              <div className="rounded-3xl border-2 border-b-8 border-emerald-300 bg-white p-6 sm:p-8 text-center space-y-5">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-100 text-[#FF9600] flex items-center justify-center">
                  <Trophy className="w-9 h-9" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-2xl font-black text-slate-900">
                    {uiLang === 'si' ? 'Blitz වටය අවසන්!' : 'Speed Blitz Complete!'}
                  </h2>
                  <p className="text-3xl font-black font-mono-nums text-[#46A302]">
                    {blitzScore} / {blitzQuestions.length}
                  </p>
                  <p className="text-xs font-bold text-slate-600">
                    +{blitzScore * 8 + 15} XP · +{blitzScore >= 7 ? 12 : 5} Gems
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetBlitz}
                  className="rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#1CB0F6] px-6 py-3 text-sm font-black text-white active:translate-y-0.5 active:border-b-2 cursor-pointer inline-flex items-center gap-2 min-h-[46px]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{uiLang === 'si' ? 'නව වටයක් අරඹන්න' : 'Play New Blitz Round'}</span>
                </button>
              </div>
            ) : currentBlitz ? (
              <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-xl bg-amber-100 text-amber-800 px-3 py-1 text-xs font-black uppercase">
                      {currentBlitz.mode === 'article' ? 'der · die · das' : 'Meaning Blitz'}
                    </span>
                    {blitzStreak >= 2 && (
                      <motion.span
                        initial={{ scale: 0.7 }}
                        animate={{ scale: 1 }}
                        className="inline-flex items-center gap-1 rounded-xl bg-orange-100 text-[#FF9600] px-2.5 py-1 text-xs font-black"
                      >
                        <Flame className="w-3.5 h-3.5 fill-current" />
                        {blitzStreak}× Streak
                      </motion.span>
                    )}
                  </div>
                  <span className="text-xs font-black font-mono-nums text-slate-600">
                    {blitzIdx + 1} / {blitzQuestions.length}
                  </span>
                </div>

                <div className="h-3 rounded-full bg-slate-200 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full bg-[#FF9600] transition-all duration-300"
                    style={{
                      width: `${Math.round(((blitzIdx + (blitzSelected ? 1 : 0)) / blitzQuestions.length) * 100)}%`,
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <VocabGraphic
                      visualTag={currentBlitz.card.visualTag}
                      alt={currentBlitz.card.de}
                      size="md"
                    />
                    <div className="min-w-0">
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                        {currentBlitz.promptDe}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600 truncate">
                        {currentBlitz.promptSub}
                      </p>
                    </div>
                  </div>
                  <AudioSpeedButtons text={currentBlitz.card.de} compact />
                </div>

                <div
                  className={`grid gap-2.5 ${
                    currentBlitz.mode === 'article' ? 'grid-cols-3' : 'grid-cols-1'
                  }`}
                >
                  {currentBlitz.options.map((opt) => {
                    const isPicked = blitzSelected === opt;
                    const isCorrect = opt === currentBlitz.correctAnswer;
                    const showResult = blitzSelected !== null;
                    let cls =
                      'border-slate-200 border-b-4 bg-white text-slate-800 hover:bg-slate-50';
                    if (showResult) {
                      if (isCorrect) {
                        cls = 'border-[#46A302] border-b-4 bg-emerald-50 text-[#347D00]';
                      } else if (isPicked) {
                        cls = 'border-[#EA2B2B] border-b-4 bg-rose-50 text-[#B91C1C]';
                      } else {
                        cls = 'border-slate-200 bg-slate-50 text-slate-400';
                      }
                    }

                    return (
                      <motion.button
                        key={opt}
                        type="button"
                        disabled={showResult}
                        whileTap={{ scale: 0.97 }}
                        animate={
                          showResult && isPicked && !isCorrect
                            ? { x: [-7, 7, -5, 5, 0] }
                            : { x: 0 }
                        }
                        onClick={() => handlePickBlitzOption(opt)}
                        className={`rounded-2xl border-2 px-4 py-3.5 text-sm font-black transition-colors cursor-pointer min-h-[50px] ${cls}`}
                      >
                        {opt}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </motion.div>
        )}

        {/* ==================== 5. GERMAN ALPHABET ==================== */}
        {subTab === 'alphabet' && (
          <motion.div
            key="tab-alphabet"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <AlphabetView uiLang={uiLang} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
