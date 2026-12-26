import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ChevronLeft, 
  Check, 
  Star, 
  ExternalLink, 
  Layers, 
  Flame, 
  FileText
} from 'lucide-react';
import { COMPANY_LIST, CompanyDetails, CompanyProblem } from '../data/companyWiseDsaData';
import { CompanyLogo } from './CompanyLogos';
import { ProblemItem } from '../types/hynts';

interface CompanyWiseViewProps {
  onOpenProblem?: (problem: ProblemItem) => void;
  solvedIds?: Set<string>;
  onToggleSolved?: (id: string) => void;
}

export const CompanyWiseView: React.FC<CompanyWiseViewProps> = ({
  onOpenProblem,
}) => {
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [companySearchQuery, setCompanySearchQuery] = useState<string>('');
  const [problemSearchQuery, setProblemSearchQuery] = useState<string>('');
  const [showFullDesc, setShowFullDesc] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard' | 'Very Hot' | 'Hot' | 'Bookmarked'>('All');

  // Solved IDs stored in localStorage per company
  const [solvedMap, setSolvedMap] = useState<Record<string, string[]>>(() => {
    try {
      const stored = localStorage.getItem('algox_company_solved');
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    return {};
  });

  // Bookmarked IDs stored in localStorage
  const [bookmarkedMap, setBookmarkedMap] = useState<Record<string, string[]>>(() => {
    try {
      const stored = localStorage.getItem('algox_company_bookmarks');
      if (stored) return JSON.parse(stored);
    } catch {
      // ignore
    }
    return {};
  });

  const selectedCompany = useMemo(() => {
    if (!selectedCompanyId) return null;
    return COMPANY_LIST.find(c => c.id === selectedCompanyId) || null;
  }, [selectedCompanyId]);

  const toggleSolved = (compId: string, probId: string) => {
    setSolvedMap((prev) => {
      const currentList = prev[compId] || [];
      const nextList = currentList.includes(probId)
        ? currentList.filter(id => id !== probId)
        : [...currentList, probId];
      const updated = { ...prev, [compId]: nextList };
      try {
        localStorage.setItem('algox_company_solved', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const toggleBookmark = (compId: string, probId: string) => {
    setBookmarkedMap((prev) => {
      const currentList = prev[compId] || [];
      const nextList = currentList.includes(probId)
        ? currentList.filter(id => id !== probId)
        : [...currentList, probId];
      const updated = { ...prev, [compId]: nextList };
      try {
        localStorage.setItem('algox_company_bookmarks', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  // Filtered companies in grid view
  const filteredCompanies = useMemo(() => {
    if (!companySearchQuery.trim()) return COMPANY_LIST;
    const q = companySearchQuery.toLowerCase();
    return COMPANY_LIST.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.description.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  }, [companySearchQuery]);

  // Current company solved items
  const currentSolvedList = useMemo(() => {
    if (!selectedCompany) return [];
    return solvedMap[selectedCompany.id] || [];
  }, [selectedCompany, solvedMap]);

  const currentBookmarkedList = useMemo(() => {
    if (!selectedCompany) return [];
    return bookmarkedMap[selectedCompany.id] || [];
  }, [selectedCompany, bookmarkedMap]);

  const solvedCount = currentSolvedList.length;
  const totalProblems = selectedCompany?.totalProblems || 1;
  const progressPercent = Math.round((solvedCount / totalProblems) * 100);

  // SVG Circular progress
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  // Filter problems within selected company
  const filteredProblems = useMemo(() => {
    if (!selectedCompany) return [];
    return selectedCompany.problems.filter((item) => {
      // Filter pills
      if (activeFilter === 'Easy' && item.difficulty !== 'Easy') return false;
      if (activeFilter === 'Medium' && item.difficulty !== 'Medium') return false;
      if (activeFilter === 'Hard' && item.difficulty !== 'Hard') return false;
      if (activeFilter === 'Very Hot' && item.popularity !== 'Very Hot') return false;
      if (activeFilter === 'Hot' && item.popularity !== 'Hot') return false;
      if (activeFilter === 'Bookmarked' && !currentBookmarkedList.includes(item.id)) return false;

      // Problem search
      if (problemSearchQuery.trim()) {
        const q = problemSearchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesTag = item.tags.some(t => t.toLowerCase().includes(q));
        const matchesNum = item.number.toString() === problemSearchQuery.trim();
        return matchesTitle || matchesTag || matchesNum;
      }

      return true;
    });
  }, [selectedCompany, activeFilter, problemSearchQuery, currentBookmarkedList]);

  // Difficulty counts
  const easyCount = selectedCompany?.problems.filter(p => p.difficulty === 'Easy').length || 0;
  const mediumCount = selectedCompany?.problems.filter(p => p.difficulty === 'Medium').length || 0;
  const hardCount = selectedCompany?.problems.filter(p => p.difficulty === 'Hard').length || 0;

  // ==========================================
  // VIEW 1: Grid of Companies (image_d20c9502.png)
  // ==========================================
  if (!selectedCompany) {
    return (
      <div className="space-y-6 animate-fadeIn pb-16">
        {/* Header */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground font-sans">
            Company Wise DSA Sheet
          </h1>
          <p className="mt-1 text-sm sm:text-base text-muted">
            Practice real DSA interview questions asked by top tech companies worldwide
          </p>
        </div>

        {/* Search Bar matching screenshot */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={companySearchQuery}
            onChange={(e) => setCompanySearchQuery(e.target.value)}
            placeholder="Search companies (e.g., Amazon, Flipkart, Uber, TCS...)"
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-surface border border-border text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-blue-500/60 transition-colors shadow-xs"
          />
          {companySearchQuery && (
            <button
              onClick={() => setCompanySearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted hover:text-foreground"
            >
              Clear
            </button>
          )}
        </div>

        {/* Company Cards Grid matching screenshot image_d20c9502.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredCompanies.map((comp) => {
            const companySolved = (solvedMap[comp.id] || []).length;
            const companyPercent = Math.round((companySolved / comp.totalProblems) * 100);

            return (
              <div
                key={comp.id}
                onClick={() => {
                  setSelectedCompanyId(comp.id);
                  setActiveFilter('All');
                  setProblemSearchQuery('');
                }}
                className="group p-5 rounded-2xl bg-surface border border-border/80 hover:border-orange-500/50 hover:bg-surface-hover/70 transition-all cursor-pointer flex flex-col justify-between shadow-xs select-none"
              >
                <div>
                  {/* Top: Company Logo + Name */}
                  <div className="flex items-center gap-3 mb-3">
                    <CompanyLogo type={comp.logoType} size="md" />
                    <div>
                      <h3 className="font-bold text-base text-foreground group-hover:text-orange-400 transition-colors">
                        {comp.name}
                      </h3>
                      <span className="text-[11px] text-muted">
                        {comp.category}
                      </span>
                    </div>
                  </div>

                  {/* Description snippet */}
                  <p className="text-xs text-muted leading-relaxed line-clamp-3">
                    {comp.description}
                  </p>
                </div>

                {/* Bottom: Questions Count & Progress */}
                <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted">
                  <div className="flex items-center gap-1.5 font-semibold text-foreground/80">
                    <Layers className="w-3.5 h-3.5 text-muted" />
                    <span>{comp.totalProblems} Questions</span>
                  </div>

                  {companySolved > 0 ? (
                    <span className="text-[11px] font-bold text-emerald-400">
                      {companyPercent}% Done
                    </span>
                  ) : (
                    <span className="text-[11px] text-muted group-hover:text-orange-400 font-semibold transition-colors">
                      Start &rarr;
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW 2: Company Detail Problem Sheet View
  // ==========================================
  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      
      {/* Back Button & Navigation Breadcrumb */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setSelectedCompanyId(null)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-surface border border-border hover:bg-surface-hover text-muted hover:text-foreground transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>All Companies</span>
        </button>

        <span className="text-xs text-muted/60">/</span>
        <span className="text-xs font-bold text-foreground">
          {selectedCompany.name}
        </span>
      </div>

      {/* Title & Description with Logo matching user request */}
      <div className="space-y-3">
        <div className="flex items-center gap-3.5">
          <CompanyLogo type={selectedCompany.logoType} size="lg" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-sans">
              {selectedCompany.name} DSA Interview Questions
            </h1>
            <span className="text-xs font-semibold text-muted">
              {selectedCompany.totalProblems} Problems Curated from Recent Technical Loops
            </span>
          </div>
        </div>

        {showFullDesc ? (
          <p className="text-sm text-muted leading-relaxed max-w-4xl pt-1">
            {selectedCompany.description}
          </p>
        ) : (
          <p className="text-sm text-muted line-clamp-1 max-w-4xl pt-1">
            {selectedCompany.description}
          </p>
        )}

        <button
          onClick={() => setShowFullDesc(!showFullDesc)}
          className="text-xs font-semibold text-blue-500 hover:text-blue-400 transition-colors cursor-pointer inline-block"
        >
          {showFullDesc ? 'Read Less' : 'Read More'}
        </button>

        <div className="text-xs font-semibold text-muted pt-1">
          <span>{selectedCompany.totalProblems} Problems</span>
        </div>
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
              {solvedCount}/{selectedCompany.totalProblems}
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
            All <span className="opacity-80 font-normal">{selectedCompany.totalProblems}</span>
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
            onClick={() => setActiveFilter('Very Hot')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
              activeFilter === 'Very Hot'
                ? 'bg-surface text-rose-400 border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            <Flame className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span>Very Hot</span>
          </button>

          <button
            onClick={() => setActiveFilter('Bookmarked')}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeFilter === 'Bookmarked'
                ? 'bg-surface text-foreground border border-border shadow-xs'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Saved <span className="opacity-80 font-normal">{currentBookmarkedList.length}</span>
          </button>
        </div>

      </div>

      {/* Quick Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={problemSearchQuery}
          onChange={(e) => setProblemSearchQuery(e.target.value)}
          placeholder={`Search ${selectedCompany.name} questions by problem title or tags (e.g. Array, Dynamic Programming, Two Sum)...`}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-border text-xs sm:text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-blue-500/60 transition-colors"
        />
        {problemSearchQuery && (
          <button
            onClick={() => setProblemSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted hover:text-foreground font-semibold"
          >
            Clear
          </button>
        )}
      </div>

      {/* Main Table matching Screenshot */}
      <div className="rounded-2xl border border-border bg-surface/50 overflow-hidden shadow-sm">
        
        {/* Table Header Row matching user prompt: STATUS | PROBLEM | TAGS | LINK | DIFFICULTY | POPULARITY | SAVE */}
        <div className="grid grid-cols-12 gap-3 px-5 py-3.5 bg-surface border-b border-border text-[11px] font-bold text-muted uppercase tracking-wider items-center select-none">
          <div className="col-span-1">STATUS</div>
          <div className="col-span-4 sm:col-span-4">PROBLEM</div>
          <div className="col-span-3 sm:col-span-3">TAGS</div>
          <div className="col-span-1 text-center">LINK</div>
          <div className="col-span-1 text-center">DIFFICULTY</div>
          <div className="col-span-1 text-center">POPULARITY</div>
          <div className="col-span-1 text-right sm:text-center">SAVE</div>
        </div>

        {/* Rows List */}
        <div className="divide-y divide-border/60">
          {filteredProblems.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted">
              No questions found matching your filter criteria.
            </div>
          ) : (
            filteredProblems.map((item) => {
              const isSolved = currentSolvedList.includes(item.id);
              const isBookmarked = currentBookmarkedList.includes(item.id);

              return (
                <div 
                  key={item.id} 
                  className="grid grid-cols-12 gap-3 px-5 py-3.5 items-center hover:bg-surface/80 transition-colors"
                >
                  
                  {/* Column 1: STATUS (Checkbox) */}
                  <div className="col-span-1 flex items-center">
                    <button
                      type="button"
                      onClick={() => toggleSolved(selectedCompany.id, item.id)}
                      aria-label={`Mark question ${item.number} as solved`}
                      className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                        isSolved
                          ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                          : 'border-muted/50 hover:border-muted bg-background/50'
                      }`}
                    >
                      {isSolved && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                  </div>

                  {/* Column 2: PROBLEM (Number + Title) */}
                  <div className="col-span-4 sm:col-span-4 flex items-center gap-2 pr-2">
                    <span className="text-xs font-bold text-muted shrink-0 w-6">
                      {item.number}.
                    </span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-xs sm:text-sm font-semibold truncate hover:text-orange-400 transition-colors ${
                        isSolved ? 'text-muted line-through opacity-80' : 'text-foreground'
                      }`}
                    >
                      {item.title}
                    </a>
                  </div>

                  {/* Column 3: TAGS */}
                  <div className="col-span-3 sm:col-span-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-surface border border-border/80 text-muted shrink-0 whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Column 4: LINK */}
                  <div className="col-span-1 flex items-center justify-center">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-surface border border-border/80 hover:border-orange-500/50 hover:text-orange-400 text-muted transition-colors flex items-center gap-1 shrink-0"
                      title={`Open on ${item.platform}`}
                    >
                      <span>{item.platform === 'LeetCode' ? 'LeetCode' : 'GFG'}</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                    </a>
                  </div>

                  {/* Column 5: DIFFICULTY */}
                  <div className="col-span-1 flex items-center justify-center">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                      item.difficulty === 'Easy'
                        ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/50'
                        : item.difficulty === 'Medium'
                        ? 'bg-amber-950/40 text-amber-400 border-amber-800/50'
                        : 'bg-rose-950/40 text-rose-400 border-rose-800/50'
                    }`}>
                      {item.difficulty}
                    </span>
                  </div>

                  {/* Column 6: POPULARITY */}
                  <div className="col-span-1 flex items-center justify-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 whitespace-nowrap ${
                      item.popularity === 'Very Hot'
                        ? 'bg-rose-950/40 text-rose-400 border-rose-800/50'
                        : item.popularity === 'Hot'
                        ? 'bg-orange-950/40 text-orange-400 border-orange-800/50'
                        : 'bg-slate-900/40 text-slate-400 border-slate-700/50'
                    }`}>
                      {item.popularity === 'Very Hot' && <Flame className="w-2.5 h-2.5 fill-rose-400" />}
                      <span>{item.popularity}</span>
                    </span>
                  </div>

                  {/* Column 7: SAVE */}
                  <div className="col-span-1 flex items-center justify-end sm:justify-center">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(selectedCompany.id, item.id)}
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
            })
          )}
        </div>

      </div>

    </div>
  );
};
