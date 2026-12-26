import React, { useState, useMemo } from 'react';
import { 
  Check, 
  Star, 
  Search, 
  ChevronDown, 
  ExternalLink,
  Filter,
  Layers
} from 'lucide-react';
import { PACKAGE_WISE_PROBLEMS, PackageProblemItem } from '../data/packageWiseData';

interface PackageWiseDsaViewProps {
  onOpenProblem?: (problem: any) => void;
}

export const PackageWiseDsaView: React.FC<PackageWiseDsaViewProps> = ({ onOpenProblem }) => {
  const [showFullDesc, setShowFullDesc] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [packageFilter, setPackageFilter] = useState<string>('All');
  const [bookmarkedOnly, setBookmarkedOnly] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'all' | 'filtered'>('all');

  const [difficultyDropdownOpen, setDifficultyDropdownOpen] = useState<boolean>(false);
  const [packageDropdownOpen, setPackageDropdownOpen] = useState<boolean>(false);

  // Solved problem IDs stored in localStorage
  const [solvedIds, setSolvedIds] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem('algox_package_solved');
      if (stored) return new Set(JSON.parse(stored));
    } catch {
      // ignore
    }
    return new Set<number>();
  });

  // Bookmarked (Saved) IDs stored in localStorage
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem('algox_package_bookmarked');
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
        localStorage.setItem('algox_package_solved', JSON.stringify(Array.from(next)));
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
        localStorage.setItem('algox_package_bookmarked', JSON.stringify(Array.from(next)));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const totalProblems = PACKAGE_WISE_PROBLEMS.length;
  const solvedCount = solvedIds.size;
  const progressPercent = Math.round((solvedCount / totalProblems) * 100);

  const packageOptions = ['All', '3 – 5 LPA', '5 – 10 LPA', '10 – 20 LPA', '20 – 40 LPA', '40 – 60 LPA', '60+ LPA'];
  const difficultyOptions: ('All' | 'Easy' | 'Medium' | 'Hard')[] = ['All', 'Easy', 'Medium', 'Hard'];

  const filteredProblems = useMemo(() => {
    return PACKAGE_WISE_PROBLEMS.filter((item) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesTopic = item.topic.toLowerCase().includes(q);
        const matchesPackage = item.package.toLowerCase().includes(q);
        const matchesId = item.id.toString() === searchQuery.trim();
        if (!matchesTitle && !matchesTopic && !matchesPackage && !matchesId) return false;
      }

      // Difficulty
      if (difficultyFilter !== 'All' && item.difficulty !== difficultyFilter) return false;

      // Package
      if (packageFilter !== 'All' && item.package !== packageFilter) return false;

      // Bookmarked
      if (bookmarkedOnly && !bookmarkedIds.has(item.id)) return false;

      return true;
    });
  }, [searchQuery, difficultyFilter, packageFilter, bookmarkedOnly, bookmarkedIds]);

  // SVG Circular progress
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  const handleResetFilters = () => {
    setDifficultyFilter('All');
    setPackageFilter('All');
    setBookmarkedOnly(false);
    setSearchQuery('');
    setActiveTab('all');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      
      {/* Header & Description matching screenshot */}
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
          Package Wise DSA Sheet
        </h1>

        {showFullDesc ? (
          <p className="text-sm sm:text-base text-muted leading-relaxed max-w-4xl">
            Master data structures and algorithms curated specifically by target compensation packages. Practice targeted problem sets ranging from 3 LPA mass recruiter essentials to 60+ LPA FAANG and top-tier quant interview patterns.
          </p>
        ) : (
          <p className="text-sm text-muted line-clamp-1 max-w-4xl">
            Master data structures and algorithms curated specifically by target compensation packages. Practice targeted problem sets ranging from 3 LPA mass recruiter essentials to 60+ LPA FAANG and top-tier quant interview patterns.
          </p>
        )}

        <button
          onClick={() => setShowFullDesc(!showFullDesc)}
          className="text-xs sm:text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors cursor-pointer inline-block"
        >
          {showFullDesc ? 'Read Less' : 'Read More'}
        </button>

        {/* Subtitle count banner matching screenshot */}
        <div className="text-xs font-semibold text-muted pt-1 flex items-center gap-2">
          <span className="font-bold text-foreground">200 Problems</span>
          <span>•</span>
          <span>6 Package Tiers (3 LPA – 60+ LPA)</span>
        </div>
      </div>

      {/* Progress & Filters Bar matching Screenshot */}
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
              {solvedCount}/{totalProblems}
            </div>
          </div>
        </div>

        {/* Right: Pill Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-full bg-background/80 border border-border/80">
          
          {/* All Button */}
          <button
            onClick={handleResetFilters}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              difficultyFilter === 'All' && packageFilter === 'All' && !bookmarkedOnly
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            All
          </button>

          {/* Difficulty Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setDifficultyDropdownOpen(!difficultyDropdownOpen);
                setPackageDropdownOpen(false);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                difficultyFilter !== 'All'
                  ? 'bg-surface text-foreground border border-border font-bold'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <span>{difficultyFilter === 'All' ? 'Difficulty' : difficultyFilter}</span>
              <ChevronDown className="w-3.5 h-3.5 text-muted" />
            </button>

            {difficultyDropdownOpen && (
              <div className="absolute right-0 mt-2 w-36 py-1.5 rounded-xl bg-surface border border-border shadow-xl z-20">
                {difficultyOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setDifficultyFilter(opt);
                      setDifficultyDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-1.5 text-xs font-medium hover:bg-surface-hover ${
                      difficultyFilter === opt ? 'text-blue-500 font-bold' : 'text-foreground'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Package Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setPackageDropdownOpen(!packageDropdownOpen);
                setDifficultyDropdownOpen(false);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                packageFilter !== 'All'
                  ? 'bg-surface text-foreground border border-border font-bold'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              <span>{packageFilter === 'All' ? 'Package' : packageFilter}</span>
              <ChevronDown className="w-3.5 h-3.5 text-muted" />
            </button>

            {packageDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 py-1.5 rounded-xl bg-surface border border-border shadow-xl z-20 max-h-56 overflow-y-auto">
                {packageOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => {
                      setPackageFilter(opt);
                      setPackageDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-1.5 text-xs font-medium hover:bg-surface-hover ${
                      packageFilter === opt ? 'text-blue-500 font-bold' : 'text-foreground'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Bookmarked Filter */}
          <button
            onClick={() => setBookmarkedOnly(!bookmarkedOnly)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              bookmarkedOnly
                ? 'bg-surface text-foreground border border-border font-bold shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${bookmarkedOnly ? 'fill-amber-400 text-amber-400' : 'text-muted'}`} />
            <span>Bookmarked {bookmarkedIds.size > 0 && `(${bookmarkedIds.size})`}</span>
          </button>

        </div>

      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by problem name, topic (e.g. Arrays, Trees, Dynamic Programming), or package..."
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

      {/* Table matching Screenshot */}
      <div className="rounded-2xl border border-border bg-surface/50 overflow-hidden shadow-sm">
        
        {/* Table Header Row */}
        <div className="grid grid-cols-12 gap-3 px-5 py-3.5 bg-surface border-b border-border text-[11px] font-bold text-muted uppercase tracking-wider items-center select-none">
          <div className="col-span-1">STATUS</div>
          <div className="col-span-4 sm:col-span-4">PROBLEM</div>
          <div className="col-span-2 hidden md:block">TOPIC</div>
          <div className="col-span-2 text-center">PRACTICE</div>
          <div className="col-span-2 hidden sm:block text-center">PACKAGE</div>
          <div className="col-span-2 sm:col-span-2 text-center">DIFFICULTY</div>
          <div className="col-span-1 text-center">SAVE</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-border/60">
          {filteredProblems.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted">
              No problems found matching your selected filters.
            </div>
          ) : (
            filteredProblems.map((problem) => {
              const isSolved = solvedIds.has(problem.id);
              const isBookmarked = bookmarkedIds.has(problem.id);

              return (
                <div 
                  key={problem.id}
                  className="grid grid-cols-12 gap-3 px-5 py-4 items-center transition-colors hover:bg-surface/80 text-xs sm:text-sm select-none"
                >
                  
                  {/* STATUS CHECKBOX */}
                  <div className="col-span-1 flex items-center">
                    <button
                      type="button"
                      onClick={() => toggleSolved(problem.id)}
                      aria-label={`Mark problem ${problem.id} solved`}
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                        isSolved
                          ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                          : 'border-muted/50 hover:border-muted bg-background/50'
                      }`}
                    >
                      {isSolved && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                  </div>

                  {/* PROBLEM TITLE */}
                  <div className="col-span-4 sm:col-span-4 flex items-center gap-2 pr-2">
                    <span className="text-xs font-bold text-muted shrink-0 w-6">
                      {problem.id}.
                    </span>
                    <a
                      href={problem.leetcodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`text-xs sm:text-sm font-semibold truncate hover:text-blue-400 transition-colors ${
                        isSolved ? 'text-muted line-through opacity-80' : 'text-foreground'
                      }`}
                    >
                      {problem.title}
                    </a>
                  </div>

                  {/* TOPIC BADGE */}
                  <div className="col-span-2 hidden md:flex items-center">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-background border border-border/80 text-muted">
                      {problem.topic}
                    </span>
                  </div>

                  {/* PRACTICE LINKS (LeetCode + GeeksforGeeks) */}
                  <div className="col-span-2 flex items-center justify-center gap-2">
                    {/* LeetCode Icon Button */}
                    <a
                      href={problem.leetcodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      title="Practice on LeetCode"
                      className="w-7 h-7 rounded-full bg-slate-900 border border-slate-700 hover:border-amber-400/80 flex items-center justify-center shadow-xs transition-transform hover:scale-110 cursor-pointer"
                    >
                      {/* Stylized LeetCode Icon */}
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-amber-400">
                        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.247 2.198 5.864 2.158 8.064-.09l7.008-7.155c.563-.574.55-1.5-.029-2.062a1.434 1.434 0 0 0-2.042.029l-7.008 7.155a2.825 2.825 0 0 1-3.957.044l-4.301-4.218a2.915 2.915 0 0 1-.72-1.026 2.768 2.768 0 0 1-.035-1.182 2.656 2.656 0 0 1 .599-1.042l3.85-4.122 5.4-5.787a1.434 1.434 0 0 0-.029-2.042A1.374 1.374 0 0 0 13.483 0z"/>
                      </svg>
                    </a>

                    {/* GeeksforGeeks Icon Button */}
                    <a
                      href={problem.gfgUrl}
                      target="_blank"
                      rel="noreferrer"
                      title="Practice on GeeksforGeeks"
                      className="w-7 h-7 rounded-full bg-emerald-950/80 border border-emerald-700/80 hover:border-emerald-400 flex items-center justify-center shadow-xs transition-transform hover:scale-110 cursor-pointer"
                    >
                      {/* Stylized GFG Icon */}
                      <span className="text-[11px] font-black text-emerald-400 tracking-tighter">
                        G
                      </span>
                    </a>
                  </div>

                  {/* PACKAGE BADGE */}
                  <div className="col-span-2 hidden sm:flex items-center justify-center">
                    <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-purple-950/40 text-purple-300 border border-purple-800/50">
                      {problem.package}
                    </span>
                  </div>

                  {/* DIFFICULTY BADGE */}
                  <div className="col-span-2 sm:col-span-2 flex items-center justify-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                      problem.difficulty === 'Easy'
                        ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                        : problem.difficulty === 'Medium'
                        ? 'bg-amber-950/40 text-amber-400 border-amber-800/50'
                        : 'bg-rose-950/40 text-rose-400 border-rose-800/50'
                    }`}>
                      {problem.difficulty}
                    </span>
                  </div>

                  {/* SAVE / STAR */}
                  <div className="col-span-1 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(problem.id)}
                      aria-label="Save problem"
                      className="p-1 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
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

                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
};
