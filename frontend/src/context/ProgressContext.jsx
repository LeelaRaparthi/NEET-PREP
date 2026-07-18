import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { BADGES } from "../data/badges";
import { POINTS } from "../data/points";
import {
  daysBetween,
  formatDateKey,
  loadJSON,
  saveJSON,
  todayKey,
} from "../utils/storage";
import { useAuth } from "./AuthContext";

const ProgressContext = createContext(null);

function progressKey(userId) {
  return `neet_master_progress_${userId}`;
}

function createDefaultProgress() {
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    activeDates: [],
    points: 0,
    questionsSolved: 0,
    correctAnswers: 0,
    quizzesCompleted: 0,
    ncertSolved: 0,
    bestAccuracy: 0,
    dailyQuizCompletedDate: null,
    earnedBadges: {},
    quizHistory: [],
    topicStats: {},
    subjectStats: {
      biology: { attempted: 0, correct: 0 },
      chemistry: { attempted: 0, correct: 0 },
      physics: { attempted: 0, correct: 0 },
    },
  };
}

function topicKey(q) {
  return `${q.subjectId}|${q.chapterId}|${q.topicId}`;
}

/**
 * Tracks streaks, points, badges, quiz history in localStorage.
 * Backend will replace this later with Spring Boot APIs.
 */
export function ProgressProvider({ children }) {
  const { user } = useAuth();
  const [progress, setProgress] = useState(() => createDefaultProgress());

  useEffect(() => {
    if (!user) {
      setProgress(createDefaultProgress());
      return;
    }
    setProgress(loadJSON(progressKey(user.id), createDefaultProgress()));
  }, [user]);

  const persist = useCallback(
    (next) => {
      setProgress(next);
      if (user) saveJSON(progressKey(user.id), next);
    },
    [user]
  );

  const evaluateBadges = useCallback((stats, earnedBadges) => {
    const newlyEarned = [];
    const updated = { ...earnedBadges };
    for (const badge of BADGES) {
      if (!updated[badge.id] && badge.check(stats)) {
        updated[badge.id] = new Date().toISOString();
        newlyEarned.push(badge);
      }
    }
    return { updated, newlyEarned };
  }, []);

  const applyStreak = useCallback((prev) => {
    const today = todayKey();
    let { currentStreak, longestStreak, lastActiveDate, activeDates, points } = prev;

    if (lastActiveDate === today) {
      return { currentStreak, longestStreak, lastActiveDate, activeDates, points, streakBonus: 0 };
    }

    if (!lastActiveDate) {
      currentStreak = 1;
    } else {
      const gap = daysBetween(lastActiveDate, today);
      if (gap === 1) currentStreak += 1;
      else currentStreak = 1;
    }

    longestStreak = Math.max(longestStreak, currentStreak);
    lastActiveDate = today;
    if (!activeDates.includes(today)) activeDates = [...activeDates, today];

    let streakBonus = 0;
    if (currentStreak === 7) streakBonus += POINTS.STREAK_7;
    if (currentStreak === 30) streakBonus += POINTS.STREAK_30;
    points += streakBonus;

    return { currentStreak, longestStreak, lastActiveDate, activeDates, points, streakBonus };
  }, []);

  /**
   * Save a completed quiz result and update all related stats.
   */
  const recordQuizResult = useCallback(
    (result) => {
      if (!user) return { newlyEarned: [], pointsGained: 0 };

      const streakUpdate = applyStreak(progress);
      let pointsGained =
        POINTS.QUIZ_COMPLETE +
        result.correct * POINTS.CORRECT_ANSWER +
        streakUpdate.streakBonus;

      if (result.isDaily) {
        pointsGained += POINTS.DAILY_CHALLENGE;
      }

      const topicStats = { ...progress.topicStats };
      const subjectStats = {
        biology: { ...progress.subjectStats.biology },
        chemistry: { ...progress.subjectStats.chemistry },
        physics: { ...progress.subjectStats.physics },
      };

      let ncertSolved = progress.ncertSolved;

      for (const item of result.analysis) {
        const tk = topicKey(item.question);
        if (!topicStats[tk]) {
          topicStats[tk] = {
            subjectId: item.question.subjectId,
            chapterId: item.question.chapterId,
            topicId: item.question.topicId,
            attempted: 0,
            correct: 0,
          };
        }
        topicStats[tk].attempted += 1;
        if (item.isCorrect) topicStats[tk].correct += 1;

        const sid = item.question.subjectId;
        if (subjectStats[sid]) {
          subjectStats[sid].attempted += 1;
          if (item.isCorrect) subjectStats[sid].correct += 1;
        }

        if (item.question.category === "ncert_line") ncertSolved += 1;
      }

      const accuracy = result.total > 0 ? (result.correct / result.total) * 100 : 0;

      const quizEntry = {
        id: `quiz_${Date.now()}`,
        date: new Date().toISOString(),
        name: result.name,
        subjectId: result.subjectId || "mixed",
        score: result.correct,
        total: result.total,
        accuracy,
        timeTaken: result.timeTaken,
        wrong: result.wrong,
        unanswered: result.unanswered,
        analysis: result.analysis,
        isDaily: !!result.isDaily,
      };

      const nextBase = {
        ...progress,
        ...streakUpdate,
        points: streakUpdate.points + pointsGained - streakUpdate.streakBonus,
        questionsSolved: progress.questionsSolved + result.total - result.unanswered,
        correctAnswers: progress.correctAnswers + result.correct,
        quizzesCompleted: progress.quizzesCompleted + 1,
        ncertSolved,
        bestAccuracy: Math.max(progress.bestAccuracy, accuracy),
        dailyQuizCompletedDate: result.isDaily
          ? todayKey()
          : progress.dailyQuizCompletedDate,
        topicStats,
        subjectStats,
        quizHistory: [quizEntry, ...progress.quizHistory].slice(0, 50),
      };

      // Fix points: streakUpdate.points already includes streak bonus;
      // we need quiz points + daily on top of that (without double-counting streak).
      nextBase.points =
        streakUpdate.points +
        POINTS.QUIZ_COMPLETE +
        result.correct * POINTS.CORRECT_ANSWER +
        (result.isDaily ? POINTS.DAILY_CHALLENGE : 0);

      const statsForBadges = {
        quizzesCompleted: nextBase.quizzesCompleted,
        currentStreak: nextBase.currentStreak,
        longestStreak: nextBase.longestStreak,
        ncertSolved: nextBase.ncertSolved,
        bestAccuracy: nextBase.bestAccuracy,
        questionsSolved: nextBase.questionsSolved,
        biologyComplete: false,
        chemistryComplete: false,
        physicsComplete: false,
      };

      const { updated, newlyEarned } = evaluateBadges(statsForBadges, progress.earnedBadges);
      nextBase.earnedBadges = updated;

      persist(nextBase);
      return {
        newlyEarned,
        pointsGained:
          POINTS.QUIZ_COMPLETE +
          result.correct * POINTS.CORRECT_ANSWER +
          streakUpdate.streakBonus +
          (result.isDaily ? POINTS.DAILY_CHALLENGE : 0),
        quizId: quizEntry.id,
      };
    },
    [user, progress, applyStreak, evaluateBadges, persist]
  );

  const isDailyCompletedToday = progress.dailyQuizCompletedDate === todayKey();

  const weakTopics = useMemo(() => {
    return Object.values(progress.topicStats)
      .filter((t) => t.attempted >= 2 && t.correct / t.attempted < 0.6)
      .map((t) => ({
        ...t,
        accuracy: Math.round((t.correct / t.attempted) * 100),
      }))
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 5);
  }, [progress.topicStats]);

  const overallAccuracy = useMemo(() => {
    if (progress.questionsSolved === 0) return 0;
    return Math.round((progress.correctAnswers / progress.questionsSolved) * 100);
  }, [progress]);

  const getCalendarDays = useCallback((days = 28) => {
    const result = [];
    const today = new Date();
    const active = new Set(progress.activeDates);
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = formatDateKey(d);
      const isFuture = false;
      result.push({
        date: key,
        label: d.toLocaleDateString("en-IN", { weekday: "short" }),
        dayNum: d.getDate(),
        active: active.has(key),
        isToday: key === todayKey(),
        locked: isFuture,
      });
    }
    return result;
  }, [progress.activeDates]);

  const value = useMemo(
    () => ({
      progress,
      recordQuizResult,
      weakTopics,
      overallAccuracy,
      isDailyCompletedToday,
      getCalendarDays,
      earnedBadgeIds: Object.keys(progress.earnedBadges),
    }),
    [
      progress,
      recordQuizResult,
      weakTopics,
      overallAccuracy,
      isDailyCompletedToday,
      getCalendarDays,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
