import React, { useMemo, useState } from 'react';
import { Volume2, Play, Sparkles } from 'lucide-react';
import { ILLUSTRATIONS } from '../assets/illustrations';
import {
  GERMAN_ALPHABET,
  GERMAN_SOUND_COMBINATIONS,
} from '../data/alphabetData';
import { AlphabetItem, UiLanguage } from '../types';
import { speakGerman } from '../utils/speech';

interface AlphabetViewProps {
  uiLang: UiLanguage;
}

export const AlphabetView: React.FC<AlphabetViewProps> = ({ uiLang }) => {
  const [filter, setFilter] = useState<'all' | 'standard' | 'special'>('all');
  const [selectedLetter, setSelectedLetter] = useState<AlphabetItem>(
    GERMAN_ALPHABET[0]
  );
  const [spellInput, setSpellInput] = useState('SCHNEIDER');

  const filteredLetters = useMemo(() => {
    if (filter === 'standard') return GERMAN_ALPHABET.filter((l) => !l.isSpecial);
    if (filter === 'special') return GERMAN_ALPHABET.filter((l) => l.isSpecial);
    return GERMAN_ALPHABET;
  }, [filter]);

  const handleSpeakLetter = (item: AlphabetItem) => {
    setSelectedLetter(item);
    const wordWithArticle = item.exampleArticle
      ? `${item.exampleArticle} ${item.exampleWord}`
      : item.exampleWord;
    speakGerman(`${item.nameDe}. ${wordWithArticle}`, { rate: 0.85 });
  };

  const handleSpellName = () => {
    const cleaned = spellInput.trim();
    if (!cleaned) return;
    const spaced = cleaned.split('').join(', ');
    speakGerman(`${spaced}. ${cleaned}`, { rate: 0.78 });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Split with Illustrated Flashcards */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#0284C7]">
              Das deutsche Alphabet · 26 Letters + Ä, Ö, Ü, ß
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {uiLang === 'si'
                ? 'ජර්මන් හෝඩිය සහ උච්චාරණ නීති'
                : 'German Alphabet & Pronunciation Guide'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {uiLang === 'si'
                ? 'ඕනෑම අකුරක් මත ක්ලික් කර නිවැරදි ජර්මන් උච්චාරණය, සිංහල ශබ්දය සහ උදාහරණ වචනය අසන්න.'
                : 'Tap any letter card to hear the native German letter name and example word, paired with Sinhala and English phonetic guides.'}
            </p>
          </div>

          {/* Active Letter Spotlight */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-[#0F2942] text-white flex items-center justify-center text-2xl font-bold shrink-0">
                {selectedLetter.upper} {selectedLetter.lower}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono-nums">
                  <span className="font-bold text-slate-900">
                    {selectedLetter.nameDe}
                  </span>
                  <span>·</span>
                  <span>{selectedLetter.ipa}</span>
                  <span>·</span>
                  <span className="text-[#0284C7] font-semibold">
                    {uiLang === 'si'
                      ? selectedLetter.phoneticSi
                      : `${selectedLetter.phoneticEn} (${selectedLetter.phoneticSi})`}
                  </span>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {selectedLetter.exampleArticle
                    ? `${selectedLetter.exampleArticle} ${selectedLetter.exampleWord}`
                    : selectedLetter.exampleWord}{' '}
                  <span className="font-normal text-slate-600">
                    —{' '}
                    {uiLang === 'si'
                      ? selectedLetter.exampleSi
                      : uiLang === 'en'
                      ? selectedLetter.exampleEn
                      : `${selectedLetter.exampleEn} · ${selectedLetter.exampleSi}`}
                  </span>
                </p>
                <p className="text-xs text-slate-600">
                  {uiLang === 'si' ? selectedLetter.tipSi : selectedLetter.tipEn}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSpeakLetter(selectedLetter)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#193B5C] transition-colors min-h-[42px] shrink-0 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Pronounce</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden min-h-[220px]">
          <img
            src={ILLUSTRATIONS.vocabAlphabetCards}
            alt="German alphabet flashcards featuring Ä, Ö, Ü, ß on a study desk"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Filter Bar + Alphabet Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
            {(
              [
                { id: 'all', label: 'All (30)' },
                { id: 'standard', label: 'A–Z (26)' },
                { id: 'special', label: 'Ä · Ö · Ü · ß (4)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[38px] cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#0F2942] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-500">
            {uiLang === 'si'
              ? 'ශ්‍රවණය කිරීමට අකුර ඔබන්න'
              : 'Tap any card to hear pronunciation'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {filteredLetters.map((item) => {
            const isSelected = selectedLetter.letter === item.letter;
            return (
              <button
                key={item.letter}
                type="button"
                onClick={() => handleSpeakLetter(item)}
                className={`text-left rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between gap-2 min-h-[124px] ${
                  isSelected
                    ? 'border-[#0F2942] bg-[#0F2942]/5 ring-1 ring-[#0F2942]'
                    : item.isSpecial
                    ? 'border-amber-300 bg-amber-50/40 hover:border-amber-400'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-2xl font-bold text-slate-900">
                    {item.upper}
                    <span className="text-slate-500 font-medium ml-0.5">
                      {item.lower}
                    </span>
                  </span>
                  <Volume2 className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                </div>

                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-[#0284C7]">
                    {item.phoneticSi} · {item.phoneticEn}
                  </p>
                  <p className="text-xs font-bold text-slate-800 truncate">
                    {item.exampleWord}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {uiLang === 'si' ? item.exampleSi : item.exampleEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Special Sound Combinations + Spelling Tool */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {uiLang === 'si'
                ? 'අත්‍යවශ්‍ය ජර්මන් ශබ්ද සංයෝජන (Sound Combinations)'
                : 'Essential German Sound Combinations'}
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              {uiLang === 'si'
                ? 'Hören විභාගයේ ඉලක්කම් සහ වචන නිවැරදිව හඳුනා ගැනීමට මෙම ශබ්ද රටා උපකාරී වේ.'
                : 'Key letter pairs that change pronunciation in German listening tasks.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GERMAN_SOUND_COMBINATIONS.map((combo) => (
              <button
                key={combo.pattern}
                type="button"
                onClick={() => speakGerman(combo.exampleDe, { rate: 0.84 })}
                className="text-left rounded-xl border border-slate-200 bg-slate-50/70 p-4 hover:border-[#0284C7]/50 transition-colors cursor-pointer space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-bold text-[#0F2942]">
                    {combo.pattern}
                  </span>
                  <span className="text-xs font-mono-nums text-slate-500">
                    {combo.ipa}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-800">
                  {uiLang === 'si'
                    ? combo.soundSi
                    : uiLang === 'en'
                    ? combo.soundEn
                    : `${combo.soundEn} · ${combo.soundSi}`}
                </p>
                <p className="text-xs text-slate-600">
                  <strong>{combo.exampleDe}</strong>
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Name Speller (Buchstabieren) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0F2942]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <h2 className="text-lg font-bold text-slate-900">
              Buchstabieren (Spell Practice)
            </h2>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {uiLang === 'si'
              ? 'Goethe A1 විභාගයේදී නමක් හෝ වීදියක නමක් අකුරෙන් අකුර කීමට (Buchstabieren) පුහුණු වන්න.'
              : 'Type any name or word below to hear how it is spelled letter-by-letter in German (essential for A1 exams).'}
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={spellInput}
              onChange={(e) => setSpellInput(e.target.value)}
              maxLength={24}
              placeholder="e.g. Müller, Berlin"
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#0284C7] focus:outline-none min-h-[44px]"
            />
            <button
              type="button"
              onClick={handleSpellName}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F2942] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#193B5C] transition-colors min-h-[44px] cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Spell</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {spellInput
              .trim()
              .split('')
              .map((ch, i) => (
                <span
                  key={i}
                  className="inline-flex items-center justify-center w-8 h-9 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 uppercase"
                >
                  {ch}
                </span>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
};
