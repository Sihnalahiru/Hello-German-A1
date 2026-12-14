export type Level = 'A1' | 'A2';
export type UiLanguage = 'en' | 'si';
export type MainTab = 'learn' | 'practice' | 'grammar' | 'exam' | 'profile';
export type GenderArticle = 'der' | 'die' | 'das';

export interface VocabCard {
  id: string;
  de: string;
  article?: GenderArticle;
  plural?: string;
  en: string;
  si: string;
  exampleDe: string;
  exampleEn: string;
  exampleSi: string;
  visualTag: string;
}

export interface RedemittelPhrase {
  id: string;
  de: string;
  en: string;
  si: string;
  context: string;
}

export type QuizType = 'choice' | 'article' | 'listening' | 'fill' | 'sentence';

export interface QuizQuestion {
  id: string;
  type: QuizType;
  promptDe: string;
  promptEn: string;
  promptSi: string;
  audioText?: string;
  dialogueLines?: Array<{ speaker: 'A' | 'B'; text: string }>;
  options: string[];
  correctAnswer: string;
  explanationEn: string;
  explanationSi: string;
}

export interface CurriculumChapter {
  id: string;
  level: Level;
  order: number;
  titleDe: string;
  titleEn: string;
  titleSi: string;
  subtitleEn: string;
  subtitleSi: string;
  iconName: string;
  accentColor: string;
  vocab: VocabCard[];
  redemittel: RedemittelPhrase[];
  quizzes: QuizQuestion[];
}

export interface GrammarRow {
  col1: string;
  col2: string;
  col3: string;
  col4?: string;
}

export interface GrammarDrill {
  questionDe: string;
  options: string[];
  answer: string;
  noteEn: string;
  noteSi: string;
}

export interface GrammarTopic {
  id: string;
  level: Level;
  titleDe: string;
  titleEn: string;
  titleSi: string;
  summaryEn: string;
  summarySi: string;
  keyPointsEn: string[];
  keyPointsSi: string[];
  tableHeaders: string[];
  tableRows: GrammarRow[];
  examples: Array<{ de: string; en: string; si: string; article?: GenderArticle }>;
  drills: GrammarDrill[];
}

export interface IrregularVerb {
  infinitiv: string;
  praesensEr: string;
  praeteritum: string;
  perfekt: string;
  auxiliary: 'haben' | 'sein';
  level: Level;
  en: string;
  si: string;
  exampleDe: string;
}

// ==================== 100% GERMAN GOETHE EXAM TYPES ====================

export interface ExamDialogueLine {
  speaker: 'A' | 'B';
  text: string;
}

export interface ExamHoerenQuestion {
  id: string;
  teil: 1 | 2 | 3;
  nummerLabel: string;
  situation?: string;
  frage: string;
  maxPlays: 1 | 2;
  audioFile?: string; // bundled local Goethe mp4 if available
  dialogue?: ExamDialogueLine[];
  optionImages?: string[];
  options: string[];
  correctIndex: number;
  erklaerung: string;
}

export interface ExamLesenQuestion {
  id: string;
  teil: 1 | 2 | 3;
  nummerLabel: string;
  kontextTitel: string;
  textPassage: string;
  textPassageB?: string; // for Teil 2 website matching
  frage: string;
  options: string[];
  correctIndex: number;
  erklaerung: string;
}

export interface ExamSchreibenFormField {
  id: string;
  label: string;
  placeholder: string;
  prefilled?: string;
  sampleValue: string;
}

export interface ExamSchreibenData {
  teil1Titel: string;
  teil1Kontext: string;
  formFields: ExamSchreibenFormField[];
  teil2Titel: string;
  teil2Aufgabe: string;
  teil2Punkte: string[];
  minWords: number;
  musterloesung: string;
}

export interface ExamSprechenCard {
  id: string;
  teil: 1 | 2 | 3;
  titel: string;
  anweisung: string;
  thema?: string;
  stichpunkte: string[];
  beispielAntwort: string;
  visualTag?: string;
}

export interface GoetheExamSet {
  id: string;
  level: Level;
  modelltestNumber: 1 | 2 | 3 | 4;
  titel: string;
  untertitel: string;
  hoerenMinutes: number;
  lesenMinutes: number;
  schreibenMinutes: number;
  sprechenMinutes: number;
  hoerenQuestions: ExamHoerenQuestion[];
  lesenQuestions: ExamLesenQuestion[];
  schreiben: ExamSchreibenData;
  sprechenCards: ExamSprechenCard[];
}

export type DailyGoalXp = 20 | 50 | 100 | 150;

export interface ExamResultRecord {
  id: string;
  examId: string;
  examTitle: string;
  level: Level;
  dateIso: string;
  hoerenScore: number; // out of 25
  lesenScore: number; // out of 25
  schreibenScore: number; // out of 25
  sprechenScore: number; // out of 25
  totalScore: number; // out of 100
  passed: boolean;
}

export interface GameProgressState {
  level: Level;
  uiLang: UiLanguage;
  totalXp: number;
  dailyXp: number;
  dailyGoalXp: DailyGoalXp;
  lastActiveDate: string;
  streakDays: number;
  gems: number;
  hearts: number;
  chapterStars: Record<string, number>; // chapterId -> 0..3 stars
  learnedVocabIds: string[];
  completedTodayQuizzes: number;
  highAccuracyQuizToday: boolean;
  wordsLearnedToday: number;
  claimedQuestsToday: string[];
  examHistory: ExamResultRecord[];
}

// Keep Alphabet types for integrated German Alphabet trainer
export interface AlphabetItem {
  letter: string;
  upper: string;
  lower: string;
  nameDe: string;
  ipa: string;
  phoneticSi: string;
  phoneticEn: string;
  tipSi: string;
  tipEn: string;
  exampleWord: string;
  exampleArticle?: GenderArticle;
  exampleSi: string;
  exampleEn: string;
  isSpecial?: boolean;
}

export interface SoundCombination {
  pattern: string;
  ipa: string;
  soundSi: string;
  soundEn: string;
  exampleDe: string;
  exampleSi: string;
  exampleEn: string;
}
