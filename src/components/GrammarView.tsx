import React, { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import { GRAMMAR_TOPICS } from '../data/grammarData';
import { Level, UiLanguage } from '../types';
import { AudioSpeedButtons } from './AudioControls';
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
    <div className="space-y-6 pb-10">
      {/* Header + Filter */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            {uiLang === 'si' ? 'ජර්මන් ව්‍යාකරණ සටහන් (A1 & A2)' : 'Tri-Lingual German Grammar Notes'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            {uiLang === 'si'
              ? 'පැහැදිලි වගු, සිංහල + ඉංග්‍රීසි පැහැදිලි කිරීම් සහ පුහුණු අභ්‍යාස'
              : 'Structured A1 & A2 reference tables with English + Sinhala notes and mini-drills'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-2xl bg-slate-100 p-1.5">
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
              {lv === 'ALL' ? 'All (A1+A2)' : lv}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Selector + Active Topic Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-2.5">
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
              </button>
            );
          })}
        </div>

        {/* Detail Card */}
        <div className="lg:col-span-8 space-y-5">
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 sm:p-7 space-y-6">
            <div>
              <span className="inline-block rounded-xl bg-sky-100 text-[#1899D6] px-3 py-1 text-xs font-black uppercase">
                Goethe {activeTopic.level} Grammatik
              </span>
              <h2 className="text-2xl font-black text-slate-900 mt-2">{activeTopic.titleDe}</h2>
              <p className="text-sm font-bold text-slate-600">
                {activeTopic.titleEn} · {activeTopic.titleSi}
              </p>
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

            {/* Grammar Table */}
            <div className="overflow-x-auto rounded-2xl border-2 border-slate-200">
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
                          <button
                            key={opt}
                            type="button"
                            disabled={isDone}
                            onClick={() => handleDrillChoice(key, opt, drill.answer)}
                            className={`rounded-xl border-2 border-b-4 px-4 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1.5 min-h-[40px] ${cls}`}
                          >
                            <span>{opt}</span>
                            {isDone && isCorrect && <CheckCircle2 className="w-4 h-4 text-[#58CC02]" />}
                            {isDone && isPicked && !isCorrect && (
                              <XCircle className="w-4 h-4 text-[#FF4B4B]" />
                            )}
                          </button>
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
          </div>
        </div>
      </div>
    </div>
  );
};
