import React, { useMemo, useState } from 'react';
import { BookMarked, CheckCircle2, Layers, RotateCw, Search, Shuffle, Sparkles } from 'lucide-react';
import { IRREGULAR_VERBS } from '../data/irregularVerbsData';
import { CurriculumChapter, Level, UiLanguage } from '../types';
import { AlphabetView } from './AlphabetView';
import { AudioSpeedButtons } from './AudioControls';
import { VocabGraphic } from './VocabGraphic';
import { playClickSound, playCorrectSound } from '../utils/soundEffects';

export type PracticeSubTab = 'flashcards' | 'verbs' | 'alphabet';

interface PracticeHubViewProps {
  uiLang: UiLanguage;
  level: Level;
  chapters: CurriculumChapter[];
  learnedVocabIds: string[];
  initialSubTab?: PracticeSubTab;
  onMarkVocabLearned: (id: string) => void;
}

export const PracticeHubView: React.FC<PracticeHubViewProps> = ({
  uiLang,
  level,
  chapters,
  learnedVocabIds,
  initialSubTab = 'flashcards',
  onMarkVocabLearned,
}) => {
  const [subTab, setSubTab] = useState<PracticeSubTab>(initialSubTab);

  // Flashcards state
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [deckIdx, setDeckIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Irregular Verbs state
  const [verbQuery, setVerbQuery] = useState('');
  const [verbLevelFilter, setVerbLevelFilter] = useState<'ALL' | 'A1' | 'A2'>('ALL');
  const [verbAuxFilter, setVerbAuxFilter] = useState<'ALL' | 'haben' | 'sein'>('ALL');

  const deck = useMemo(() => {
    const raw =
      selectedChapterId === 'all'
        ? chapters.flatMap((c) => c.vocab)
        : chapters.find((c) => c.id === selectedChapterId)?.vocab ?? [];
    if (shuffleSeed === 0) return raw;
    return [...raw].sort((a, b) => {
      const ha = (a.id.charCodeAt(a.id.length - 1) + shuffleSeed * 7) % 97;
      const hb = (b.id.charCodeAt(b.id.length - 1) + shuffleSeed * 13) % 97;
      return ha - hb;
    });
  }, [chapters, selectedChapterId, shuffleSeed]);

  const currentCard = deck[deckIdx] ?? deck[0];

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

  return (
    <div className="space-y-6 pb-10">
      {/* Sub-navigation Header */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            {uiLang === 'si' ? 'පුහුණු මධ්‍යස්ථානය (Practice Hub)' : 'German Practice Arena'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {uiLang === 'si'
              ? `${level} වචන කාඩ්පත්, අක්‍රමවත් ක්‍රියාපද 60 සහ ජර්මන් හෝඩිය`
              : `${level} Smart Flashcards, Top 60 Irregular Verbs, and German Alphabet Trainer`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              {
                id: 'flashcards',
                icon: <Layers className="w-4 h-4" />,
                label: uiLang === 'si' ? 'Flashcards' : 'Flashcards',
              },
              {
                id: 'verbs',
                icon: <BookMarked className="w-4 h-4" />,
                label: uiLang === 'si' ? 'ක්‍රියාපද (60)' : 'Irregular Verbs (60)',
              },
              {
                id: 'alphabet',
                icon: <Sparkles className="w-4 h-4" />,
                label: uiLang === 'si' ? 'හෝඩිය ÄÖÜß' : 'Alphabet ÄÖÜß',
              },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                playClickSound();
                setSubTab(t.id);
              }}
              className={`inline-flex items-center gap-2 rounded-2xl border-2 border-b-4 px-4 py-2.5 text-xs sm:text-sm font-extrabold transition-all cursor-pointer min-h-[44px] ${
                subTab === t.id
                  ? 'border-[#46A302] bg-[#58CC02] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ==================== FLASHCARDS TRAINER ==================== */}
      {subTab === 'flashcards' && currentCard && (
        <div className="space-y-5 max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <select
              value={selectedChapterId}
              onChange={(e) => {
                setSelectedChapterId(e.target.value);
                setDeckIdx(0);
                setFlipped(false);
              }}
              className="rounded-2xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 min-h-[44px]"
            >
              <option value="all">
                {level} — All {deck.length} Cards
              </option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  Kapitel {ch.order}: {ch.titleDe}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-3">
              <span className="text-xs font-black font-mono-nums text-slate-600">
                {deckIdx + 1} / {deck.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setShuffleSeed((s) => s + 1);
                  setDeckIdx(0);
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-3.5 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[42px]"
              >
                <Shuffle className="w-4 h-4" />
                <span>{uiLang === 'si' ? 'මිශ්‍ර කරන්න' : 'Shuffle'}</span>
              </button>
            </div>
          </div>

          <div
            onClick={() => {
              playClickSound();
              setFlipped((f) => !f);
            }}
            className="rounded-3xl border-2 border-b-8 border-slate-200 bg-white p-6 sm:p-8 cursor-pointer space-y-5 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <VocabGraphic visualTag={currentCard.visualTag} alt={currentCard.de} size="lg" />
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

              <AudioSpeedButtons
                text={flipped ? `${currentCard.de}. ${currentCard.exampleDe}` : currentCard.de}
              />
            </div>

            {flipped ? (
              <div className="space-y-3 pt-2 border-t border-slate-100">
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
                <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-4 space-y-1">
                  <p className="text-sm font-black text-slate-900">„{currentCard.exampleDe}“</p>
                  <p className="text-xs text-slate-600">{currentCard.exampleEn}</p>
                  <p className="text-xs font-bold text-[#0F2942]">{currentCard.exampleSi}</p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 text-center text-sm font-bold text-slate-500 flex items-center justify-center gap-2">
                <RotateCw className="w-4 h-4" />
                <span>
                  {uiLang === 'si'
                    ? 'ඉංග්‍රීසි, සිංහල තේරුම සහ උදාහරණය බැලීමට කාඩ්පත ඔබන්න'
                    : 'Tap card to reveal English + Sinhala translation & example'}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={deckIdx === 0}
              onClick={() => {
                playClickSound();
                setFlipped(false);
                setDeckIdx((i) => Math.max(0, i - 1));
              }}
              className="rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-5 py-2.5 text-sm font-extrabold text-slate-700 disabled:opacity-40 cursor-pointer min-h-[44px]"
            >
              ← {uiLang === 'si' ? 'පෙර' : 'Previous'}
            </button>

            <button
              type="button"
              onClick={() => {
                playCorrectSound();
                onMarkVocabLearned(currentCard.id);
                setFlipped(false);
                setDeckIdx((i) => (i + 1) % deck.length);
              }}
              className="rounded-2xl border-2 border-b-4 border-[#46A302] bg-[#58CC02] px-6 py-2.5 text-sm font-black text-white hover:brightness-105 cursor-pointer min-h-[44px] inline-flex items-center gap-2"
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

            <button
              type="button"
              disabled={deckIdx + 1 >= deck.length}
              onClick={() => {
                playClickSound();
                setFlipped(false);
                setDeckIdx((i) => Math.min(deck.length - 1, i + 1));
              }}
              className="rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#1CB0F6] px-5 py-2.5 text-sm font-extrabold text-white disabled:opacity-40 cursor-pointer min-h-[44px]"
            >
              {uiLang === 'si' ? 'ඊළඟ' : 'Next'} →
            </button>
          </div>
        </div>
      )}

      {/* ==================== TOP 60 IRREGULAR VERBS TABLE ==================== */}
      {subTab === 'verbs' && (
        <div className="space-y-4">
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 space-y-4">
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
              </div>
            </div>

            <div className="overflow-x-auto">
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
        </div>
      )}

      {/* ==================== GERMAN ALPHABET ==================== */}
      {subTab === 'alphabet' && <AlphabetView uiLang={uiLang} />}
    </div>
  );
};
