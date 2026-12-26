import React, { useState, useEffect, useMemo } from 'react';
import { 
  Check, 
  Copy, 
  ChevronDown, 
  Star, 
  Search, 
  Filter,
  CheckCircle2
} from 'lucide-react';
import { TOP_110_SQL_QUERIES, SqlQueryItem } from '../data/sqlQueriesData';

export const SqlSheetView: React.FC = () => {
  const [showFullDesc, setShowFullDesc] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard' | 'Bookmarked'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Solved IDs stored in localStorage
  const [solvedIds, setSolvedIds] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem('algox_sql_solved');
      if (stored) return new Set(JSON.parse(stored));
    } catch {
      // ignore
    }
    return new Set<number>();
  });

  // Bookmarked (Revision) IDs stored in localStorage
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem('algox_sql_bookmarked');
      if (stored) return new Set(JSON.parse(stored));
    } catch {
      // ignore
    }
    return new Set<number>();
  });

  const toggleSolved = (id: number) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('algox_sql_solved', JSON.stringify(Array.from(next)));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('algox_sql_bookmarked', JSON.stringify(Array.from(next)));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCopy = (id: number, code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const totalQueries = TOP_110_SQL_QUERIES.length;
  const solvedCount = solvedIds.size;
  const progressPercent = Math.round((solvedCount / totalQueries) * 100);

  const easyCount = TOP_110_SQL_QUERIES.filter(q => q.difficulty === 'Easy').length;
  const mediumCount = TOP_110_SQL_QUERIES.filter(q => q.difficulty === 'Medium').length;
  const hardCount = TOP_110_SQL_QUERIES.filter(q => q.difficulty === 'Hard').length;
  const bookmarkedCount = bookmarkedIds.size;

  const filteredQueries = useMemo(() => {
    return TOP_110_SQL_QUERIES.filter((item) => {
      // Filter tab
      if (activeFilter === 'Easy' && item.difficulty !== 'Easy') return false;
      if (activeFilter === 'Medium' && item.difficulty !== 'Medium') return false;
      if (activeFilter === 'Hard' && item.difficulty !== 'Hard') return false;
      if (activeFilter === 'Bookmarked' && !bookmarkedIds.has(item.id)) return false;

      // Search query
      if (searchQuery.trim()) {
        const queryLower = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(queryLower);
        const matchesCode = item.query.toLowerCase().includes(queryLower);
        const matchesId = item.id.toString() === searchQuery.trim();
        return matchesTitle || matchesCode || matchesId;
      }

      return true;
    });
  }, [activeFilter, searchQuery, bookmarkedIds]);

  // SVG circular progress calculation
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      
      {/* Title & Description matching uploaded screenshot */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
          Top 110 Most Asked SQL Interview Queries
        </h1>

        {showFullDesc ? (
          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-4xl">
            Comprehensive collection of the most frequently asked SQL query interview questions. Covers SELECT operations, JOINs, subqueries, aggregations, window functions, and complex real-world scenarios. Each query is production-ready and commonly asked in technical interviews at top companies.
          </p>
        ) : (
          <p className="text-sm text-muted line-clamp-1 max-w-4xl">
            Comprehensive collection of the most frequently asked SQL query interview questions. Covers SELECT operations, JOINs, subqueries, aggregations, window functions...
          </p>
        )}

        <button
          onClick={() => setShowFullDesc(!showFullDesc)}
          className="text-xs sm:text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors cursor-pointer inline-block"
        >
          {showFullDesc ? 'Read Less' : 'Read More'}
        </button>
      </div>

      {/* Progress Card & Filter Tabs matching screenshot */}
      <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
        
        {/* Left: Overall Progress Circular Meter */}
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
              {solvedCount}/{totalQueries}
            </div>
          </div>
        </div>

        {/* Right: Pill Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-background/80 border border-border/80">
          <button
            onClick={() => setActiveFilter('All')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'All'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            All <span className="opacity-80 font-normal">{totalQueries}</span>
          </button>

          <button
            onClick={() => setActiveFilter('Easy')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'Easy'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Easy <span className="opacity-80 font-normal">{easyCount}</span>
          </button>

          <button
            onClick={() => setActiveFilter('Medium')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'Medium'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Medium <span className="opacity-80 font-normal">{mediumCount}</span>
          </button>

          <button
            onClick={() => setActiveFilter('Hard')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'Hard'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Hard <span className="opacity-80 font-normal">{hardCount}</span>
          </button>

          <button
            onClick={() => setActiveFilter('Bookmarked')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'Bookmarked'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Bookmarked <span className="opacity-80 font-normal">{bookmarkedCount}</span>
          </button>
        </div>

      </div>

      {/* Quick Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search SQL query by problem name, keyword, or query number (e.g. JOIN, salary, CTE, 42)..."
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

      {/* Main Table matching Screenshot */}
      <div className="rounded-2xl border border-border bg-surface/50 overflow-hidden shadow-sm">
        
        {/* Table Header Row matching screenshot */}
        <div className="grid grid-cols-12 gap-3 px-5 py-3.5 bg-surface border-b border-border text-[11px] font-bold text-muted uppercase tracking-wider items-center select-none">
          <div className="col-span-2 sm:col-span-1">STATUS</div>
          <div className="col-span-7 sm:col-span-8">PROBLEM</div>
          <div className="col-span-1 text-center">REVISION</div>
          <div className="col-span-2 text-right sm:text-center">LEVEL</div>
        </div>

        {/* Rows List */}
        <div className="divide-y divide-border/60">
          {filteredQueries.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted">
              No SQL queries found matching your filter criteria.
            </div>
          ) : (
            filteredQueries.map((item) => {
              const isSolved = solvedIds.has(item.id);
              const isBookmarked = bookmarkedIds.has(item.id);
              const isExpanded = expandedId === item.id;

              return (
                <div key={item.id} className="transition-colors hover:bg-surface/80">
                  {/* Row Summary */}
                  <div 
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="grid grid-cols-12 gap-3 px-5 py-4 items-center cursor-pointer select-none"
                  >
                    
                    {/* Column 1: Checkbox (Status) */}
                    <div 
                      className="col-span-2 sm:col-span-1 flex items-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSolved(item.id);
                      }}
                    >
                      <button
                        type="button"
                        aria-label={`Mark problem ${item.id} as solved`}
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                          isSolved
                            ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                            : 'border-muted/50 hover:border-muted bg-background/50'
                        }`}
                      >
                        {isSolved && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </button>
                    </div>

                    {/* Column 2: Problem Index + Title */}
                    <div className="col-span-7 sm:col-span-8 flex items-center gap-2 pr-2">
                      <span className="text-xs font-bold text-muted shrink-0 w-6">
                        {item.id}.
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold transition-colors ${
                        isSolved ? 'text-muted line-through opacity-80' : 'text-foreground'
                      }`}>
                        {item.title}
                      </span>
                    </div>

                    {/* Column 3: Revision Star */}
                    <div 
                      className="col-span-1 flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(item.id);
                      }}
                    >
                      <button 
                        type="button" 
                        aria-label="Bookmark for revision"
                        className="p-1 rounded-lg hover:bg-surface-hover text-muted transition-colors cursor-pointer"
                      >
                        <Star 
                          className={`w-4 h-4 transition-colors ${
                            isBookmarked 
                              ? 'fill-amber-400 text-amber-400' 
                              : 'text-muted/60 hover:text-foreground'
                          }`} 
                        />
                      </button>
                    </div>

                    {/* Column 4: Level Pill Badge + Chevron */}
                    <div className="col-span-2 flex items-center justify-end sm:justify-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        item.difficulty === 'Easy'
                          ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                          : item.difficulty === 'Medium'
                          ? 'bg-amber-950/40 text-amber-400 border-amber-800/50'
                          : 'bg-rose-950/40 text-rose-400 border-rose-800/50'
                      }`}>
                        {item.difficulty}
                      </span>

                      <ChevronDown className={`w-4 h-4 text-muted/80 transition-transform duration-200 hidden sm:block ${
                        isExpanded ? 'rotate-180' : ''
                      }`} />
                    </div>

                  </div>

                  {/* Expanded Accordion: SQL Code Snippet & Approach */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 bg-surface-hover/30 border-t border-border/40 space-y-3">
                      
                      {/* Query code block header with Copy button */}
                      <div className="flex items-center justify-between text-xs text-muted pt-2">
                        <span className="font-mono font-semibold text-foreground/80">Production-Ready Query</span>
                        <button
                          onClick={(e) => handleCopy(item.id, item.query, e)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-surface border border-border hover:bg-surface-hover text-foreground transition-colors cursor-pointer"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                              <span className="text-emerald-500">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-muted" />
                              <span>Copy SQL</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Code Block */}
                      <div className="p-4 rounded-xl bg-background border border-border font-mono text-xs overflow-x-auto">
                        <pre className="text-foreground/90 whitespace-pre">
                          <code>{item.query}</code>
                        </pre>
                      </div>

                      {/* Explanation */}
                      <div className="text-xs text-muted flex items-start gap-1.5">
                        <strong className="text-foreground font-semibold shrink-0">Interview Note:</strong>
                        <span>{item.explanation}</span>
                      </div>

                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
};

import { TOP_32_SYSTEM_DESIGN, SystemDesignItem } from '../data/systemDesignData';
import { FileText, Youtube, ExternalLink } from 'lucide-react';

export const SystemDesignView: React.FC = () => {
  const [showFullDesc, setShowFullDesc] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<'All' | 'HLD' | 'LLD'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Solved IDs stored in localStorage
  const [solvedIds, setSolvedIds] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem('algox_sysdesign_solved');
      if (stored) return new Set(JSON.parse(stored));
    } catch {
      // ignore
    }
    return new Set<number>();
  });

  const toggleSolved = (id: number) => {
    setSolvedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem('algox_sysdesign_solved', JSON.stringify(Array.from(next)));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const totalQuestions = TOP_32_SYSTEM_DESIGN.length;
  const solvedCount = solvedIds.size;
  const progressPercent = Math.round((solvedCount / totalQuestions) * 100);

  const hldCount = TOP_32_SYSTEM_DESIGN.filter(q => q.type === 'HLD').length;
  const lldCount = TOP_32_SYSTEM_DESIGN.filter(q => q.type === 'LLD').length;

  const filteredQuestions = useMemo(() => {
    return TOP_32_SYSTEM_DESIGN.filter((item) => {
      // Filter tab
      if (activeFilter === 'HLD' && item.type !== 'HLD') return false;
      if (activeFilter === 'LLD' && item.type !== 'LLD') return false;

      // Search query
      if (searchQuery.trim()) {
        const queryLower = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(queryLower);
        const matchesCompany = item.companies.some(c => c.toLowerCase().includes(queryLower));
        const matchesId = item.id.toString() === searchQuery.trim();
        const matchesOverview = item.overview.toLowerCase().includes(queryLower);
        return matchesTitle || matchesCompany || matchesId || matchesOverview;
      }

      return true;
    });
  }, [activeFilter, searchQuery]);

  // SVG circular progress calculation
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      
      {/* Title & Description matching screenshot */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
          Top 32 System Design Interview Questions
        </h1>

        {showFullDesc ? (
          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-4xl">
            Comprehensive collection of the most frequently asked System Design interview questions including HLD and LLD. Covers designing major systems like Rate Limiter, TinyURL, Twitter, YouTube, and more with article and video references.
          </p>
        ) : (
          <p className="text-sm text-muted line-clamp-1 max-w-4xl">
            Comprehensive collection of the most frequently asked System Design interview questions including HLD and LLD. Covers designing major systems like Rate Limiter, TinyURL, Twitter, YouTube, and more with article and video...
          </p>
        )}

        <button
          onClick={() => setShowFullDesc(!showFullDesc)}
          className="text-xs sm:text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors cursor-pointer inline-block"
        >
          {showFullDesc ? 'Read Less' : 'Read More'}
        </button>
      </div>

      {/* Progress Card & Filter Tabs matching screenshot */}
      <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-border flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
        
        {/* Left: Overall Progress Circular Meter */}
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
              {solvedCount}/{totalQuestions}
            </div>
          </div>
        </div>

        {/* Right: Pill Filter Buttons matching screenshot */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-background/80 border border-border/80">
          <button
            onClick={() => setActiveFilter('All')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'All'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            All <span className="opacity-80 font-normal">{totalQuestions}</span>
          </button>

          <button
            onClick={() => setActiveFilter('HLD')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'HLD'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            HLD <span className="opacity-80 font-normal">{hldCount}</span>
          </button>

          <button
            onClick={() => setActiveFilter('LLD')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'LLD'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            LLD <span className="opacity-80 font-normal">{lldCount}</span>
          </button>
        </div>

      </div>

      {/* Quick Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by system design problem, company (e.g. Uber, Stripe, Netflix), or keyword..."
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

      {/* Main Table matching Screenshot image_f3e03d32.png */}
      <div className="rounded-2xl border border-border bg-surface/50 overflow-hidden shadow-sm">
        
        {/* Table Header Row */}
        <div className="grid grid-cols-12 gap-3 px-5 py-3.5 bg-surface border-b border-border text-[11px] font-bold text-muted uppercase tracking-wider items-center select-none">
          <div className="col-span-1">STATUS</div>
          <div className="col-span-4 sm:col-span-4">PROBLEM</div>
          <div className="col-span-4 sm:col-span-4">COMPANIES</div>
          <div className="col-span-1 text-center">ARTICLE</div>
          <div className="col-span-1 text-center">VIDEO</div>
          <div className="col-span-1 text-right sm:text-center">LEVEL</div>
        </div>

        {/* Rows List */}
        <div className="divide-y divide-border/60">
          {filteredQuestions.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted">
              No system design questions found matching your filter criteria.
            </div>
          ) : (
            filteredQuestions.map((item) => {
              const isSolved = solvedIds.has(item.id);
              const isExpanded = expandedId === item.id;

              return (
                <div key={item.id} className="transition-colors hover:bg-surface/80">
                  {/* Row Summary */}
                  <div 
                    onClick={() => setExpandedId(isExpanded ? null : item.id)}
                    className="grid grid-cols-12 gap-3 px-5 py-4 items-center cursor-pointer select-none"
                  >
                    
                    {/* Column 1: Checkbox (Status) */}
                    <div 
                      className="col-span-1 flex items-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSolved(item.id);
                      }}
                    >
                      <button
                        type="button"
                        aria-label={`Mark question ${item.id} as solved`}
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                          isSolved
                            ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                            : 'border-muted/50 hover:border-muted bg-background/50'
                        }`}
                      >
                        {isSolved && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </button>
                    </div>

                    {/* Column 2: Problem Index + Title */}
                    <div className="col-span-4 sm:col-span-4 flex items-center gap-2 pr-2">
                      <span className="text-xs font-bold text-muted shrink-0 w-6">
                        {item.id}.
                      </span>
                      <span className={`text-xs sm:text-sm font-semibold transition-colors ${
                        isSolved ? 'text-muted line-through opacity-80' : 'text-foreground'
                      }`}>
                        {item.title}
                      </span>
                    </div>

                    {/* Column 3: Companies Tags */}
                    <div className="col-span-4 sm:col-span-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                      {item.companies.map((company, idx) => (
                        <span 
                          key={idx} 
                          className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-surface border border-border/80 text-muted shrink-0 whitespace-nowrap"
                        >
                          {company}
                        </span>
                      ))}
                    </div>

                    {/* Column 4: Article Link Button */}
                    <div 
                      className="col-span-1 flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(item.articleUrl, '_blank', 'noopener,noreferrer');
                      }}
                    >
                      <button 
                        type="button"
                        aria-label="Read system design article"
                        className="group/btn w-8 h-8 rounded-lg border border-border/80 hover:border-border hover:bg-surface flex items-center justify-center text-muted transition-all cursor-pointer"
                        title="Read System Design Article"
                      >
                        <FileText className="w-4 h-4 text-muted group-hover/btn:text-foreground transition-colors" />
                      </button>
                    </div>

                    {/* Column 5: Video Link Button */}
                    <div 
                      className="col-span-1 flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(item.youtubeUrl, '_blank', 'noopener,noreferrer');
                      }}
                    >
                      <button 
                        type="button"
                        aria-label="Watch video walkthrough on YouTube"
                        className="group/btn w-8 h-8 rounded-lg border border-border/80 hover:border-red-500/40 hover:bg-red-500/10 flex items-center justify-center transition-all cursor-pointer"
                        title="Watch YouTube Walkthrough"
                      >
                        <svg className="w-4 h-4 fill-red-500 shrink-0 group-hover/btn:scale-110 transition-transform" viewBox="0 0 24 24">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                      </button>
                    </div>

                    {/* Column 6: Level Pill Badge */}
                    <div className="col-span-1 flex items-center justify-end sm:justify-center gap-1.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        item.type === 'HLD'
                          ? 'bg-blue-950/40 text-blue-400 border-blue-800/50'
                          : 'bg-purple-950/40 text-purple-400 border-purple-800/50'
                      }`}>
                        {item.type}
                      </span>

                      <ChevronDown className={`w-3.5 h-3.5 text-muted/70 transition-transform duration-200 hidden sm:block ${
                        isExpanded ? 'rotate-180' : ''
                      }`} />
                    </div>

                  </div>

                  {/* Expanded Accordion: Architecture Overview & Components */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-3 bg-surface-hover/30 border-t border-border/40 space-y-4">
                      
                      {/* Overview */}
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-muted mb-1">
                          System Overview & Architecture
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                          {item.overview}
                        </p>
                      </div>

                      {/* Key Components */}
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
                          Core Architectural Building Blocks
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {item.keyComponents.map((component, idx) => (
                            <span 
                              key={idx} 
                              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-background border border-border text-foreground/80 flex items-center gap-1.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                              {component}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="pt-2 flex flex-wrap items-center gap-3 border-t border-border/40">
                        <a
                          href={item.articleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-surface border border-border hover:bg-surface-hover text-foreground transition-colors"
                        >
                          <FileText className="w-3.5 h-3.5 text-muted" />
                          <span>Read Full Article</span>
                          <ExternalLink className="w-3 h-3 text-muted/60" />
                        </a>

                        <a
                          href={item.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-red-600/10 border border-red-500/30 hover:bg-red-600/20 text-red-400 transition-colors"
                        >
                          <svg className="w-3.5 h-3.5 fill-red-400" viewBox="0 0 24 24">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                          </svg>
                          <span>Watch YouTube Tutorial</span>
                          <ExternalLink className="w-3 h-3 text-red-400/60" />
                        </a>

                        <button
                          onClick={() => toggleSolved(item.id)}
                          className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                            isSolved
                              ? 'bg-blue-600 text-white'
                              : 'bg-surface border border-border text-muted hover:text-foreground'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>{isSolved ? 'Completed' : 'Mark Complete'}</span>
                        </button>
                      </div>

                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
};

