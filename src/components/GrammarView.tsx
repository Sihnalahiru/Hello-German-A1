import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import { Level, UiLanguage } from '../types';
import { AudioSpeedButtons } from './AudioControls';
import { GrammarMiniAnimation, getGrammarIllustration } from './StudyAnimations';
import { playClickSound, playCorrectSound, playWrongSound } from '../utils/soundEffects';

interface GrammarViewProps {
  uiLang: UiLanguage;
  defaultLevel: Level;
  onXpEarned: (amount: number) => void;
}

export const GrammarView: React.FC<GrammarViewProps> = ({
  uiLang,
  defaultLevel,
  onXpEarned,
}) => {
  const [filterLevel, setFilterLevel] = useState<'ALL' | 'A1' | 'A2'>(defaultLevel);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GRAMMAR_TOPICS[0].id);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});

  const visibleTopics = useMemo(
    () =>
      filterLevel === 'ALL'
        ? GRAMMAR_TOPICS
        : GRAMMAR_TOPICS.filter((t) => t.level === filterLevel),
    [filterLevel]
  );

  const activeTopic =
    visibleTopics.find((t) => t.id === selectedTopicId) ?? visibleTopics[0] ?? GRAMMAR_TOPICS[0];
  const topicIllustration = getGrammarIllustration(activeTopic.id);

  const handleDrillChoice = (drillKey: string, option: string, correct: string) => {
    if (drillAnswers[drillKey]) return;
    setDrillAnswers((prev) => ({ ...prev, [drillKey]: option }));
    if (option === correct) {
      playCorrectSound();
      onXpEarned(10);
    } else {
      playWrongSound();
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6 pb-10">
      {/* Header + Filter */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            {uiLang === 'si' ? 'ජර්මන් ව්‍යාකරණ සටහන් (A1 & A2)' : 'Tri-Lingual German Grammar Notes'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {uiLang === 'si'
              ? `පාඩම් ${GRAMMAR_TOPICS.length}ක් · චිත්‍ර, සජීවීකරණ, සිංහල + ඉංග්‍රීසි සටහන් සහ අභ්‍යාස`
              : `${GRAMMAR_TOPICS.length} structured A1 & A2 modules with illustrations, animations, Sinhala + English notes & drills`}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-2xl bg-slate-100 p-1.5 self-start sm:self-auto">
          {(['ALL', 'A1', 'A2'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => {
                playClickSound();
                setFilterLevel(lv);
              }}
              className={`rounded-xl px-4 py-2 text-xs font-black transition-all cursor-pointer min-h-[38px] ${
                filterLevel === lv
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lv === 'ALL' ? `All (${GRAMMAR_TOPICS.length})` : lv}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Horizontal Topic Strip (Avoids long scrolling on phones) */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {visibleTopics.map((topic) => {
          const isSelected = topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                playClickSound();
                setSelectedTopicId(topic.id);
              }}
              className={`rounded-2xl border-2 border-b-4 px-3.5 py-2 text-xs font-black whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] inline-flex items-center gap-1.5 transition-colors ${
                isSelected
                  ? 'border-[#1899D6] bg-[#1CB0F6] text-white'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              <span className="opacity-80">{topic.level}</span>
              <span>·</span>
              <span>{topic.titleDe}</span>
            </button>
          );
        })}
      </div>

      {/* Topic Selector (Desktop Sidebar) + Active Topic Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="hidden lg:block lg:col-span-4 space-y-2.5">
          {visibleTopics.map((topic) => {
            const isSelected = topic.id === activeTopic.id;
            return (
              <motion.button
                key={topic.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playClickSound();
                  setSelectedTopicId(topic.id);
                }}
                className={`w-full text-left rounded-2xl border-2 border-b-4 p-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#1899D6] bg-sky-50'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-lg px-2 py-0.5 text-[10px] font-black uppercase ${
                      topic.level === 'A1'
                        ? 'bg-emerald-100 text-[#46A302]'
                        : 'bg-sky-100 text-[#1899D6]'
                    }`}
                  >
                    {topic.level}
                  </span>
                  <BookOpen className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-sm font-black text-slate-900 mt-1.5">{topic.titleDe}</p>
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  {uiLang === 'si' ? topic.titleSi : topic.titleEn}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Detail Card */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTopic.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl border-2 border-slate-200 bg-white p-5 sm:p-7 space-y-6"
            >
              <div>
                <span className="inline-block rounded-xl bg-sky-100 text-[#1899D6] px-3 py-1 text-xs font-black uppercase">
                  Goethe {activeTopic.level} Grammatik
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                  {activeTopic.titleDe}
                </h2>
                <p className="text-xs sm:text-sm font-bold text-slate-600">
                  {activeTopic.titleEn} · {activeTopic.titleSi}
                </p>
              </div>

              {/* Visual Illustration + Lottie-Style Micro-Animation Stage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 h-36">
                  <img
                    src={topicIllustration.src}
                    alt={topicIllustration.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent px-3 py-2">
                    <p className="text-[11px] font-black text-white tracking-wide">
                      {topicIllustration.captionDe}
                    </p>
                  </div>
                </div>

                <GrammarMiniAnimation topicId={activeTopic.id} />
              </div>

              {/* Bilingual Explanations */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                  <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                    English Summary
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">{activeTopic.summaryEn}</p>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
                    {activeTopic.keyPointsEn.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 space-y-2">
                  <p className="text-xs font-black uppercase tracking-wider text-[#1899D6]">
                    සිංහල පැහැදිලි කිරීම
                  </p>
                  <p className="text-sm text-slate-800 font-medium leading-relaxed">
                    {activeTopic.summarySi}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-xs font-medium text-[#0F2942]">
                    {activeTopic.keyPointsSi.map((kp, i) => (
                      <li key={i}>{kp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mobile Stacked Cards for Grammar Table */}
              <div className="grid grid-cols-1 gap-2.5 md:hidden">
                {activeTopic.tableRows.map((row, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border-2 border-slate-200 bg-slate-50/80 p-3.5 space-y-1.5 text-xs"
                  >
                    <p className="text-sm font-black text-slate-900">{row.col1}</p>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          {activeTopic.tableHeaders[1]}
                        </span>
                        <span className="font-bold text-slate-800">{row.col2}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400 block">
                          {activeTopic.tableHeaders[2]}
                        </span>
                        <span className="font-bold text-[#1899D6]">{row.col3}</span>
                      </div>
                    </div>
                    {activeTopic.tableHeaders.length > 3 && row.col4 && (
                      <div className="pt-1 border-t border-slate-200">
                        <span className="text-[10px] font-bold uppercase text-slate-400 mr-1.5">
                          {activeTopic.tableHeaders[3]}:
                        </span>
                        <span className="font-semibold text-slate-700">{row.col4}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Desktop Grammar Table */}
              <div className="hidden md:block overflow-x-auto rounded-2xl border-2 border-slate-200">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-slate-100 text-xs font-black uppercase text-slate-600">
                    <tr>
                      {activeTopic.tableHeaders.map((h) => (
                        <th key={h} className="py-3 px-4">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {activeTopic.tableRows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3 px-4 font-extrabold text-slate-900">{row.col1}</td>
                        <td className="py-3 px-4 font-medium text-slate-800">{row.col2}</td>
                        <td className="py-3 px-4 font-medium text-slate-800">{row.col3}</td>
                        {activeTopic.tableHeaders.length > 3 && (
                          <td className="py-3 px-4 font-medium text-slate-700">{row.col4 ?? '—'}</td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Examples with Audio */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-500">
                  {uiLang === 'si' ? 'උදාහරණ වාක්‍ය (Audio)' : 'Illustrated Examples'}
                </h3>
                {activeTopic.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <p className="text-base font-black text-slate-900">„{ex.de}“</p>
                      <p className="text-xs text-slate-600">{ex.en}</p>
                      <p className="text-xs font-bold text-[#0F2942]">{ex.si}</p>
                    </div>
                    <AudioSpeedButtons text={ex.de} compact />
                  </div>
                ))}
              </div>

              {/* Interactive Mini-Drills */}
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <div className="flex items-center gap-2 text-[#46A302]">
                  <Sparkles className="w-4 h-4" />
                  <h3 className="text-sm font-black uppercase tracking-wider">
                    {uiLang === 'si' ? 'ක්ෂණික පුහුණු අභ්‍යාස (+10 XP)' : 'Quick Grammar Drill (+10 XP)'}
                  </h3>
                </div>

                {activeTopic.drills.map((drill, dIdx) => {
                  const key = `${activeTopic.id}_d${dIdx}`;
                  const picked = drillAnswers[key];
                  const isDone = Boolean(picked);
                  return (
                    <div
                      key={key}
                      className="rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 space-y-3"
                    >
                      <p className="text-sm font-black text-slate-900">{drill.questionDe}</p>
                      <div className="flex flex-wrap gap-2">
                        {drill.options.map((opt) => {
                          const isCorrect = opt === drill.answer;
                          const isPicked = picked === opt;
                          let cls = 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100';
                          if (isDone) {
                            if (isCorrect) cls = 'border-[#46A302] bg-emerald-50 text-[#347D00]';
                            else if (isPicked) cls = 'border-[#FF4B4B] bg-rose-50 text-[#B91C1C]';
                          }
                          return (
                            <motion.button
                              key={opt}
                              type="button"
                              disabled={isDone}
                              whileTap={!isDone ? { scale: 0.96 } : undefined}
                              animate={
                                isDone && isPicked && !isCorrect
                                  ? { x: [-6, 6, -4, 4, 0] }
                                  : { x: 0 }
                              }
                              onClick={() => handleDrillChoice(key, opt, drill.answer)}
                              className={`rounded-xl border-2 border-b-4 px-4 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1.5 min-h-[42px] ${cls}`}
                            >
                              <span>{opt}</span>
                              {isDone && isCorrect && <CheckCircle2 className="w-4 h-4 text-[#58CC02]" />}
                              {isDone && isPicked && !isCorrect && (
                                <XCircle className="w-4 h-4 text-[#FF4B4B]" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>
                      {isDone && (
                        <p className="text-xs font-semibold text-slate-700">
                          {uiLang === 'si' ? drill.noteSi : drill.noteEn}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
