import React, { useState } from 'react';
import { ROADMAP_CATEGORIES } from '../data/roadmapData';
import { ProblemCard } from './ProblemCard';
import { useRoadmap } from '../context/RoadmapContext';
import { 
  Search, 
  Filter, 
  Layers, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Sparkles,
  BookOpen,
  Building2,
  FolderGit2,
  BarChart3,
  Flame,
  Award
} from 'lucide-react';

export const RoadmapView: React.FC = () => {
  const {
    problemStates,
    activeSheet,
    setActiveSheet,
    searchQuery,
    setSearchQuery,
    filterDifficulty,
    setFilterDifficulty,
    filterStatus,
    setFilterStatus,
    filterCompany,
    setFilterCompany,
    stats
  } = useRoadmap();

  // Accordion state: by default, first 3 categories are open
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    'cat-basics': true,
    'cat-arrays': true,
    'cat-binary-search': true,
    'cat-linked-lists': false,
    'cat-trees': false,
    'cat-graphs': false,
    'cat-dp': false,
  });

  const toggleCategory = (catId: string) => {
    setOpenCategories(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const expandAll = () => {
    const allOpen: Record<string, boolean> = {};
    ROADMAP_CATEGORIES.forEach(c => (allOpen[c.id] = true));
    setOpenCategories(allOpen);
  };

  const collapseAll = () => {
    setOpenCategories({});
  };

  // Extract unique companies across all problems
  const allCompanies = Array.from(
    new Set(
      ROADMAP_CATEGORIES.flatMap(cat =>
        cat.subCategories.flatMap(sub =>
          sub.problems.flatMap(p => p.companies)
        )
      )
    )
  ).sort();

  return (
    <div className="space-y-6 pb-16">
      
      {/* Hero Banner with White Theme Aesthetics */}
      <div className="relative rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-slate-50 border border-amber-200/60 p-6 md:p-8 shadow-xs overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold mb-3 border border-amber-300">
            <Flame className="w-3.5 h-3.5 fill-amber-600 text-amber-600" />
            <span>TUF-Inspired Master DSA Curriculum</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive DSA Practice Roadmap
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            From basic math and complexity to dynamic programming and graphs. Master every standard pattern tested by FAANG and top product companies with <span className="font-semibold text-slate-900">algox AI</span> problem-solving assistance.
          </p>

          {/* Quick Curriculum Sheet Badges */}
          <div className="flex flex-wrap items-center gap-2 mt-5">
            <button
              onClick={() => setActiveSheet('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeSheet === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Full A2Z Roadmap
            </button>
            <button
              onClick={() => setActiveSheet('sde-75')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeSheet === 'sde-75'
                  ? 'bg-amber-600 text-white shadow-sm shadow-amber-500/20'
                  : 'bg-white text-slate-700 hover:bg-amber-50 border border-slate-200'
              }`}
            >
              Striver SDE 75
            </button>
            <button
              onClick={() => setActiveSheet('top-150')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeSheet === 'top-150'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-indigo-50 border border-slate-200'
              }`}
            >
              Top 150 Core
            </button>
            <button
              onClick={() => setActiveSheet('faang')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeSheet === 'faang'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
              }`}
            >
              FAANG High Frequency
            </button>
            <button
              onClick={() => setActiveSheet('patterns-40')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeSheet === 'patterns-40'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-purple-50 border border-slate-200'
              }`}
            >
              40 Master Patterns
            </button>
          </div>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search problems, patterns, companies (e.g. Two Sum, Kadane, Google)..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Difficulty Filter */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">Difficulty:</span>
            {(['all', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
              <button
                key={diff}
                onClick={() => setFilterDifficulty(diff)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  filterDifficulty === diff
                    ? diff === 'Easy'
                      ? 'bg-emerald-600 text-white'
                      : diff === 'Medium'
                      ? 'bg-amber-500 text-white'
                      : diff === 'Hard'
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {diff === 'all' ? 'All' : diff}
              </button>
            ))}
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">Status:</span>
            {(['all', 'unsolved', 'in_progress', 'solved'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold capitalize transition-all ${
                  filterStatus === st
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st === 'all' ? 'All' : st.replace('_', ' ')}
              </button>
            ))}
          </div>

        </div>

        {/* Company filter and expand/collapse toggles */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-2 overflow-x-auto py-1 max-w-full">
            <span className="text-slate-500 font-medium shrink-0 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" /> Company:
            </span>
            <button
              onClick={() => setFilterCompany('')}
              className={`px-2 py-0.5 rounded text-xs shrink-0 ${
                !filterCompany
                  ? 'bg-slate-800 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All
            </button>
            {['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Bloomberg'].map((comp) => (
              <button
                key={comp}
                onClick={() => setFilterCompany(filterCompany === comp ? '' : comp)}
                className={`px-2 py-0.5 rounded text-xs shrink-0 ${
                  filterCompany === comp
                    ? 'bg-amber-600 text-white font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {comp}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={expandAll}
              className="text-slate-500 hover:text-slate-800 font-medium text-xs underline decoration-slate-300"
            >
              Expand All
            </button>
            <span className="text-slate-300">•</span>
            <button
              onClick={collapseAll}
              className="text-slate-500 hover:text-slate-800 font-medium text-xs underline decoration-slate-300"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {/* Roadmap Categories Accordions */}
      <div className="space-y-4">
        {ROADMAP_CATEGORIES.map((category) => {
          // Filter problems in this category
          const filteredSubCats = category.subCategories
            .map((sub) => {
              const matchedProblems = sub.problems.filter((p) => {
                // Sheet filter
                if (activeSheet !== 'all' && !p.sheet.includes(activeSheet)) {
                  return false;
                }
                // Search filter
                if (searchQuery) {
                  const q = searchQuery.toLowerCase();
                  const matchTitle = p.title.toLowerCase().includes(q);
                  const matchCategory = p.category.toLowerCase().includes(q);
                  const matchSub = p.subCategory.toLowerCase().includes(q);
                  const matchTags = p.tags.some((t) => t.toLowerCase().includes(q));
                  const matchCompanies = p.companies.some((c) => c.toLowerCase().includes(q));
                  if (!matchTitle && !matchCategory && !matchSub && !matchTags && !matchCompanies) {
                    return false;
                  }
                }
                // Difficulty filter
                if (filterDifficulty !== 'all' && p.difficulty !== filterDifficulty) {
                  return false;
                }
                // Status filter
                const currentStatus = problemStates[p.id]?.status || 'unsolved';
                if (filterStatus !== 'all' && currentStatus !== filterStatus) {
                  return false;
                }
                // Company filter
                if (filterCompany && !p.companies.includes(filterCompany)) {
                  return false;
                }
                return true;
              });

              return {
                ...sub,
                problems: matchedProblems
              };
            })
            .filter((sub) => sub.problems.length > 0);

          const totalProblemsInCat = category.subCategories.reduce(
            (acc, sub) => acc + sub.problems.length,
            0
          );
          const solvedInCat = category.subCategories.reduce((acc, sub) => {
            return (
              acc +
              sub.problems.filter((p) => problemStates[p.id]?.status === 'solved').length
            );
          }, 0);

          const isOpen = openCategories[category.id] ?? false;
          const visibleCount = filteredSubCats.reduce((acc, sub) => acc + sub.problems.length, 0);

          // If filtering active and no problems match, hide category
          if (
            (searchQuery ||
              filterDifficulty !== 'all' ||
              filterStatus !== 'all' ||
              filterCompany ||
              activeSheet !== 'all') &&
            visibleCount === 0
          ) {
            return null;
          }

          return (
            <div
              key={category.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition-all"
            >
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full px-5 py-4 flex items-center justify-between text-left bg-slate-50/50 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-700 font-bold flex items-center justify-center border border-amber-200/60 shrink-0">
                    {category.number}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      {category.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Category Progress Bar */}
                  <div className="hidden sm:flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-600">
                      {solvedInCat} / {totalProblemsInCat}
                    </span>
                    <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{
                          width: `${
                            totalProblemsInCat > 0
                              ? (solvedInCat / totalProblemsInCat) * 100
                              : 0
                          }%`
                        }}
                      />
                    </div>
                  </div>

                  <div className="p-1 rounded-md text-slate-400 group-hover:text-slate-600">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </div>
              </button>

              {/* Subcategories and Problems */}
              {isOpen && (
                <div className="p-4 sm:p-5 border-t border-slate-100 space-y-5 bg-white">
                  {filteredSubCats.map((sub) => (
                    <div key={sub.id} className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                          <FolderGit2 className="w-3.5 h-3.5 text-amber-500" />
                          <span>{sub.title}</span>
                        </h4>
                        <span className="text-[11px] font-medium text-slate-400">
                          {sub.problems.length} problems
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2">
                        {sub.problems.map((prob, idx) => (
                          <ProblemCard
                            key={prob.id}
                            problem={prob}
                            indexNumber={idx + 1}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
