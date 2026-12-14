import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  Mic,
  PenTool,
  Play,
  RotateCcw,
  ShieldAlert,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  GOETHE_EXAM_SETS,
  getLocalExamAudioUrl,
  getLocalExamImageUrl,
} from '../data/examData';
import { ExamResultRecord, GoetheExamSet, Level } from '../types';
import { ConfettiBurst } from './ConfettiBurst';
import { ExaminerAvatar } from './ExaminerAvatar';
import { VocabGraphic } from './VocabGraphic';
import { speakDialogue, speakGerman, stopGermanSpeech } from '../utils/speech';
import { playClickSound, playFanfareSound } from '../utils/soundEffects';

interface GoetheExamViewProps {
  defaultLevel: Level;
  onSaveResult: (record: ExamResultRecord) => void;
  onExamSessionChange?: (active: boolean) => void;
}

type ExamModule = 'hoeren' | 'lesen' | 'schreiben' | 'sprechen';

const MODULE_ORDER: ExamModule[] = ['hoeren', 'lesen', 'schreiben', 'sprechen'];

const MODULE_TITLES: Record<ExamModule, string> = {
  hoeren: 'Modul 1 · Hören',
  lesen: 'Modul 2 · Lesen',
  schreiben: 'Modul 3 · Schreiben',
  sprechen: 'Modul 4 · Sprechen',
};

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export const GoetheExamView: React.FC<GoetheExamViewProps> = ({
  defaultLevel,
  onSaveResult,
  onExamSessionChange,
}) => {
  const [filterLevel, setFilterLevel] = useState<'ALLE' | 'A1' | 'A2'>(defaultLevel);
  const [activeExam, setActiveExam] = useState<GoetheExamSet | null>(null);
  const [activeModule, setActiveModule] = useState<ExamModule>('hoeren');
  const [examCompleted, setExamCompleted] = useState(false);

  // Module Countdown Timer (seconds)
  const [secondsLeft, setSecondsLeft] = useState(1200);

  // Answers state
  const [hoerenAnswers, setHoerenAnswers] = useState<Record<string, number>>({});
  const [hoerenPlays, setHoerenPlays] = useState<Record<string, number>>({});
  const [playingQuestionId, setPlayingQuestionId] = useState<string | null>(null);

  const [lesenAnswers, setLesenAnswers] = useState<Record<string, number>>({});

  const [schreibenForm, setSchreibenForm] = useState<Record<string, string>>({});
  const [schreibenText, setSchreibenText] = useState('');
  const [showMusterloesung, setShowMusterloesung] = useState(false);

  const [sprechenDoneCards, setSprechenDoneCards] = useState<Record<string, boolean>>({});
  const [showSprechenBeispiel, setShowSprechenBeispiel] = useState<Record<string, boolean>>({});

  // Examiner audio state
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [examinerSpeaking, setExaminerSpeaking] = useState(false);
  const [showSolutions, setShowSolutions] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);

  const filteredExams = useMemo(
    () =>
      filterLevel === 'ALLE'
        ? GOETHE_EXAM_SETS
        : GOETHE_EXAM_SETS.filter((e) => e.level === filterLevel),
    [filterLevel]
  );

  // Notify parent when entering/exiting active exam
  useEffect(() => {
    onExamSessionChange?.(Boolean(activeExam));
    return () => {
      onExamSessionChange?.(false);
      stopAllAudio();
    };
  }, [activeExam, onExamSessionChange]);

  // Countdown tick
  useEffect(() => {
    if (!activeExam || examCompleted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeExam, examCompleted]);

  const stopAllAudio = () => {
    stopGermanSpeech();
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    setPlayingQuestionId(null);
    setExaminerSpeaking(false);
  };

  const getModuleSeconds = (exam: GoetheExamSet, mod: ExamModule): number => {
    if (mod === 'hoeren') return exam.hoerenMinutes * 60;
    if (mod === 'lesen') return exam.lesenMinutes * 60;
    if (mod === 'schreiben') return exam.schreibenMinutes * 60;
    return exam.sprechenMinutes * 60;
  };

  const speakExaminerMessage = (msg: string) => {
    if (voiceMuted) return;
    setExaminerSpeaking(true);
    speakGerman(msg, {
      rate: 0.95,
      onEnd: () => setExaminerSpeaking(false),
    });
  };

  const startExam = (exam: GoetheExamSet) => {
    playClickSound();
    stopAllAudio();
    setActiveExam(exam);
    setActiveModule('hoeren');
    setExamCompleted(false);
    setSecondsLeft(getModuleSeconds(exam, 'hoeren'));
    setHoerenAnswers({});
    setHoerenPlays({});
    setLesenAnswers({});
    setSchreibenForm({});
    setSchreibenText('');
    setShowMusterloesung(false);
    setSprechenDoneCards({});
    setShowSprechenBeispiel({});
    setShowSolutions(false);

    speakExaminerMessage(
      `Willkommen zur Prüfung ${exam.titel}. Wir beginnen mit Modul eins: Hören. Bitte achten Sie genau auf die erlaubte Wiedergabezahl.`
    );
  };

  const switchModule = (mod: ExamModule) => {
    if (!activeExam) return;
    playClickSound();
    stopAllAudio();
    setActiveModule(mod);
    setSecondsLeft(getModuleSeconds(activeExam, mod));

    const promptMap: Record<ExamModule, string> = {
      hoeren: 'Modul eins: Hören. Sie haben zwanzig bis dreißig Minuten Zeit.',
      lesen: 'Modul zwei: Lesen. Lesen Sie die Texte aufmerksam und kreuzen Sie Richtig oder Falsch an.',
      schreiben: 'Modul drei: Schreiben. Bitte füllen Sie Teil eins aus und schreiben Sie Ihren Text in Teil zwei.',
      sprechen: 'Modul vier: Sprechen. Bitte sprechen Sie laut und deutlich zu allen Stichpunkten auf der Karte.',
    };
    speakExaminerMessage(promptMap[mod]);
  };

  const handlePlayHoerenQuestion = (qId: string, maxPlays: number, audioFile?: string, dialogue?: { speaker: 'A' | 'B'; text: string }[]) => {
    const used = hoerenPlays[qId] ?? 0;
    if (playingQuestionId === qId) {
      stopAllAudio();
      return;
    }
    if (used >= maxPlays) return;

    stopAllAudio();
    setHoerenPlays((prev) => ({ ...prev, [qId]: used + 1 }));
    setPlayingQuestionId(qId);

    if (audioFile) {
      let fellBack = false;
      const triggerFallback = () => {
        if (fellBack) return;
        fellBack = true;
        if (dialogue && dialogue.length > 0) {
          speakDialogue(dialogue, {
            rate: 0.94,
            onComplete: () => setPlayingQuestionId(null),
          });
        } else {
          setPlayingQuestionId(null);
        }
      };

      const audio = new Audio(getLocalExamAudioUrl(audioFile));
      audio.setAttribute('playsinline', 'true');
      audio.preload = 'auto';
      audioElRef.current = audio;
      audio.onended = () => setPlayingQuestionId(null);
      audio.onerror = triggerFallback;
      audio.load();
      audio.play().catch(triggerFallback);
    } else if (dialogue && dialogue.length > 0) {
      speakDialogue(dialogue, {
        rate: 0.94,
        onComplete: () => setPlayingQuestionId(null),
      });
    } else {
      setPlayingQuestionId(null);
    }
  };

  const calculateScores = (exam: GoetheExamSet) => {
    // Module 1: Hören -> 25 pts
    const hoerenCorrect = exam.hoerenQuestions.filter(
      (q) => hoerenAnswers[q.id] === q.correctIndex
    ).length;
    const hoerenScore = Math.round((hoerenCorrect / exam.hoerenQuestions.length) * 25);

    // Module 2: Lesen -> 25 pts
    const lesenCorrect = exam.lesenQuestions.filter(
      (q) => lesenAnswers[q.id] === q.correctIndex
    ).length;
    const lesenScore = Math.round((lesenCorrect / exam.lesenQuestions.length) * 25);

    // Module 3: Schreiben -> 25 pts (Form fields up to 10 pts + Word count & structure up to 15 pts)
    const filledFields = exam.schreiben.formFields.filter(
      (f) => (schreibenForm[f.id] ?? '').trim().length >= 2
    ).length;
    const fieldScore =
      exam.schreiben.formFields.length > 0
        ? Math.round((filledFields / exam.schreiben.formFields.length) * 10)
        : 10;
    const words = countWords(schreibenText);
    const essayScore = Math.min(15, Math.round((words / exam.schreiben.minWords) * 15));
    const schreibenScore = Math.min(25, fieldScore + essayScore);

    // Module 4: Sprechen -> 25 pts
    const completedCards = exam.sprechenCards.filter((c) => sprechenDoneCards[c.id]).length;
    const sprechenScore = Math.round((completedCards / exam.sprechenCards.length) * 25);

    const totalScore = hoerenScore + lesenScore + schreibenScore + sprechenScore;
    const passed = totalScore >= 60;

    return {
      hoerenCorrect,
      lesenCorrect,
      hoerenScore,
      lesenScore,
      schreibenScore,
      sprechenScore,
      totalScore,
      passed,
    };
  };

  const finishExam = () => {
    if (!activeExam) return;
    stopAllAudio();
    const s = calculateScores(activeExam);
    setExamCompleted(true);
    playFanfareSound();
    onSaveResult({
      id: `res_${Date.now()}`,
      examId: activeExam.id,
      examTitle: activeExam.titel,
      level: activeExam.level,
      dateIso: new Date().toISOString().slice(0, 10),
      hoerenScore: s.hoerenScore,
      lesenScore: s.lesenScore,
      schreibenScore: s.schreibenScore,
      sprechenScore: s.sprechenScore,
      totalScore: s.totalScore,
      passed: s.passed,
    });
    speakExaminerMessage(
      s.passed
        ? `Herzlichen Glückwunsch! Sie haben die Prüfung mit ${s.totalScore} von hundert Punkten bestanden.`
        : `Die Prüfung ist beendet. Sie haben ${s.totalScore} von hundert Punkten erreicht. Zum Bestehen braucht man sechzig Punkte.`
    );
  };

  // ==================== EXAM HUB (100% DEUTSCH) ====================
  if (!activeExam) {
    return (
      <div className="space-y-6 pb-10">
        <div className="rounded-3xl border-2 border-slate-800 border-b-4 bg-[#0F2942] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-300">
              <ShieldAlert className="w-4 h-4" />
              <span>Prüfungsmodus · 100 % Deutsch</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Goethe-Zertifikat Prüfungssimulator (8 Modelltests · A1 & A2)
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Trainieren Sie mit 8 vollständigen Modelltests unter echten Prüfungsbedingungen: vier
              Module (Hören, Lesen, Schreiben, Sprechen), echte Zeitvorgaben, begrenzte
              Audiowiedergabe und offizielle Punkteauswertung (ab 60 von 100 Punkten: Bestanden).
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-2xl bg-white/10 p-1.5 self-start">
            {(['ALLE', 'A1', 'A2'] as const).map((lv) => (
              <button
                key={lv}
                type="button"
                onClick={() => {
                  playClickSound();
                  setFilterLevel(lv);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-black transition-all cursor-pointer min-h-[40px] ${
                  filterLevel === lv
                    ? 'bg-white text-[#0F2942]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Complete Modelltests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredExams.map((exam) => (
            <div
              key={exam.id}
              className="rounded-3xl border-2 border-slate-200 border-b-4 bg-white p-6 flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-xl px-3 py-1 text-xs font-black uppercase ${
                      exam.level === 'A1'
                        ? 'bg-emerald-100 text-[#46A302]'
                        : 'bg-sky-100 text-[#1899D6]'
                    }`}
                  >
                    {exam.level} · Modelltest {exam.modelltestNumber}
                  </span>
                  <span className="text-xs font-bold text-slate-500 font-mono-nums">
                    100 Punkte · 60 zum Bestehen
                  </span>
                </div>

                <h2 className="text-xl font-black text-slate-900">{exam.titel}</h2>
                <p className="text-xs sm:text-sm text-slate-600">{exam.untertitel}</p>

                <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-bold text-slate-700">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center gap-2">
                    <Headphones className="w-4 h-4 text-[#1CB0F6]" />
                    <span>Hören ({exam.hoerenMinutes} Min.)</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#58CC02]" />
                    <span>Lesen ({exam.lesenMinutes} Min.)</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center gap-2">
                    <PenTool className="w-4 h-4 text-[#FF9600]" />
                    <span>Schreiben ({exam.schreibenMinutes} Min.)</span>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center gap-2">
                    <Mic className="w-4 h-4 text-[#CE82FF]" />
                    <span>Sprechen ({exam.sprechenMinutes} Min.)</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => startExam(exam)}
                className="w-full rounded-2xl border-2 border-b-4 border-[#091A2B] bg-[#0F2942] px-5 py-3.5 text-sm font-black text-white hover:bg-[#193B5C] active:translate-y-0.5 active:border-b-2 transition-all cursor-pointer min-h-[48px] inline-flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Prüfung jetzt starten</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==================== CERTIFICATE / RESULTS SCREEN (100% DEUTSCH) ====================
  if (examCompleted) {
    const res = calculateScores(activeExam);
    const praedikat =
      res.totalScore >= 90
        ? 'Sehr gut'
        : res.totalScore >= 80
        ? 'Gut'
        : res.totalScore >= 70
        ? 'Befriedigend'
        : res.totalScore >= 60
        ? 'Ausreichend'
        : 'Nicht bestanden';

    return (
      <div className="space-y-6 pb-12 max-w-4xl mx-auto">
        <ConfettiBurst active={res.passed} />

        <div
          className={`rounded-3xl border-2 border-b-8 p-6 sm:p-8 bg-white space-y-6 ${
            res.passed ? 'border-emerald-300' : 'border-rose-300'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-1">
              <span
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-black uppercase ${
                  res.passed
                    ? 'bg-emerald-100 text-[#347D00]'
                    : 'bg-rose-100 text-[#B91C1C]'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>
                  {res.passed ? `Bestanden · Prädikat: ${praedikat}` : 'Nicht bestanden'}
                </span>
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 pt-1">
                Prüfungsergebnis — {activeExam.titel}
              </h1>
              <p className="text-xs font-semibold text-slate-500">
                Bestehensgrenze: 60 von 100 Punkten (60 %)
              </p>
            </div>

            <div className="rounded-3xl border-2 border-slate-200 bg-slate-50 px-6 py-4 text-center shrink-0">
              <p className="text-xs font-black uppercase text-slate-500">Gesamtpunktzahl</p>
              <p
                className={`text-4xl font-black font-mono-nums ${
                  res.passed ? 'text-[#46A302]' : 'text-[#EA2B2B]'
                }`}
              >
                {res.totalScore} / 100
              </p>
            </div>
          </div>

          {/* 4 Module Breakdown */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { label: 'Hören', score: res.hoerenScore, detail: `${res.hoerenCorrect}/${activeExam.hoerenQuestions.length} richtig`, color: 'bg-sky-50 border-sky-200 text-[#1899D6]' },
              { label: 'Lesen', score: res.lesenScore, detail: `${res.lesenCorrect}/${activeExam.lesenQuestions.length} richtig`, color: 'bg-emerald-50 border-emerald-200 text-[#46A302]' },
              { label: 'Schreiben', score: res.schreibenScore, detail: `${countWords(schreibenText)} Wörter`, color: 'bg-amber-50 border-amber-200 text-amber-700' },
              { label: 'Sprechen', score: res.sprechenScore, detail: 'Aufgaben bearbeitet', color: 'bg-purple-50 border-purple-200 text-purple-700' },
            ].map((m) => (
              <div key={m.label} className={`rounded-2xl border-2 p-4 space-y-1 ${m.color}`}>
                <p className="text-xs font-black uppercase">{m.label}</p>
                <p className="text-2xl font-black font-mono-nums">{m.score} / 25</p>
                <p className="text-[11px] font-bold opacity-85">{m.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowSolutions((s) => !s)}
              className="rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-5 py-3 text-sm font-extrabold text-slate-800 hover:bg-slate-50 cursor-pointer min-h-[46px]"
            >
              {showSolutions ? 'Lösungen ausblenden' : 'Alle Lösungen & Erklärungen ansehen'}
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => startExam(activeExam)}
                className="rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#1CB0F6] px-5 py-3 text-sm font-black text-white cursor-pointer min-h-[46px] inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Prüfung wiederholen</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  stopAllAudio();
                  setActiveExam(null);
                  setExamCompleted(false);
                }}
                className="rounded-2xl border-2 border-b-4 border-[#091A2B] bg-[#0F2942] px-5 py-3 text-sm font-black text-white cursor-pointer min-h-[46px]"
              >
                Zur Prüfungsübersicht
              </button>
            </div>
          </div>
        </div>

        {/* Full German Answer Review */}
        {showSolutions && (
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 space-y-6">
            <h2 className="text-lg font-black text-slate-900">
              Auswertung: Hören & Lesen (Lösungsschlüssel)
            </h2>
            <div className="space-y-3">
              {activeExam.hoerenQuestions.map((q) => {
                const userAns = hoerenAnswers[q.id];
                const ok = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border p-4 space-y-1 ${
                      ok ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-black">
                      <span>{q.nummerLabel}: {q.frage}</span>
                      {ok ? (
                        <span className="text-[#46A302] inline-flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Richtig
                        </span>
                      ) : (
                        <span className="text-[#EA2B2B] inline-flex items-center gap-1">
                          <XCircle className="w-4 h-4" /> Falsch
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-800">
                      Lösung: {q.options[q.correctIndex]}
                    </p>
                    <p className="text-xs text-slate-600">{q.erklaerung}</p>
                  </div>
                );
              })}

              {activeExam.lesenQuestions.map((q) => {
                const userAns = lesenAnswers[q.id];
                const ok = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border p-4 space-y-1 ${
                      ok ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-black">
                      <span>Lesen · {q.nummerLabel}: {q.frage}</span>
                      {ok ? (
                        <span className="text-[#46A302] inline-flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Richtig
                        </span>
                      ) : (
                        <span className="text-[#EA2B2B] inline-flex items-center gap-1">
                          <XCircle className="w-4 h-4" /> Falsch
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-bold text-slate-800">
                      Lösung: {q.options[q.correctIndex]}
                    </p>
                    <p className="text-xs text-slate-600">{q.erklaerung}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== ACTIVE EXAM RUNNER (100% DEUTSCH ONLY) ====================
  const currentIdx = MODULE_ORDER.indexOf(activeModule);
  const nextModule = MODULE_ORDER[currentIdx + 1];

  return (
    <div className="space-y-5 pb-12">
      {/* Top German Exam Control Bar */}
      <div className="rounded-3xl border-2 border-slate-800 bg-[#0F2942] text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              stopAllAudio();
              setActiveExam(null);
            }}
            className="rounded-xl bg-white/15 hover:bg-white/25 px-3 py-2 text-xs font-black inline-flex items-center gap-1.5 cursor-pointer min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Beenden</span>
          </button>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Prüfungssimulation · Nur Deutsch
            </p>
            <h2 className="text-sm sm:text-base font-black truncate">{activeExam.titel}</h2>
          </div>
        </div>

        {/* Real Countdown Timer */}
        <div
          className={`rounded-2xl border-2 px-4 py-2 flex items-center gap-2 font-mono-nums font-black text-base ${
            secondsLeft < 180
              ? 'border-rose-400 bg-rose-600 text-white'
              : 'border-white/25 bg-white/10 text-white'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>{formatTimer(secondsLeft)}</span>
        </div>
      </div>

      {/* 4 Module Step Tabs (100% Deutsch) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {MODULE_ORDER.map((mod) => {
          const isActive = mod === activeModule;
          return (
            <button
              key={mod}
              type="button"
              onClick={() => switchModule(mod)}
              className={`rounded-2xl border-2 border-b-4 px-3 py-2.5 text-xs font-black transition-all cursor-pointer min-h-[44px] ${
                isActive
                  ? 'border-[#1899D6] bg-[#1CB0F6] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {MODULE_TITLES[mod]}
            </button>
          );
        })}
      </div>

      {/* Animated Examiner (Strict 100% German) */}
      <ExaminerAvatar
        phase={playingQuestionId ? 'listening' : 'marking'}
        isSpeaking={examinerSpeaking || Boolean(playingQuestionId)}
        germanOnly
        uiLang="en"
        voiceMuted={voiceMuted}
        onToggleMute={() => {
          if (!voiceMuted) stopGermanSpeech();
          setVoiceMuted((m) => !m);
        }}
        onReplayVoice={() =>
          speakExaminerMessage(
            `${MODULE_TITLES[activeModule]}. Bitte bearbeiten Sie alle Aufgaben sorgfältig und achten Sie auf die Restzeit.`
          )
        }
        messageDe={
          activeModule === 'hoeren'
            ? 'Sie hören jetzt die Gespräche und Durchsagen. Achten Sie darauf, ob Sie den Text einmal oder zweimal hören dürfen.'
            : activeModule === 'lesen'
            ? 'Lesen Sie alle Texte, E-Mails und Schilder genau durch und wählen Sie die passende Antwort.'
            : activeModule === 'schreiben'
            ? 'Füllen Sie zuerst die Felder in Teil eins aus und schreiben Sie anschließend den Text in Teil zwei.'
            : 'Sprechen Sie laut zu den Aufgabenkarten. Klicken Sie auf „Aufgabe bearbeitet“, sobald Sie Ihre Antwort geübt haben.'
        }
      />

      {/* ==================== MODUL 1-4 INHALT ==================== */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeModule}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          {/* ==================== MODUL 1: HÖREN ==================== */}
          {activeModule === 'hoeren' && (
            <div className="space-y-4">
              {activeExam.hoerenQuestions.map((q) => {
                const usedPlays = hoerenPlays[q.id] ?? 0;
                const remaining = Math.max(0, q.maxPlays - usedPlays);
                const isPlaying = playingQuestionId === q.id;
                const selectedIdx = hoerenAnswers[q.id];

                return (
                  <div
                    key={q.id}
                    className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="rounded-lg bg-sky-100 text-[#1899D6] px-2.5 py-1 text-xs font-black">
                          {q.nummerLabel}
                        </span>
                        {q.situation && (
                          <p className="text-xs font-bold text-slate-500 mt-1.5">{q.situation}</p>
                        )}
                        <h3 className="text-base sm:text-lg font-black text-slate-900 mt-1">
                          {q.frage}
                        </h3>
                      </div>

                      {/* Strict Play-Limit Audio Player */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1" aria-hidden="true">
                          {[0.4, 0.85, 0.55, 0.95, 0.45].map((h, i) => (
                            <motion.span
                              key={i}
                              className={`w-1 rounded-full ${isPlaying ? 'bg-[#1CB0F6]' : 'bg-slate-300'}`}
                              animate={isPlaying ? { height: [6, 22 * h, 8] } : { height: 8 }}
                              transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0, delay: i * 0.08 }}
                            />
                          ))}
                        </div>

                        <button
                          type="button"
                          disabled={!isPlaying && remaining === 0}
                          onClick={() =>
                            handlePlayHoerenQuestion(q.id, q.maxPlays, q.audioFile, q.dialogue)
                          }
                          className={`rounded-2xl border-2 border-b-4 px-4 py-2 text-xs font-black inline-flex items-center gap-2 cursor-pointer min-h-[44px] disabled:opacity-45 ${
                            isPlaying
                              ? 'border-rose-500 bg-[#FF4B4B] text-white'
                              : 'border-[#1899D6] bg-[#1CB0F6] text-white'
                          }`}
                        >
                          {isPlaying ? (
                            <>
                              <Square className="w-3.5 h-3.5 fill-current" />
                              <span>Stopp</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-4 h-4" />
                              <span>
                                {remaining === 0
                                  ? 'Abgespielt (0× übrig)'
                                  : `Abspielen (${remaining}× von ${q.maxPlays}×)`}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div
                      className={`grid gap-3 ${
                        q.optionImages && q.optionImages.length > 0
                          ? 'grid-cols-1 sm:grid-cols-3'
                          : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {q.options.map((opt, idx) => {
                        const isPicked = selectedIdx === idx;
                        const imgFile = q.optionImages?.[idx];
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              playClickSound();
                              setHoerenAnswers((prev) => ({ ...prev, [q.id]: idx }));
                            }}
                            className={`text-left rounded-2xl border-2 border-b-4 p-3.5 transition-all cursor-pointer flex flex-col gap-2.5 ${
                              isPicked
                                ? 'border-[#1899D6] bg-sky-50 text-[#0F2942]'
                                : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            {imgFile && (
                              <div className="w-full h-28 rounded-xl bg-white border border-slate-200 overflow-hidden flex items-center justify-center p-1">
                                <img
                                  src={getLocalExamImageUrl(imgFile)}
                                  alt={opt}
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                            )}
                            <span className="text-sm font-extrabold">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ==================== MODUL 2: LESEN ==================== */}
          {activeModule === 'lesen' && (
            <div className="space-y-4">
              {activeExam.lesenQuestions.map((q) => {
                const selectedIdx = lesenAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-emerald-100 text-[#46A302] px-2.5 py-1 text-xs font-black">
                        {q.nummerLabel} · {q.kontextTitel}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-800 leading-relaxed">
                        {q.textPassage}
                      </div>
                      {q.textPassageB && (
                        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-800 leading-relaxed">
                          {q.textPassageB}
                        </div>
                      )}
                    </div>

                    <p className="text-base font-black text-slate-900">{q.frage}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, idx) => {
                        const isPicked = selectedIdx === idx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              playClickSound();
                              setLesenAnswers((prev) => ({ ...prev, [q.id]: idx }));
                            }}
                            className={`text-left rounded-2xl border-2 border-b-4 px-4 py-3 text-sm font-extrabold transition-all cursor-pointer min-h-[48px] ${
                              isPicked
                                ? 'border-[#46A302] bg-emerald-50 text-[#347D00]'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ==================== MODUL 3: SCHREIBEN ==================== */}
          {activeModule === 'schreiben' && (
            <div className="space-y-5">
              {/* Teil 1 Formular / SMS */}
              <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-6 space-y-4">
                <h3 className="text-lg font-black text-slate-900">
                  {activeExam.schreiben.teil1Titel}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed rounded-2xl bg-amber-50 border border-amber-200 p-4 font-medium">
                  {activeExam.schreiben.teil1Kontext}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {activeExam.schreiben.formFields.map((field) => (
                    <div key={field.id} className="space-y-1">
                      <label className="block text-xs font-black text-slate-700">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={schreibenForm[field.id] ?? ''}
                        onChange={(e) =>
                          setSchreibenForm((prev) => ({ ...prev, [field.id]: e.target.value }))
                        }
                        placeholder={field.placeholder}
                        className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-[#FF9600] focus:bg-white focus:outline-none min-h-[44px]"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Teil 2 E-Mail schreiben + Wortzähler + Musterlösung */}
              <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-black text-slate-900">
                    {activeExam.schreiben.teil2Titel}
                  </h3>
                  <span
                    className={`rounded-xl px-3 py-1 text-xs font-black font-mono-nums ${
                      countWords(schreibenText) >= activeExam.schreiben.minWords
                        ? 'bg-emerald-100 text-[#46A302]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    Wörter: {countWords(schreibenText)} / min. {activeExam.schreiben.minWords}
                  </span>
                </div>

                <p className="text-sm font-bold text-slate-800">{activeExam.schreiben.teil2Aufgabe}</p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 font-medium">
                  {activeExam.schreiben.teil2Punkte.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>

                <textarea
                  rows={6}
                  value={schreibenText}
                  onChange={(e) => setSchreibenText(e.target.value)}
                  placeholder="Schreiben Sie hier Ihren Brief oder Ihre E-Mail auf Deutsch..."
                  className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-900 focus:border-[#FF9600] focus:bg-white focus:outline-none"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowMusterloesung((s) => !s)}
                    className="rounded-xl border-2 border-slate-300 bg-white px-4 py-2 text-xs font-black text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[40px] inline-flex items-center gap-1.5"
                  >
                    <FileText className="w-4 h-4" />
                    <span>{showMusterloesung ? 'Musterlösung verbergen' : 'Musterlösung anzeigen'}</span>
                  </button>
                </div>

                {showMusterloesung && (
                  <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
                    <p className="text-xs font-black uppercase text-[#46A302]">
                      Musterlösung (Bewertungsbeispiel)
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-sm font-medium text-slate-900 leading-relaxed">
                      {activeExam.schreiben.musterloesung}
                    </pre>
                    <p className="text-xs font-bold text-slate-600 pt-1">
                      Checkliste: Anrede vorhanden · Alle 3 Leitpunkte beantwortet · Grußformel am Ende.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ==================== MODUL 4: SPRECHEN ==================== */}
          {activeModule === 'sprechen' && (
            <div className="space-y-4">
              {activeExam.sprechenCards.map((card) => {
                const isDone = Boolean(sprechenDoneCards[card.id]);
                const showTip = Boolean(showSprechenBeispiel[card.id]);
                return (
                  <div
                    key={card.id}
                    className={`rounded-3xl border-2 bg-white p-4 sm:p-6 space-y-4 ${
                      isDone ? 'border-emerald-300' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <VocabGraphic visualTag={card.visualTag ?? 'chat'} alt={card.titel} size="md" />
                        <div className="space-y-1">
                          <span className="rounded-lg bg-purple-100 text-purple-700 px-2.5 py-0.5 text-xs font-black">
                            {card.titel}
                          </span>
                          {card.thema && (
                            <p className="text-sm font-black text-slate-900">Thema: {card.thema}</p>
                          )}
                          <p className="text-xs sm:text-sm text-slate-600 font-medium">
                            {card.anweisung}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          speakExaminerMessage(`${card.titel}. ${card.anweisung}`)
                        }
                        className="rounded-xl border-2 border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-black text-slate-700 hover:bg-slate-100 cursor-pointer inline-flex items-center gap-1.5 min-h-[40px]"
                      >
                        <Volume2 className="w-4 h-4 text-[#1CB0F6]" />
                        <span>Aufgabe anhören</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {card.stichpunkte.map((pt) => (
                        <span
                          key={pt}
                          className="rounded-xl border-2 border-slate-200 bg-slate-50 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-slate-800"
                        >
                          {pt}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setShowSprechenBeispiel((prev) => ({
                              ...prev,
                              [card.id]: !prev[card.id],
                            }))
                          }
                          className="rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-xs font-extrabold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[40px]"
                        >
                          {showTip ? 'Beispiel ausblenden' : 'Beispielantwort anzeigen'}
                        </button>
                        {showTip && (
                          <button
                            type="button"
                            onClick={() => speakGerman(card.beispielAntwort, { rate: 0.9 })}
                            className="rounded-xl border-2 border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-extrabold text-[#1899D6] cursor-pointer inline-flex items-center gap-1.5 min-h-[40px]"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Vorlesen</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          playClickSound();
                          setSprechenDoneCards((prev) => ({
                            ...prev,
                            [card.id]: !prev[card.id],
                          }));
                        }}
                        className={`rounded-2xl border-2 border-b-4 px-4 py-2 text-xs font-black cursor-pointer min-h-[42px] inline-flex items-center gap-1.5 ${
                          isDone
                            ? 'border-[#46A302] bg-[#58CC02] text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{isDone ? 'Gesprochen ✓' : 'Als gesprochen markieren'}</span>
                      </button>
                    </div>

                    {showTip && (
                      <div className="rounded-2xl border border-purple-200 bg-purple-50/60 p-4 text-sm font-medium text-slate-800">
                        „{card.beispielAntwort}“
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Module Progression Footer (100% Deutsch) */}
      <div className="rounded-3xl border-2 border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-xs font-bold text-slate-500">
          Alle Antworten werden automatisch für das Zertifikat gespeichert.
        </span>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
          {nextModule ? (
            <button
              type="button"
              onClick={() => switchModule(nextModule)}
              className="rounded-2xl border-2 border-b-4 border-[#1899D6] bg-[#1CB0F6] px-5 py-3 text-sm font-black text-white hover:brightness-105 cursor-pointer min-h-[46px] inline-flex items-center justify-center gap-2"
            >
              <span>Weiter zu {MODULE_TITLES[nextModule]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={finishExam}
            className="rounded-2xl border-2 border-b-4 border-[#46A302] bg-[#58CC02] px-5 py-3 text-sm font-black text-white hover:brightness-105 cursor-pointer min-h-[46px] inline-flex items-center justify-center gap-2"
          >
            <Award className="w-4 h-4" />
            <span>Prüfung abgeben & auswerten</span>
          </button>
        </div>
      </div>
    </div>
  );
};
