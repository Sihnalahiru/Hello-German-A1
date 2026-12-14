import { useCallback, useEffect, useState } from 'react';
import {
  DailyGoalXp,
  ExamResultRecord,
  GameProgressState,
  Level,
  UiLanguage,
} from '../types';

const STORAGE_KEY = 'hello_german_gamified_v2';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayIso(): string {
  const d = new Date(Date.now() - 86400000);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

const DEFAULT_STATE: GameProgressState = {
  level: 'A1',
  uiLang: 'en',
  totalXp: 0,
  dailyXp: 0,
  dailyGoalXp: 50,
  lastActiveDate: getTodayIso(),
  streakDays: 1,
  gems: 120,
  hearts: 5,
  chapterStars: {},
  learnedVocabIds: [],
  completedTodayQuizzes: 0,
  highAccuracyQuizToday: false,
  wordsLearnedToday: 0,
  claimedQuestsToday: [],
  examHistory: [],
};

function loadInitialState(): GameProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<GameProgressState>;
    const today = getTodayIso();
    const yesterday = getYesterdayIso();

    let streak = parsed.streakDays ?? 1;
    let dailyXp = parsed.dailyXp ?? 0;
    let completedTodayQuizzes = parsed.completedTodayQuizzes ?? 0;
    let highAccuracyQuizToday = parsed.highAccuracyQuizToday ?? false;
    let wordsLearnedToday = parsed.wordsLearnedToday ?? 0;
    let claimedQuestsToday = parsed.claimedQuestsToday ?? [];

    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      dailyXp = 0;
      completedTodayQuizzes = 0;
      highAccuracyQuizToday = false;
      wordsLearnedToday = 0;
      claimedQuestsToday = [];
      if (parsed.lastActiveDate === yesterday) {
        streak = (parsed.streakDays ?? 1) + 1;
      } else {
        streak = 1;
      }
    }

    return {
      ...DEFAULT_STATE,
      ...parsed,
      lastActiveDate: today,
      streakDays: streak,
      dailyXp,
      completedTodayQuizzes,
      highAccuracyQuizToday,
      wordsLearnedToday,
      claimedQuestsToday,
      hearts: typeof parsed.hearts === 'number' ? Math.max(0, Math.min(5, parsed.hearts)) : 5,
      chapterStars: parsed.chapterStars ?? {},
      learnedVocabIds: Array.isArray(parsed.learnedVocabIds) ? parsed.learnedVocabIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useGameProgress() {
  const [state, setState] = useState<GameProgressState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const setLevel = useCallback((level: Level) => {
    setState((prev) => ({ ...prev, level }));
  }, []);

  const setUiLang = useCallback((uiLang: UiLanguage) => {
    setState((prev) => ({ ...prev, uiLang }));
  }, []);

  const setDailyGoalXp = useCallback((dailyGoalXp: DailyGoalXp) => {
    setState((prev) => ({ ...prev, dailyGoalXp }));
  }, []);

  const addXp = useCallback((amount: number, bonusGems = 0) => {
    const today = getTodayIso();
    setState((prev) => ({
      ...prev,
      lastActiveDate: today,
      totalXp: prev.totalXp + amount,
      dailyXp: (prev.lastActiveDate === today ? prev.dailyXp : 0) + amount,
      gems: prev.gems + bonusGems,
    }));
  }, []);

  const loseHeart = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1),
    }));
  }, []);

  const refillHearts = useCallback((costGems = 0) => {
    setState((prev) => {
      if (costGems > 0 && prev.gems < costGems) return prev;
      return {
        ...prev,
        hearts: 5,
        gems: prev.gems - costGems,
      };
    });
  }, []);

  const markVocabLearned = useCallback((vocabId: string) => {
    setState((prev) => {
      if (prev.learnedVocabIds.includes(vocabId)) return prev;
      return {
        ...prev,
        learnedVocabIds: [...prev.learnedVocabIds, vocabId],
        wordsLearnedToday: prev.wordsLearnedToday + 1,
        totalXp: prev.totalXp + 5,
        dailyXp: prev.dailyXp + 5,
      };
    });
  }, []);

  const recordChapterQuiz = useCallback(
    (chapterId: string, correctCount: number, totalCount: number) => {
      const ratio = totalCount > 0 ? correctCount / totalCount : 0;
      const earnedStars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.4 ? 1 : 0;
      const earnedXp = correctCount * 10 + (ratio >= 0.8 ? 25 : 10);
      const earnedGems = earnedStars * 5 + 5;

      setState((prev) => {
        const prevStars = prev.chapterStars[chapterId] ?? 0;
        return {
          ...prev,
          totalXp: prev.totalXp + earnedXp,
          dailyXp: prev.dailyXp + earnedXp,
          gems: prev.gems + earnedGems,
          completedTodayQuizzes: prev.completedTodayQuizzes + 1,
          highAccuracyQuizToday: prev.highAccuracyQuizToday || ratio >= 0.8,
          chapterStars: {
            ...prev.chapterStars,
            [chapterId]: Math.max(prevStars, earnedStars),
          },
        };
      });
    },
    []
  );

  const claimQuestReward = useCallback((questId: string, gemReward: number) => {
    setState((prev) => {
      if (prev.claimedQuestsToday.includes(questId)) return prev;
      return {
        ...prev,
        gems: prev.gems + gemReward,
        claimedQuestsToday: [...prev.claimedQuestsToday, questId],
      };
    });
  }, []);

  const saveExamResult = useCallback((record: ExamResultRecord) => {
    setState((prev) => ({
      ...prev,
      totalXp: prev.totalXp + (record.passed ? 100 : 40),
      dailyXp: prev.dailyXp + (record.passed ? 100 : 40),
      gems: prev.gems + (record.passed ? 30 : 10),
      examHistory: [record, ...prev.examHistory].slice(0, 20),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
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
  };
}
