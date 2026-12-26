export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function diffDays(a: Date, b: Date): number {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / (1000 * 60 * 60 * 24));
}

export interface DayRatingPoint {
  dateKey: string;
  label: string;
  solvedCount: number;
  cumulativeRating: number;
}

export interface ComputedUserStats {
  totalSolved: number;
  accuracy: number;
  rating: number;
  rankTier: string;
  activeDays: number;
  currentStreak: number;
  maxStreak: number;
  dailyRatingPoints: DayRatingPoint[];
}

export function getRankTier(rating: number): string {
  if (rating <= 0) return 'Unrated';
  if (rating < 250) return 'Bronze';
  if (rating < 600) return 'Silver';
  if (rating < 1200) return 'Gold';
  if (rating < 2000) return 'Platinum';
  return 'Grandmaster';
}

export function computeUserStats({
  solvedCount,
  totalAttempts,
  successfulAttempts,
  dailyActivity,
}: {
  solvedCount: number;
  totalAttempts: number;
  successfulAttempts: number;
  dailyActivity: Record<string, number>;
}): ComputedUserStats {
  const accuracy =
    totalAttempts > 0
      ? Math.min(100, Math.round((successfulAttempts / totalAttempts) * 1000) / 10)
      : 0;

  const activeKeys = Object.entries(dailyActivity || {})
    .filter(([, count]) => count > 0)
    .map(([key]) => key)
    .sort();

  const activeDays = activeKeys.length;

  let maxStreak = 0;
  let runningStreak = 0;
  let cumulativeRating = 0;
  const ratingByDate: Record<string, number> = {};

  for (let i = 0; i < activeKeys.length; i++) {
    const key = activeKeys[i];
    const solvedOnDay = dailyActivity[key] || 0;

    if (i === 0) {
      runningStreak = 1;
    } else {
      const gap = diffDays(parseDateKey(activeKeys[i - 1]), parseDateKey(key));
      runningStreak = gap === 1 ? runningStreak + 1 : 1;
    }
    if (runningStreak > maxStreak) {
      maxStreak = runningStreak;
    }

    // Day-by-day rating formula:
    // +50 for being active on a day, +20 streak bonus per consecutive day, +15 per solved problem
    const streakBonus = runningStreak > 1 ? 20 : 0;
    cumulativeRating += 50 + streakBonus + solvedOnDay * 15;
    ratingByDate[key] = cumulativeRating;
  }

  // Current streak (valid if last active day is today or yesterday)
  let currentStreak = 0;
  if (activeKeys.length > 0) {
    const today = new Date();
    const lastActive = parseDateKey(activeKeys[activeKeys.length - 1]);
    const daysSinceLast = diffDays(lastActive, today);
    if (daysSinceLast <= 1) {
      currentStreak = 1;
      for (let i = activeKeys.length - 1; i > 0; i--) {
        const gap = diffDays(parseDateKey(activeKeys[i - 1]), parseDateKey(activeKeys[i]));
        if (gap === 1) currentStreak += 1;
        else break;
      }
    }
  }

  // Fallback if solvedCount > 0 without dailyActivity entries
  const finalRating =
    cumulativeRating > 0 ? cumulativeRating : solvedCount > 0 ? solvedCount * 15 : 0;

  // Build 7-day / recent chronological points for chart display
  const today = new Date();
  const dailyRatingPoints: DayRatingPoint[] = [];
  let lastKnownRating = 0;

  // Sort active keys before window start to determine baseline rating
  const windowDays = 7;
  const startWindowDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (windowDays - 1));
  const startWindowKey = getLocalDateKey(startWindowDate);
  for (const key of activeKeys) {
    if (key < startWindowKey) {
      lastKnownRating = ratingByDate[key] || lastKnownRating;
    }
  }

  for (let offset = windowDays - 1; offset >= 0; offset--) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const key = getLocalDateKey(d);
    if (ratingByDate[key] !== undefined) {
      lastKnownRating = ratingByDate[key];
    }
    const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    dailyRatingPoints.push({
      dateKey: key,
      label,
      solvedCount: dailyActivity[key] || 0,
      cumulativeRating: lastKnownRating,
    });
  }

  return {
    totalSolved: solvedCount,
    accuracy,
    rating: finalRating,
    rankTier: getRankTier(finalRating),
    activeDays,
    currentStreak,
    maxStreak,
    dailyRatingPoints,
  };
}
