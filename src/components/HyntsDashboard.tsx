import React, { useState, useMemo } from 'react';
import { 
  Flame, 
  ChevronLeft, 
  ChevronRight, 
  TrendingUp, 
  CheckCircle2, 
  Target, 
  Award,
  Trophy
} from 'lucide-react';
import { computeUserStats, getLocalDateKey } from '../utils/userStats';

interface HyntsDashboardProps {
  onNavigateToSheets: () => void;
  solvedCount: number;
  totalAttempts: number;
  successfulAttempts: number;
  dailyActivity: Record<string, number>;
  userName?: string;
  targetGoal?: string;
}

export const HyntsDashboard: React.FC<HyntsDashboardProps> = ({
  onNavigateToSheets,
  solvedCount = 0,
  totalAttempts = 0,
  successfulAttempts = 0,
  dailyActivity = {},
  userName,
  targetGoal,
}) => {
  const [chartMetric, setChartMetric] = useState<'rating' | 'solved'>('rating');
  const [timeframe, setTimeframe] = useState<'30d' | '7d'>('7d');

  const today = useMemo(() => new Date(), []);
  const [calendarDate, setCalendarDate] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDay, setSelectedDay] = useState<number>(today.getDate());

  const stats = useMemo(
    () =>
      computeUserStats({
        solvedCount,
        totalAttempts,
        successfulAttempts,
        dailyActivity,
      }),
    [solvedCount, totalAttempts, successfulAttempts, dailyActivity]
  );

  // Build points for 7d or 30d window
  const chartPoints = useMemo(() => {
    if (timeframe === '7d') {
      return stats.dailyRatingPoints;
    }

    // 30-day sampled points (every 5 days + today = 7 clean axis ticks)
    const activeKeys = Object.entries(dailyActivity || {})
      .filter(([, count]) => count > 0)
      .map(([k]) => k)
      .sort();

    // Recompute rating map for 30d window
    const ratingByDate: Record<string, number> = {};
    let runningStreak = 0;
    let cumulative = 0;
    for (let i = 0; i < activeKeys.length; i++) {
      const key = activeKeys[i];
      if (i === 0) runningStreak = 1;
      else {
        const prevParts = activeKeys[i - 1].split('-').map(Number);
        const curParts = key.split('-').map(Number);
        const prevMs = Date.UTC(prevParts[0], prevParts[1] - 1, prevParts[2]);
        const curMs = Date.UTC(curParts[0], curParts[1] - 1, curParts[2]);
        const gap = Math.round((curMs - prevMs) / (1000 * 60 * 60 * 24));
        runningStreak = gap === 1 ? runningStreak + 1 : 1;
      }
      cumulative += 50 + (runningStreak > 1 ? 20 : 0) + (dailyActivity[key] || 0) * 15;
      ratingByDate[key] = cumulative;
    }

    const points = [];
    const offsets = [29, 24, 19, 14, 9, 4, 0];
    for (const offset of offsets) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
      const key = getLocalDateKey(d);
      let ratingAtDate = 0;
      for (const ak of activeKeys) {
        if (ak <= key) {
          ratingAtDate = ratingByDate[ak];
        }
      }
      // Sum solved in the 5-day bucket ending at key
      let bucketSolved = 0;
      for (let b = 0; b < 5 && offset + b <= 29; b++) {
        const bd = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (offset + b));
        bucketSolved += dailyActivity[getLocalDateKey(bd)] || 0;
      }
      points.push({
        dateKey: key,
        label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        solvedCount: bucketSolved,
        cumulativeRating: ratingAtDate,
      });
    }
    return points;
  }, [timeframe, stats.dailyRatingPoints, dailyActivity, today]);

  // SVG polyline geometry (700x180 viewBox, y from 25 to 160)
  const svgGeometry = useMemo(() => {
    const values = chartPoints.map((p) =>
      chartMetric === 'rating' ? p.cumulativeRating : p.solvedCount
    );
    const maxVal = Math.max(...values, 0);
    const count = chartPoints.length;
    const coords = chartPoints.map((p, idx) => {
      const val = chartMetric === 'rating' ? p.cumulativeRating : p.solvedCount;
      const x = count <= 1 ? 350 : 24 + (idx / (count - 1)) * 652;
      const y = maxVal === 0 ? 160 : 160 - (val / maxVal) * 125;
      return { x, y, val, label: p.label };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
      .join(' ');
    const areaPath =
      coords.length > 0
        ? `${linePath} L ${coords[coords.length - 1].x} 165 L ${coords[0].x} 165 Z`
        : '';

    return { coords, linePath, areaPath, maxVal };
  }, [chartPoints, chartMetric]);

  // Calendar grid for currently viewed month
  const calYear = calendarDate.getFullYear();
  const calMonth = calendarDate.getMonth();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstWeekday = new Date(calYear, calMonth, 1).getDay();
  const monthLabel = calendarDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const leadingBlanks = Array.from({ length: firstWeekday }, (_, i) => i);
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const selectedDateKey = getLocalDateKey(new Date(calYear, calMonth, selectedDay));
  const selectedDaySolved = dailyActivity[selectedDateKey] || 0;

  const periodSolvedTotal = useMemo(() => {
    const days = timeframe === '7d' ? 7 : 30;
    let sum = 0;
    for (let i = 0; i < days; i++) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      sum += dailyActivity[getLocalDateKey(d)] || 0;
    }
    return sum;
  }, [timeframe, dailyActivity, today]);

  const firstName = userName ? userName.trim().split(/\s+/)[0] : '';

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-foreground">
            {firstName ? `Welcome back, ${firstName}` : 'Dashboard'}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Track your daily consistency, accuracy, and day-by-day rating progression.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-muted">Rank:</span>
            <span className="text-foreground font-bold">{stats.rankTier}</span>
          </div>
          {targetGoal && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-semibold text-muted">
              <Target className="w-3.5 h-3.5 text-orange-500" />
              <span>Goal: <span className="text-foreground">{targetGoal}</span></span>
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Activity & Rating Chart (Left) + Streak Calendar (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT: Activity & Day-by-Day Rating Card */}
        <div className="lg:col-span-8 p-6 sm:p-7 rounded-2xl bg-surface border border-border shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  {chartMetric === 'rating' ? 'Day-by-Day Rating' : 'Daily Activity'}
                </h2>
                <p className="text-xs text-muted mt-0.5">
                  {chartMetric === 'rating'
                    ? `Current Rating: ${stats.rating} pts (${stats.activeDays} active ${stats.activeDays === 1 ? 'day' : 'days'})`
                    : `Problems solved in the last ${timeframe === '7d' ? '7' : '30'} days`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                {/* Metric Toggle */}
                <div className="inline-flex p-1 rounded-xl bg-background border border-border/80">
                  <button
                    onClick={() => setChartMetric('rating')}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      chartMetric === 'rating'
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'text-muted hover:text-foreground'
                    }`}
                  >
                    Rating
                  </button>
                  <button
                    onClick={() => setChartMetric('solved')}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      chartMetric === 'solved'
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'text-muted hover:text-foreground'
                    }`}
                  >
                    Solved
                  </button>
                </div>

                {/* Timeframe Filter Buttons */}
                <div className="inline-flex p-1 rounded-xl bg-background border border-border/80">
                  <button
                    onClick={() => setTimeframe('30d')}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      timeframe === '30d'
                        ? 'bg-foreground text-background shadow-xs'
                        : 'text-muted hover:text-foreground'
                    }`}
                  >
                    30 Days
                  </button>
                  <button
                    onClick={() => setTimeframe('7d')}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                      timeframe === '7d'
                        ? 'bg-foreground text-background shadow-xs'
                        : 'text-muted hover:text-foreground'
                    }`}
                  >
                    7 Days
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive SVG Chart */}
            <div className="relative h-56 w-full pt-4">
              {/* Horizontal Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 pb-8">
                <div className="border-b border-dashed border-border w-full" />
                <div className="border-b border-dashed border-border w-full" />
                <div className="border-b border-dashed border-border w-full" />
                <div className="border-b border-dashed border-border w-full" />
              </div>

              {/* SVG Area & Polyline */}
              <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 700 180">
                <defs>
                  <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#f97316" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {svgGeometry.areaPath && (
                  <path d={svgGeometry.areaPath} fill="url(#activityGradient)" />
                )}

                {svgGeometry.linePath && (
                  <path
                    d={svgGeometry.linePath}
                    fill="none"
                    stroke={svgGeometry.maxVal === 0 ? 'currentColor' : '#f97316'}
                    className={svgGeometry.maxVal === 0 ? 'text-border' : ''}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}

                {svgGeometry.coords.map((pt, idx) => {
                  const isLast = idx === svgGeometry.coords.length - 1;
                  return (
                    <g key={idx}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isLast ? 5 : 4}
                        className={
                          isLast && pt.val > 0
                            ? 'fill-orange-500 stroke-foreground'
                            : 'fill-background stroke-foreground'
                        }
                        strokeWidth="2"
                      >
                        <title>{`${pt.label}: ${pt.val} ${chartMetric === 'rating' ? 'rating' : 'solved'}`}</title>
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Baseline Horizontal line */}
              <div className="absolute bottom-6 left-0 right-0 border-b border-border/80" />

              {/* X-Axis Dates */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[11px] font-medium text-muted px-2">
                {chartPoints.map((d, idx) => (
                  <span key={idx}>{d.label}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <strong className="text-foreground font-semibold">
                {periodSolvedTotal} {periodSolvedTotal === 1 ? 'problem' : 'problems'}
              </strong>{' '}
              solved in the last {timeframe === '7d' ? '7' : '30'} days
            </span>
            <button
              onClick={onNavigateToSheets}
              className="text-orange-500 hover:underline font-semibold cursor-pointer"
            >
              Solve problems to grow rating &rarr;
            </button>
          </div>
        </div>

        {/* RIGHT: Streak & Dynamic Month Calendar */}
        <div className="lg:col-span-4 p-6 sm:p-7 rounded-2xl bg-surface border border-border shadow-xs flex flex-col justify-between">
          <div>
            {/* Streak Header */}
            <div className="flex items-center justify-center gap-1.5 mb-3 text-orange-500">
              <Flame className="w-4 h-4 fill-orange-500" />
              <span className="text-xs font-black tracking-widest uppercase">
                STREAK
              </span>
            </div>

            {/* Month Selector */}
            <div className="flex items-center justify-between mb-6 px-2">
              <button
                onClick={() => {
                  setCalendarDate(new Date(calYear, calMonth - 1, 1));
                  setSelectedDay(1);
                }}
                aria-label="Previous month"
                className="p-1 rounded-lg hover:bg-surface-hover text-muted hover:text-foreground cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <h3 className="text-base font-bold text-foreground">
                {monthLabel}
              </h3>
              <button
                onClick={() => {
                  setCalendarDate(new Date(calYear, calMonth + 1, 1));
                  setSelectedDay(1);
                }}
                aria-label="Next month"
                className="p-1 rounded-lg hover:bg-surface-hover text-muted hover:text-foreground cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Day of Week Headers */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted mb-2">
              <span>Su</span>
              <span>Mo</span>
              <span>Tu</span>
              <span>We</span>
              <span>Th</span>
              <span>Fr</span>
              <span>Sa</span>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium">
              {leadingBlanks.map((blank) => (
                <div key={`blank-${blank}`} className="h-9" />
              ))}
              {calendarDays.map((day) => {
                const dateKey = getLocalDateKey(new Date(calYear, calMonth, day));
                const isSelectedDay = day === selectedDay;
                const isStreakActive = (dailyActivity[dateKey] || 0) > 0;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`h-9 w-9 mx-auto rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isSelectedDay
                        ? 'border-2 border-orange-500 text-foreground font-bold shadow-xs'
                        : isStreakActive
                        ? 'bg-orange-500/15 text-orange-400 font-semibold'
                        : 'text-muted hover:text-foreground hover:bg-surface-hover'
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Current Streak Stat */}
          <div className="mt-6 pt-4 border-t border-border/60 space-y-2 text-xs">
            <div className="flex items-center justify-between text-muted">
              <span>{selectedDateKey}</span>
              <span className="font-semibold text-foreground">
                {selectedDaySolved} solved
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Current Streak</span>
              <span className="font-bold text-orange-500 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-orange-500" />
                {stats.currentStreak} {stats.currentStreak === 1 ? 'Day' : 'Days'} Active
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between text-muted mb-2">
            <span className="text-xs font-semibold uppercase">Total Problems</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{stats.totalSolved}</div>
          <div className="text-xs text-muted mt-1">
            {stats.totalSolved === 0 ? 'Solve your first problem today' : 'Synced to your account'}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between text-muted mb-2">
            <span className="text-xs font-semibold uppercase">Accuracy</span>
            <Target className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{stats.accuracy}%</div>
          <div className="text-xs text-muted mt-1">
            {totalAttempts === 0
              ? 'No submissions yet'
              : `${successfulAttempts} / ${totalAttempts} successful`}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between text-muted mb-2">
            <span className="text-xs font-semibold uppercase">Day-by-Day Rating</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{stats.rating}</div>
          <div className="text-xs text-muted mt-1">
            {stats.rating === 0
              ? 'Increases daily as you solve'
              : `${stats.rankTier} Tier • +50/day + streak`}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between text-muted mb-2">
            <span className="text-xs font-semibold uppercase">Max Streak</span>
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
          </div>
          <div className="text-2xl font-black text-foreground">
            {stats.maxStreak} {stats.maxStreak === 1 ? 'Day' : 'Days'}
          </div>
          <div className="text-xs text-muted mt-1">
            {stats.activeDays === 0 ? 'Start your streak today' : `${stats.activeDays} total active days`}
          </div>
        </div>
      </div>
    </div>
  );
};
