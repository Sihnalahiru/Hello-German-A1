import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, RefreshCw } from 'lucide-react';
import { ILLUSTRATIONS } from '../assets/illustrations';
import { UiLanguage } from '../types';
import { AudioSpeedButtons } from './AudioControls';
import { playClickSound } from '../utils/soundEffects';

export function getGrammarIllustration(topicId: string): {
  src: string;
  alt: string;
  captionDe: string;
} {
  switch (topicId) {
    case 'gram-a1-articles':
    case 'gram-a1-questions':
    case 'gram-a1-imperativ':
      return {
        src: ILLUSTRATIONS.studyGrammarDesk,
        alt: 'German study notebook with der, die, das tabs in Munich',
        captionDe: 'Studiennotizen · München',
      };
    case 'gram-a1-verbs':
    case 'gram-a1-cases':
      return {
        src: ILLUSTRATIONS.vocabCafeFood,
        alt: 'German bakery and cafe everyday conversation scene',
        captionDe: 'Alltag in der Bäckerei',
      };
    case 'gram-a2-wechselpraepositionen':
    case 'gram-a1-modals-separable':
      return {
        src: ILLUSTRATIONS.studyHomeCity,
        alt: 'German street with Bäckerei, U-Bahn sign, and bicycle',
        captionDe: 'Unterwegs in der Stadt',
      };
    case 'gram-a2-perfekt-praeteritum':
    case 'gram-a1-time-prepositions':
      return {
        src: ILLUSTRATIONS.studyWorkMedia,
        alt: 'German ICE train at Frankfurt Hauptbahnhof',
        captionDe: 'Pünktlich am Hauptbahnhof',
      };
    case 'gram-a2-conjunctions':
    case 'gram-a2-reflexive-adjectives':
      return {
        src: ILLUSTRATIONS.germanyBerlinHero,
        alt: 'Berlin Brandenburg Gate and yellow tramway',
        captionDe: 'Leben in Deutschland',
      };
    case 'gram-a2-comparative-superlative':
      return {
        src: ILLUSTRATIONS.vocabShoppingStore,
        alt: 'German supermarket and price comparison',
        captionDe: 'Einkaufen & Vergleiche',
      };
    default:
      return {
        src: ILLUSTRATIONS.studyGrammarDesk,
        alt: 'German study desk',
        captionDe: 'Deutsch lernen',
      };
  }
}

export const GrammarMiniAnimation: React.FC<{ topicId: string }> = ({ topicId }) => {
  // Lottie-style looping animated vector micro-diagrams matched to each grammar concept
  switch (topicId) {
    case 'gram-a1-articles':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <div className="flex items-end gap-3">
            {[
              { art: 'der', word: 'Mann', bg: 'bg-blue-500', delay: 0 },
              { art: 'die', word: 'Frau', bg: 'bg-rose-500', delay: 0.25 },
              { art: 'das', word: 'Kind', bg: 'bg-emerald-500', delay: 0.5 },
            ].map((item) => (
              <motion.div
                key={item.art}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: item.delay, ease: 'easeInOut' }}
                className={`${item.bg} text-white rounded-2xl px-3.5 py-2.5 text-center shadow-sm min-w-[72px]`}
              >
                <p className="text-sm font-black">{item.art}</p>
                <p className="text-[11px] font-bold opacity-90">{item.word}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-[11px] font-bold text-slate-500 mt-3">
            Maskulin (Blau) · Feminin (Rot) · Neutrum (Grün)
          </p>
        </div>
      );

    case 'gram-a1-verbs':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <div className="flex items-center gap-2 text-base font-black">
            <span className="rounded-xl bg-slate-800 text-white px-3 py-1.5">ich / du / er</span>
            <span className="text-slate-400">→</span>
            <span className="rounded-xl bg-white border-2 border-slate-300 px-3 py-1.5 text-slate-900">
              wohn
              <motion.span
                animate={{ opacity: [1, 0.2, 1], scale: [1, 1.15, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="text-[#1899D6] inline-block ml-0.5"
              >
                -e / -st / -t
              </motion.span>
            </span>
          </div>
          <motion.div
            animate={{ x: [-12, 12, -12] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-3 text-xs font-extrabold text-[#46A302]"
          >
            e · st · t · en · t · en
          </motion.div>
        </div>
      );

    case 'gram-a1-cases':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <div className="flex items-center gap-2 text-xs font-black">
            <motion.span
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="rounded-xl bg-blue-100 text-blue-800 border border-blue-300 px-2.5 py-2"
            >
              Nom: der
            </motion.span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="text-slate-400"
            >
              →
            </motion.span>
            <motion.span
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.45 }}
              className="rounded-xl bg-amber-100 text-amber-800 border border-amber-300 px-2.5 py-2"
            >
              Akk: den
            </motion.span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
              className="text-slate-400"
            >
              →
            </motion.span>
            <motion.span
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.9 }}
              className="rounded-xl bg-purple-100 text-purple-800 border border-purple-300 px-2.5 py-2"
            >
              Dat: dem
            </motion.span>
          </div>
          <p className="text-[11px] font-bold text-slate-500 mt-3">
            Ich (Nom) schenke dem Freund (Dat) den Kaffee (Akk).
          </p>
        </div>
      );

    case 'gram-a1-modals-separable':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-black">
            <span className="rounded-xl bg-[#1CB0F6] text-white px-2.5 py-1.5">Ich kann</span>
            <span className="rounded-xl bg-white border border-slate-300 px-2.5 py-1.5 text-slate-600">
              gut Deutsch
            </span>
            <motion.span
              animate={{ x: [0, 8, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="rounded-xl bg-[#58CC02] text-white px-2.5 py-1.5"
            >
              sprechen!
            </motion.span>
          </div>
          <p className="text-[11px] font-bold text-slate-500 mt-3">
            Satzklammer: Pos. 2 (Modal) + Ende (Infinitiv)
          </p>
        </div>
      );

    case 'gram-a2-perfekt-praeteritum':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <svg viewBox="0 0 220 76" className="w-52 h-20" aria-hidden="true">
            <line x1="20" y1="44" x2="200" y2="44" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            <circle cx="46" cy="44" r="8" fill="#1CB0F6" />
            <circle cx="174" cy="44" r="8" fill="#58CC02" />
            <motion.g
              animate={{ x: [0, 128, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="46" cy="44" r="13" fill="none" stroke="#FF9600" strokeWidth="3" />
            </motion.g>
            <text x="46" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F2942">
              Gestern (war/hat)
            </text>
            <text x="174" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#46A302">
              Heute (ge-…-t/en)
            </text>
          </svg>
          <p className="text-[11px] font-bold text-slate-500">
            Bewegung → sein · Aktion → haben
          </p>
        </div>
      );

    case 'gram-a2-wechselpraepositionen':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <div className="flex items-center gap-6">
            {/* Wohin? Motion -> Akkusativ */}
            <div className="flex flex-col items-center gap-1">
              <div className="relative w-24 h-14 rounded-xl border-2 border-amber-300 bg-amber-50 flex items-center px-2 overflow-hidden">
                <motion.div
                  animate={{ x: [0, 52, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-5 h-5 rounded-full bg-[#FF9600] shadow-xs"
                />
              </div>
              <span className="text-[10px] font-black text-amber-700">Wohin? → Akk</span>
            </div>

            {/* Wo? Static -> Dativ */}
            <div className="flex flex-col items-center gap-1">
              <div className="relative w-24 h-14 rounded-xl border-2 border-sky-300 bg-sky-50 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-5 h-5 rounded-full bg-[#1CB0F6] shadow-xs"
                />
              </div>
              <span className="text-[10px] font-black text-[#1899D6]">Wo? → Dat</span>
            </div>
          </div>
        </div>
      );

    case 'gram-a2-conjunctions':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <motion.div
            animate={{ x: [-8, 8, -8] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center gap-1.5 text-xs font-black"
          >
            <span className="rounded-lg bg-purple-600 text-white px-2.5 py-1.5">weil</span>
            <span className="rounded-lg bg-white border border-slate-300 px-2.5 py-1.5 text-slate-700">
              ich Deutsch
            </span>
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="rounded-lg bg-[#58CC02] text-white px-2.5 py-1.5"
            >
              lerne!
            </motion.span>
          </motion.div>
          <p className="text-[11px] font-bold text-slate-500 mt-3">
            weil / dass / wenn / obwohl → Verb ganz am Ende!
          </p>
        </div>
      );

    case 'gram-a1-time-prepositions':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 64 64" className="w-16 h-16" aria-hidden="true">
              <circle cx="32" cy="32" r="28" fill="#FFFFFF" stroke="#0F2942" strokeWidth="4" />
              <motion.line
                x1="32"
                y1="32"
                x2="32"
                y2="14"
                stroke="#1CB0F6"
                strokeWidth="3.5"
                strokeLinecap="round"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '32px 32px' }}
              />
              <line x1="32" y1="32" x2="44" y2="32" stroke="#0F2942" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="32" cy="32" r="3" fill="#DD0000" />
            </svg>
            <div className="text-xs font-black space-y-1">
              <p className="text-[#1899D6]">um 09:00 Uhr</p>
              <p className="text-[#46A302]">am Montag</p>
              <p className="text-amber-700">im Mai / Winter</p>
            </div>
          </div>
        </div>
      );

    case 'gram-a2-comparative-superlative':
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <div className="flex items-end gap-3">
            <motion.div
              animate={{ height: [28, 34, 28] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 rounded-t-xl bg-sky-200 text-sky-900 flex items-center justify-center text-[11px] font-black"
            >
              gut
            </motion.div>
            <motion.div
              animate={{ height: [46, 54, 46] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.25 }}
              className="w-16 rounded-t-xl bg-[#1CB0F6] text-white flex items-center justify-center text-[11px] font-black"
            >
              besser
            </motion.div>
            <motion.div
              animate={{ height: [66, 76, 66] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              className="w-20 rounded-t-xl bg-[#58CC02] text-white flex items-center justify-center text-[11px] font-black"
            >
              am besten
            </motion.div>
          </div>
        </div>
      );

    default:
      return (
        <div className="h-36 rounded-2xl border border-slate-200 bg-slate-50/90 flex flex-col items-center justify-center p-3 overflow-hidden">
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-2xl bg-[#0F2942] text-white px-4 py-2.5 text-xs font-black shadow-sm"
          >
            „Übung macht den Meister!“
          </motion.div>
          <p className="text-[11px] font-bold text-slate-500 mt-2.5">
            Deutsch · English · සිංහල
          </p>
        </div>
      );
  }
};

const GERMAN_CULTURE_TIPS = [
  {
    id: 'pfand',
    badge: 'Alltag in Deutschland · Pfand',
    titleDe: 'Pfandflaschen zurückgeben (0,25 €)',
    titleEn: 'Bottle Deposit System (Pfand)',
    titleSi: 'බෝතල් ආපසු ලබා දී මුදල් ගැනීම (Pfand)',
    bodyDe: 'In Deutschland bezahlt man für Plastikflaschen oft 25 Cent Pfand. Am Pfandautomaten im Supermarkt bekommen Sie das Geld zurück!',
    bodyEn: 'In German supermarkets, plastic bottles carry a 0.25 € deposit. Return them to the Pfandautomat machine for a cash voucher.',
    bodySi: 'ජර්මනියේ සුපිරි වෙළඳසැල්වල බෝතල් සඳහා Pfand මුදලක් ඇත. හිස් බෝතල් Pfandautomaten යන්ත්‍රයට දමා මුදල් වවුචරයක් ආපසු ගත හැක.',
  },
  {
    id: 'sonntag',
    badge: 'Kultur & Gesetze · Sonntagsruhe',
    titleDe: 'Sonntags sind fast alle Geschäfte zu!',
    titleEn: 'Quiet Sundays — Shops Are Closed',
    titleSi: 'ඉරිදා දිනවල බොහෝ සාප්පු වසා ඇත',
    bodyDe: 'Am Sonntag haben Supermärkte geschlossen. Nur Bäckereien (morgens), Tankstellen und Geschäfte am Hauptbahnhof sind offen.',
    bodyEn: 'German supermarkets close on Sundays by law. Only bakeries in the morning, petrol stations, and main station shops stay open.',
    bodySi: 'ජර්මනියේ ඉරිදා දිනය විවේක දිනයක් බැවින් සුපිරි වෙළඳසැල් වසා තබයි. උදෑසන බේකරි සහ ප්‍රධාන දුම්රිය ස්ථාන සාප්පු පමණක් විවෘතයි.',
  },
  {
    id: 'puenktlich',
    badge: 'Arbeitsleben · Pünktlichkeit',
    titleDe: '„Fünf Minuten vor der Zeit!“',
    titleEn: 'Punctuality Is Golden in Germany',
    titleSi: 'වේලාවට වැඩ කිරීම (Pünktlichkeit)',
    bodyDe: 'Bei Terminen beim Arzt, im Amt oder bei der Arbeit kommt man am besten 5 Minuten früher. Bei Verspätung ruft man immer vorher an.',
    bodyEn: 'Arrive 5 minutes early for doctor, office, or job appointments. If delayed, always call or send a short message beforehand.',
    bodySi: 'වෛද්‍ය, රැකියා හෝ කාර්යාල හමුවීම් සඳහා විනාඩි 5කට පෙර යාම ඉතා වැදගත් වේ. ප්‍රමාද වේ නම් කලින් දැනුම් දිය යුතුය.',
  },
  {
    id: 'baeckerei',
    badge: 'Essen & Trinken · Bäckerei',
    titleDe: 'Frische Brötchen und Brezeln am Morgen',
    titleEn: 'Morning Bakery Culture (Bäckerei)',
    titleSi: 'උදෑසන ජර්මන් බේකරි සංස්කෘතිය',
    bodyDe: '„Guten Morgen! Ich hätte gern zwei Brötchen und eine Brezel, bitte!“ — So bestellt man höflich beim Bäcker.',
    bodyEn: 'Germany has over 3,000 types of bread! Ordering politely with „Ich hätte gern ... bitte“ sounds natural and friendly.',
    bodySi: 'ජර්මනියේ පාන් වර්ග 3,000කට වඩා ඇත! බේකරියේදී „Ich hätte gern zwei Brötchen, bitte“ ලෙස ආචාරශීලීව ඇණවුම් කරන්න.',
  },
];

export const GermanAtmosphereStrip: React.FC<{
  uiLang: UiLanguage;
  readinessPct: number;
  level: 'A1' | 'A2';
}> = ({ uiLang, readinessPct, level }) => {
  const [tipIdx, setTipIdx] = useState(0);
  const tip = GERMAN_CULTURE_TIPS[tipIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
      {/* Scenic Germany Berlin Banner with Animated Skyline Badge & Readiness */}
      <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border-2 border-slate-200 min-h-[175px] flex flex-col justify-end">
        <img
          src={ILLUSTRATIONS.germanyBerlinHero}
          alt="Berlin Brandenburg Gate, Fernsehturm and yellow tram"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/15" />

        <div className="relative z-10 p-4 sm:p-5 text-white space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
              Willkommen in Deutschland
            </span>
            <span className="rounded-lg bg-white/15 backdrop-blur-xs px-2.5 py-0.5 text-[11px] font-black font-mono-nums text-white">
              {level} Pass Readiness: {readinessPct}%
            </span>
          </div>
          <p className="text-sm font-black leading-snug">
            {uiLang === 'si'
              ? 'බර්ලින්, මියුනිච් සහ ප්‍රැන්ක්ෆර්ට් සැබෑ ජීවිත අත්දැකීම් සමඟ ඉගෙන ගන්න'
              : 'Train with authentic Berlin, Munich & Frankfurt everyday scenarios'}
          </p>
          <div className="h-2 rounded-full bg-white/25 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(8, readinessPct)}%` }}
              transition={{ duration: 0.6 }}
              className="h-full rounded-full bg-[#58CC02]"
            />
          </div>
        </div>
      </div>

      {/* Cultural Immersion Card (Schwarz-Rot-Gold spirit) */}
      <div className="lg:col-span-7 rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#1899D6]">
              <Compass className="w-4 h-4 shrink-0" />
              <span>{tip.badge}</span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-slate-900">
              {tip.titleDe}
            </h3>
            <p className="text-xs font-bold text-slate-600">
              {uiLang === 'si' ? tip.titleSi : tip.titleEn}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <AudioSpeedButtons text={`${tip.titleDe}. ${tip.bodyDe}`} compact />
            <button
              type="button"
              onClick={() => {
                playClickSound();
                setTipIdx((i) => (i + 1) % GERMAN_CULTURE_TIPS.length);
              }}
              aria-label="Next Germany culture tip"
              className="w-10 h-10 rounded-xl border-2 border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-1">
          <p className="text-xs font-extrabold text-slate-800">{tip.bodyDe}</p>
          <p className="text-xs text-slate-600">{tip.bodyEn}</p>
          <p className="text-xs font-bold text-[#0F2942]">{tip.bodySi}</p>
        </div>
      </div>
    </div>
  );
};
