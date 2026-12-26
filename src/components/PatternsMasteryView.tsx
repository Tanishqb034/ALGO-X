import React, { useState, useMemo } from 'react';
import { 
  ChevronDown, 
  Check, 
  Search, 
  Star, 
  ExternalLink, 
  X,
  Sparkles
} from 'lucide-react';
import { TWENTY_DSA_PATTERN_GROUPS, PatternProblem, DsaPatternGroup } from '../data/twentyDsaPatternsData';
import { ProblemItem } from '../types/hynts';

interface PatternsMasteryViewProps {
  onOpenProblem?: (problem: ProblemItem) => void;
  solvedIds?: Set<string>;
}

export const PatternsMasteryView: React.FC<PatternsMasteryViewProps> = ({
  onOpenProblem,
}) => {
  const [showBanner, setShowBanner] = useState<boolean>(true);
  const [showFullDesc, setShowFullDesc] = useState<boolean>(true);
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');

  // Solved problem IDs stored in localStorage
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('algox_patterns_solved');
      if (stored) return new Set(JSON.parse(stored));
    } catch {
      // ignore
    }
    return new Set<string>();
  });

  // Bookmarked problem IDs stored in localStorage
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('algox_patterns_bookmarked');
      if (stored) return new Set(JSON.parse(stored));
    } catch {
      // ignore
    }
    return new Set<string>();
  });

  const toggleSolved = (id: string) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('algox_patterns_solved', JSON.stringify(Array.from(next)));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('algox_patterns_bookmarked', JSON.stringify(Array.from(next)));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleGroup = (groupId: string) => {
    setExpandedGroupId((prev) => (prev === groupId ? null : groupId));
  };

  const totalProblems = 180;
  const solvedCount = solvedIds.size;
  const progressPercent = Math.round((solvedCount / totalProblems) * 100);

  // SVG Circular progress
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  // Filter groups and problems by search
  const filteredGroups = useMemo(() => {
    return TWENTY_DSA_PATTERN_GROUPS.map((group) => {
      const matchingProblems = group.problems.filter((p) => {
        if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = p.title.toLowerCase().includes(q);
          const matchesGroup = group.name.toLowerCase().includes(q);
          const matchesNum = p.number.toString() === searchQuery.trim();
          return matchesTitle || matchesGroup || matchesNum;
        }
        return true;
      });

      return {
        ...group,
        filteredProblems: matchingProblems
      };
    }).filter((group) => {
      if (!searchQuery.trim() && difficultyFilter === 'All') return true;
      return group.filteredProblems.length > 0;
    });
  }, [searchQuery, difficultyFilter]);

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      
      {/* Top Yellow Announcement Banner matching Screenshot image_ac51ffa8.png */}
      {showBanner && (
        <div className="relative -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 px-4 py-2.5 bg-[#f59e0b] text-[#1e1e1e] font-bold text-xs sm:text-sm flex items-center justify-center shadow-xs">
          <div className="flex items-center gap-2 text-center pr-6">
            <span className="shrink-0 font-extrabold text-blue-950">
              💎 Algox Gold Mine — Launching Soon.
            </span>
            <a 
              href="#waitlist" 
              onClick={(e) => {
                e.preventDefault();
                alert('Thank you for your interest! Algox Gold Mine waitlist joined.');
              }}
              className="underline hover:text-black transition-colors"
            >
              Join the Waitlist!
            </a>
          </div>
          <button
            onClick={() => setShowBanner(false)}
            aria-label="Dismiss banner"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-1 text-black/70 hover:text-black rounded transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      )}

      {/* Header & Description */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
          20 Essential DSA Patterns
        </h1>

        {showFullDesc ? (
          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-4xl">
            Master Data Structures &amp; Algorithms (DSA) with the ultimate interview preparation sheet. Designed by experienced Software Engineers from top MAANG companies, this roadmap covers 20 essential coding patterns to improve problem-solving, strengthen coding skills, and help you crack software engineering interviews.
          </p>
        ) : (
          <p className="text-sm text-muted line-clamp-1 max-w-4xl">
            Master Data Structures &amp; Algorithms (DSA) with the ultimate interview preparation sheet. Designed by experienced Software Engineers from top MAANG companies...
          </p>
        )}

        <button
          onClick={() => setShowFullDesc(!showFullDesc)}
          className="text-xs sm:text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors cursor-pointer inline-block"
        >
          {showFullDesc ? 'Read Less' : 'Read More'}
        </button>

        {/* Meta By Algox Platform • 180 Problems */}
        <div className="text-xs font-semibold text-muted flex items-center gap-2 pt-1">
          <span>By algox platform</span>
          <span>•</span>
          <span>180 Problems</span>
        </div>
      </div>

      {/* Overall Progress Card matching Screenshot image_ac51ffa8.png */}
      <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
            <svg className="w-14 h-14 transform -rotate-90" viewBox="0 0 54 54">
              <circle
                cx="27"
                cy="27"
                r={radius}
                className="stroke-border"
                strokeWidth="4"
                fill="transparent"
              />
              <circle
                cx="27"
                cy="27"
                r={radius}
                className="stroke-blue-500 transition-all duration-500 ease-out"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-xs font-bold text-foreground">
              {progressPercent}%
            </span>
          </div>

          <div>
            <div className="text-sm font-bold text-foreground">Overall Progress</div>
            <div className="text-xs text-muted font-medium mt-0.5">
              {solvedCount}/{totalProblems}
            </div>
          </div>
        </div>

        {/* Difficulty Filter Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-full bg-background/80 border border-border/80 self-start sm:self-auto">
          {(['All', 'Easy', 'Medium', 'Hard'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setDifficultyFilter(filter)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                difficultyFilter === filter
                  ? 'bg-surface text-foreground border border-border shadow-xs'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search patterns or problems (e.g. Sliding Window, Fast and Slow, 3Sum, Tree)..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-xs sm:text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-blue-500/60 transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted hover:text-foreground font-semibold"
          >
            Clear
          </button>
        )}
      </div>

      {/* Accordion Pattern Groups List matching Screenshot image_ac51ffa8.png */}
      <div className="space-y-3">
        {filteredGroups.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted bg-surface/50 border border-border rounded-2xl">
            No patterns or problems found matching your criteria.
          </div>
        ) : (
          filteredGroups.map((group) => {
            const isExpanded = expandedGroupId === group.id || searchQuery.trim().length > 0;
            const groupProblems = group.filteredProblems || group.problems;
            const groupSolved = group.problems.filter((p) => solvedIds.has(p.id)).length;
            const groupPercent = Math.round((groupSolved / group.totalProblems) * 100);

            return (
              <div 
                key={group.id}
                className="rounded-2xl border border-border bg-surface/60 overflow-hidden transition-all shadow-xs"
              >
                {/* Accordion Header Row */}
                <div
                  onClick={() => toggleGroup(group.id)}
                  className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-surface-hover/50 select-none transition-colors"
                >
                  {/* Pattern Name */}
                  <h3 className="text-sm sm:text-base font-bold text-foreground">
                    {group.name}
                  </h3>

                  {/* Progress Fraction & Bar + Chevron */}
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="text-xs sm:text-sm font-semibold text-muted">
                      {groupSolved}/{group.totalProblems}
                    </span>

                    {/* Horizontal Pill Progress Bar */}
                    <div className="w-24 sm:w-36 h-2 rounded-full bg-border/80 overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 rounded-full transition-all duration-300"
                        style={{ width: `${groupPercent}%` }}
                      />
                    </div>

                    {/* Chevron Indicator */}
                    <ChevronDown className={`w-4 h-4 text-muted/80 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`} />
                  </div>
                </div>

                {/* Expanded Problems List */}
                {isExpanded && (
                  <div className="border-t border-border/80 divide-y divide-border/50 bg-background/50">
                    {groupProblems.map((problem) => {
                      const isProblemSolved = solvedIds.has(problem.id);
                      const isBookmarked = bookmarkedIds.has(problem.id);

                      return (
                        <div 
                          key={problem.id}
                          className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-surface/50 transition-colors"
                        >
                          {/* Left: Checkbox + Number + Title */}
                          <div className="flex items-center gap-3 min-w-0 pr-2">
                            <button
                              type="button"
                              onClick={() => toggleSolved(problem.id)}
                              aria-label={`Mark ${problem.title} solved`}
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                                isProblemSolved
                                  ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                                  : 'border-muted/50 hover:border-muted bg-background/50'
                              }`}
                            >
                              {isProblemSolved && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </button>

                            <span className="text-xs font-bold text-muted w-6 shrink-0">
                              {problem.number}.
                            </span>

                            <span className={`text-xs sm:text-sm font-semibold truncate transition-colors ${
                              isProblemSolved ? 'text-muted line-through opacity-80' : 'text-foreground'
                            }`}>
                              {problem.title}
                            </span>
                          </div>

                          {/* Right: Practice Links + Difficulty Badge + Bookmark */}
                          <div className="flex items-center gap-3 shrink-0">
                            {/* LeetCode Button */}
                            <a
                              href={problem.leetcodeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-surface border border-border/80 hover:border-orange-500/50 hover:text-orange-400 text-muted transition-colors flex items-center gap-1"
                              title="Solve on LeetCode"
                            >
                              <span>LeetCode</span>
                              <ExternalLink className="w-3 h-3 opacity-60" />
                            </a>

                            {/* GFG Button */}
                            <a
                              href={problem.gfgUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-surface border border-border/80 hover:border-emerald-500/50 hover:text-emerald-400 text-muted transition-colors flex items-center gap-1"
                              title="Practice on GeeksforGeeks"
                            >
                              <span>GFG</span>
                              <ExternalLink className="w-3 h-3 opacity-60" />
                            </a>

                            {/* Difficulty Badge */}
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                              problem.difficulty === 'Easy'
                                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                                : problem.difficulty === 'Medium'
                                ? 'bg-amber-950/40 text-amber-400 border-amber-800/50'
                                : 'bg-rose-950/40 text-rose-400 border-rose-800/50'
                            }`}>
                              {problem.difficulty}
                            </span>

                            {/* Bookmark Star */}
                            <button
                              type="button"
                              onClick={() => toggleBookmark(problem.id)}
                              aria-label="Bookmark problem"
                              className="p-1 rounded-lg hover:bg-surface-hover text-muted transition-colors cursor-pointer"
                            >
                              <Star className={`w-4 h-4 transition-colors ${
                                isBookmarked ? 'fill-amber-400 text-amber-400' : 'text-muted/60 hover:text-foreground'
                              }`} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
