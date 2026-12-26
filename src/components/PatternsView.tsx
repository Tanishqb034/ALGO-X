import React, { useState, useMemo } from 'react';
import { 
  MASTER_40_PATTERNS, 
  SLIDING_WINDOW_15_PATTERNS, 
  ONE_LINE_MEMORY_TRICKS, 
  QUICK_RECOGNITION_MATRIX,
  MONOTONIC_STACK_RULES,
  BIT_MANIPULATION_CHEATSHEET,
  REVISION_LEVELS,
  MasterPatternItem
} from '../data/masterPatternsData';
import { ROADMAP_CATEGORIES, ALL_PROBLEMS } from '../data/roadmapData';
import { useRoadmap } from '../context/RoadmapContext';
import { Problem, Difficulty } from '../types/dsa';
import { 
  Compass, 
  Search, 
  Copy, 
  Check, 
  Sparkles, 
  ExternalLink, 
  ChevronRight, 
  ChevronDown, 
  ChevronUp,
  GitFork, 
  Layers, 
  Binary, 
  CheckCircle2, 
  Circle,
  Flame, 
  BookOpen, 
  ArrowRight,
  Bookmark,
  Code2,
  FileSpreadsheet,
  CheckSquare,
  Square
} from 'lucide-react';

export const PatternsView: React.FC = () => {
  const { 
    problemStates, 
    setProblemStatus, 
    toggleBookmark, 
    stats, 
    setSelectedProblem 
  } = useRoadmap();
  
  // Sheet view mode
  const [activeTab, setActiveTab] = useState<'sheet' | 'patterns' | 'sliding-window' | 'recognition' | 'formulas' | 'revision'>('sheet');
  
  // Sheet filters
  const [sheetSearch, setSheetSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<'all' | 'Easy' | 'Medium' | 'Hard'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'solved' | 'unsolved' | 'bookmarked'>('all');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    'cat-basics': true,
    'cat-arrays': true,
    'cat-binary-search': false
  });

  // 40 Patterns filters
  const [patternSearch, setPatternSearch] = useState('');
  const [selectedPatternCat, setSelectedPatternCat] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<number | 'all'>('all');
  const [expandedPatternId, setExpandedPatternId] = useState<number | null>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const patternCategories = ['All', ...Array.from(new Set(MASTER_40_PATTERNS.map(p => p.category)))];

  const toggleCategory = (catId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [catId]: !prev[catId]
    }));
  };

  const expandAll = () => {
    const allExp: Record<string, boolean> = {};
    ROADMAP_CATEGORIES.forEach(c => {
      allExp[c.id] = true;
    });
    setExpandedCategories(allExp);
  };

  const collapseAll = () => {
    setExpandedCategories({});
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter 40 Patterns
  const filteredPatterns = useMemo(() => {
    return MASTER_40_PATTERNS.filter(p => {
      if (selectedPatternCat !== 'All' && p.category !== selectedPatternCat) return false;
      if (priorityFilter !== 'all' && p.priority !== priorityFilter) return false;
      if (patternSearch) {
        const q = patternSearch.toLowerCase();
        const matchName = p.pattern.toLowerCase().includes(q);
        const matchCat = p.category.toLowerCase().includes(q);
        const matchKw = p.keywords.some(k => k.toLowerCase().includes(q));
        const matchProb = p.problems.some(prob => prob.name.toLowerCase().includes(q) || String(prob.lcNumber).includes(q));
        if (!matchName && !matchCat && !matchKw && !matchProb) return false;
      }
      return true;
    });
  }, [selectedPatternCat, priorityFilter, patternSearch]);

  // Filter Sheet Categories & Problems
  const filteredSheetCategories = useMemo(() => {
    const q = sheetSearch.trim().toLowerCase();

    return ROADMAP_CATEGORIES.map(category => {
      const matchingSubCategories = category.subCategories.map(sub => {
        const matchingProblems = sub.problems.filter(prob => {
          if (diffFilter !== 'all' && prob.difficulty !== diffFilter) return false;

          const userState = problemStates[prob.id];
          const isSolved = userState?.status === 'solved';
          const isBookmarked = !!userState?.isBookmarked;

          if (statusFilter === 'solved' && !isSolved) return false;
          if (statusFilter === 'unsolved' && isSolved) return false;
          if (statusFilter === 'bookmarked' && !isBookmarked) return false;

          if (q) {
            const inTitle = prob.title.toLowerCase().includes(q);
            const inSummary = prob.summary.toLowerCase().includes(q);
            const inTags = prob.tags.some(t => t.toLowerCase().includes(q));
            const inCompanies = prob.companies.some(c => c.toLowerCase().includes(q));
            if (!inTitle && !inSummary && !inTags && !inCompanies) return false;
          }

          return true;
        });

        return {
          ...sub,
          problems: matchingProblems
        };
      }).filter(sub => sub.problems.length > 0);

      const totalProblems = category.subCategories.reduce((acc, sub) => acc + sub.problems.length, 0);
      const solvedProblems = category.subCategories.reduce((acc, sub) => {
        return acc + sub.problems.filter(p => problemStates[p.id]?.status === 'solved').length;
      }, 0);

      const filteredCount = matchingSubCategories.reduce((acc, sub) => acc + sub.problems.length, 0);

      return {
        ...category,
        subCategories: matchingSubCategories,
        totalProblems,
        solvedProblems,
        filteredCount
      };
    }).filter(category => category.filteredCount > 0);
  }, [sheetSearch, diffFilter, statusFilter, problemStates]);

  const totalSheetProblems = ALL_PROBLEMS.length;
  const totalSheetSolved = stats.solved;
  const sheetPercentage = totalSheetProblems > 0 ? Math.round((totalSheetSolved / totalSheetProblems) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-24 text-slate-900">
      
      {/* Pristine Permanent White Theme Hero Header */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
              <Compass className="w-3.5 h-3.5 text-amber-600" />
              <span>algox Sheet • Interview Preparation System</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              algox Sheet
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed">
              Curated coding interview sheet covering all 40 core algorithmic patterns, step-by-step topic mastery, 450+ problems with difficulty tracking, and high-yield interview cheat sheets.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-semibold text-slate-700">
                450+ Problems
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 font-semibold text-slate-700">
                40 Core Patterns
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-semibold">
                TakeUForward A2Z Aligned
              </span>
            </div>
          </div>

          {/* Overall Sheet Progress Bar Card */}
          <div className="w-full lg:w-96 rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                Sheet Completion
              </span>
              <span className="font-mono font-bold text-amber-600">
                {totalSheetSolved} / {totalSheetProblems} ({sheetPercentage}%)
              </span>
            </div>

            {/* Main Progress Bar */}
            <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-amber-500 to-orange-500 transition-all duration-500"
                style={{ width: `${sheetPercentage}%` }}
              />
            </div>

            {/* Difficulty breakdown counters */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 text-center text-xs">
              <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-emerald-700 block">Easy</span>
                <span className="font-mono font-bold text-slate-900 text-xs">
                  {stats.easySolved}/{stats.easyTotal}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-amber-700 block">Med</span>
                <span className="font-mono font-bold text-slate-900 text-xs">
                  {stats.mediumSolved}/{stats.mediumTotal}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <span className="text-[10px] uppercase font-bold text-rose-700 block">Hard</span>
                <span className="font-mono font-bold text-slate-900 text-xs">
                  {stats.hardSolved}/{stats.hardTotal}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-tab Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pt-6 border-t border-slate-100 mt-6 text-xs sm:text-sm">
          <button
            onClick={() => setActiveTab('sheet')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all shrink-0 ${
              activeTab === 'sheet'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Interactive Sheet</span>
          </button>

          <button
            onClick={() => setActiveTab('patterns')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all shrink-0 ${
              activeTab === 'patterns'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>40 Core Patterns</span>
          </button>

          <button
            onClick={() => setActiveTab('sliding-window')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all shrink-0 ${
              activeTab === 'sliding-window'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Sliding Window (15 Types)</span>
          </button>

          <button
            onClick={() => setActiveTab('recognition')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all shrink-0 ${
              activeTab === 'recognition'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <GitFork className="w-4 h-4" />
            <span>Memory Tricks & Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('formulas')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all shrink-0 ${
              activeTab === 'formulas'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <Binary className="w-4 h-4" />
            <span>Monotonic & Bit Cheatsheet</span>
          </button>

          <button
            onClick={() => setActiveTab('revision')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all shrink-0 ${
              activeTab === 'revision'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>3-Level Revision Order</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* VIEW 1: INTERACTIVE TOPIC-WISE SHEET (White Theme)                        */}
      {/* ========================================================================= */}
      {activeTab === 'sheet' && (
        <div className="space-y-6">
          
          {/* Controls & Filter Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={sheetSearch}
                  onChange={(e) => setSheetSearch(e.target.value)}
                  placeholder="Search in algox sheet by problem title, keyword, company or tag..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900 placeholder-slate-400"
                />
              </div>

              {/* Expand / Collapse All */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={expandAll}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition-colors"
                >
                  Expand All
                </button>
                <button
                  onClick={collapseAll}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition-colors"
                >
                  Collapse All
                </button>
              </div>

            </div>

            {/* Filter Pills: Difficulty & Status */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
              
              {/* Difficulty Filters */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-slate-500 font-semibold mr-1">Difficulty:</span>
                {(['all', 'Easy', 'Medium', 'Hard'] as const).map(diff => (
                  <button
                    key={diff}
                    onClick={() => setDiffFilter(diff)}
                    className={`px-3 py-1 rounded-lg font-bold transition-all ${
                      diffFilter === diff
                        ? diff === 'Easy'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : diff === 'Medium'
                          ? 'bg-amber-600 text-white shadow-xs'
                          : diff === 'Hard'
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    {diff === 'all' ? 'All' : diff}
                  </button>
                ))}
              </div>

              {/* Status Filters */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-slate-500 font-semibold mr-1">Status:</span>
                {(['all', 'solved', 'unsolved', 'bookmarked'] as const).map(st => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1 rounded-lg font-bold capitalize transition-all ${
                      statusFilter === st
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

            </div>
          </div>

          {/* Topic-Wise Accordion Groups */}
          <div className="space-y-4">
            {filteredSheetCategories.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 space-y-3 shadow-xs">
                <FileSpreadsheet className="w-8 h-8 text-slate-400 mx-auto" />
                <h3 className="font-bold text-base text-slate-900">No problems match your filters</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Try adjusting your search query, difficulty filters, or solved status.
                </p>
                <button
                  onClick={() => {
                    setSheetSearch('');
                    setDiffFilter('all');
                    setStatusFilter('all');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-xs"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              filteredSheetCategories.map((category) => {
                const isExpanded = !!expandedCategories[category.id];
                const catPercentage = category.totalProblems > 0 
                  ? Math.round((category.solvedProblems / category.totalProblems) * 100) 
                  : 0;

                return (
                  <div
                    key={category.id}
                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:border-slate-300 transition-all"
                  >
                    {/* Topic Accordion Header */}
                    <div
                      onClick={() => toggleCategory(category.id)}
                      className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors select-none"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center font-bold text-xs text-blue-600 shrink-0">
                          {category.number}
                        </div>

                        <div className="min-w-0">
                          <h2 className="text-base font-bold text-slate-900 tracking-tight truncate">
                            {category.title}
                          </h2>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {category.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        {/* Progress Bar pill for topic */}
                        <div className="hidden sm:flex items-center gap-2">
                          <div className="w-24 h-2 rounded-full bg-slate-200 overflow-hidden">
                            <div 
                              className="h-full rounded-full bg-emerald-500" 
                              style={{ width: `${catPercentage}%` }} 
                            />
                          </div>
                          <span className="font-mono text-xs text-slate-600 font-bold">
                            {category.solvedProblems}/{category.totalProblems}
                          </span>
                        </div>

                        <div className="p-1 rounded-lg text-slate-400 hover:text-slate-700">
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </div>
                    </div>

                    {/* Expanded Problems Table */}
                    {isExpanded && (
                      <div className="border-t border-slate-100 divide-y divide-slate-100">
                        {category.subCategories.map(sub => (
                          <div key={sub.id} className="p-4 sm:p-5 space-y-3 bg-slate-50/40">
                            
                            <div className="flex items-center justify-between">
                              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                                <span>{sub.title}</span>
                              </h3>
                              <span className="text-[11px] text-slate-500 font-mono">
                                {sub.problems.length} problems
                              </span>
                            </div>

                            {/* Clean Table of Problems in White Theme */}
                            <div className="rounded-xl border border-slate-200 overflow-hidden bg-white shadow-2xs">
                              <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs">
                                  <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                                    <tr>
                                      <th className="py-3 px-3.5 w-12 text-center">Status</th>
                                      <th className="py-3 px-3">Problem</th>
                                      <th className="py-3 px-3 w-24">Difficulty</th>
                                      <th className="py-3 px-3 hidden md:table-cell">Category / Pattern</th>
                                      <th className="py-3 px-3 hidden sm:table-cell">Companies</th>
                                      <th className="py-3 px-3 w-28 text-right">Practice</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100 font-medium">
                                    {sub.problems.map((problem) => {
                                      const uState = problemStates[problem.id];
                                      const isSolved = uState?.status === 'solved';
                                      const isBookmarked = !!uState?.isBookmarked;

                                      return (
                                        <tr 
                                          key={problem.id}
                                          className={`hover:bg-slate-50 transition-colors ${
                                            isSolved ? 'bg-emerald-50/30' : ''
                                          }`}
                                        >
                                          {/* Status Checkbox */}
                                          <td className="py-3 px-3.5 text-center">
                                            <button
                                              onClick={() => setProblemStatus(problem.id, isSolved ? 'unsolved' : 'solved')}
                                              className="p-1 rounded text-slate-400 hover:text-slate-700 transition-colors"
                                              title={isSolved ? 'Mark as Unsolved' : 'Mark as Solved'}
                                            >
                                              {isSolved ? (
                                                <CheckSquare className="w-4 h-4 text-emerald-600" />
                                              ) : (
                                                <Square className="w-4 h-4 text-slate-300 hover:text-slate-500" />
                                              )}
                                            </button>
                                          </td>

                                          {/* Problem Title & Click to Solve */}
                                          <td className="py-3 px-3">
                                            <div className="flex items-center gap-2">
                                              <button
                                                onClick={() => setSelectedProblem(problem)}
                                                className={`font-semibold text-left transition-colors hover:text-blue-600 ${
                                                  isSolved ? 'text-slate-500 line-through opacity-80' : 'text-slate-900'
                                                }`}
                                              >
                                                {problem.title}
                                              </button>
                                            </div>
                                          </td>

                                          {/* Difficulty Badge */}
                                          <td className="py-3 px-3">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold inline-block border ${
                                              problem.difficulty === 'Easy'
                                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                : problem.difficulty === 'Medium'
                                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                                : 'bg-rose-50 text-rose-700 border-rose-200'
                                            }`}>
                                              {problem.difficulty}
                                            </span>
                                          </td>

                                          {/* Category / Pattern tag */}
                                          <td className="py-3 px-3 hidden md:table-cell text-slate-600 text-[11px]">
                                            <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">
                                              {problem.subCategory}
                                            </span>
                                          </td>

                                          {/* Companies tag */}
                                          <td className="py-3 px-3 hidden sm:table-cell text-slate-500 text-[11px]">
                                            <span className="truncate max-w-[150px] inline-block">
                                              {problem.companies.slice(0, 2).join(', ')}
                                            </span>
                                          </td>

                                          {/* Practice Actions */}
                                          <td className="py-3 px-3 text-right">
                                            <div className="flex items-center justify-end gap-1.5">
                                              <button
                                                onClick={() => toggleBookmark(problem.id)}
                                                className={`p-1.5 rounded-lg border transition-colors ${
                                                  isBookmarked 
                                                    ? 'bg-amber-50 border-amber-200 text-amber-600' 
                                                    : 'border-transparent text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                                                }`}
                                                title={isBookmarked ? 'Bookmarked' : 'Add bookmark'}
                                              >
                                                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                                              </button>

                                              <button
                                                onClick={() => setSelectedProblem(problem)}
                                                className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] transition-colors shadow-2xs"
                                                title="View problem & AI solution"
                                              >
                                                Solve
                                              </button>

                                              {problem.leetcodeUrl && (
                                                <a
                                                  href={problem.leetcodeUrl}
                                                  target="_blank"
                                                  rel="noreferrer"
                                                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                                                  title="Open on LeetCode"
                                                >
                                                  <ExternalLink className="w-3.5 h-3.5" />
                                                </a>
                                              )}
                                            </div>
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              </div>
                            </div>

                          </div>
                        ))}
                      </div>
                    )}

                  </div>
                );
              })
            )}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 2: 40 CORE PATTERNS & CODE TEMPLATES (White Theme)                   */}
      {/* ========================================================================= */}
      {activeTab === 'patterns' && (
        <div className="space-y-6">
          
          {/* Filter Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex flex-col md:flex-row gap-3">
              
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={patternSearch}
                  onChange={(e) => setPatternSearch(e.target.value)}
                  placeholder="Search pattern name, keywords (e.g. sliding window, cycle, monotonic, topological, LCS)..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white text-slate-900 placeholder-slate-400"
                />
              </div>

              {/* Priority Filter */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs font-semibold text-slate-500 mr-1">Priority:</span>
                <button
                  onClick={() => setPriorityFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    priorityFilter === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setPriorityFilter(5)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                    priorityFilter === 5
                      ? 'bg-amber-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <span>Must Master (P5)</span>
                </button>
                <button
                  onClick={() => setPriorityFilter(4)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    priorityFilter === 4
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Priority 4
                </button>
              </div>

            </div>

            {/* Category horizontal pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 text-xs">
              <span className="text-slate-500 font-semibold shrink-0">Category:</span>
              {patternCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedPatternCat(cat)}
                  className={`px-2.5 py-1 rounded-lg shrink-0 font-medium transition-all ${
                    selectedPatternCat === cat
                      ? 'bg-slate-900 text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Patterns Grid / Accordions */}
          <div className="grid grid-cols-1 gap-3.5">
            {filteredPatterns.map((pat) => {
              const isExpanded = expandedPatternId === pat.id;

              return (
                <div
                  key={pat.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all"
                >
                  {/* Pattern Header */}
                  <div
                    onClick={() => setExpandedPatternId(isExpanded ? null : pat.id)}
                    className="p-4 sm:px-5 flex items-start sm:items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-8 h-8 rounded-xl bg-slate-100 font-mono font-bold text-slate-800 flex items-center justify-center text-xs shrink-0 border border-slate-200">
                        #{pat.id}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900 hover:text-amber-600 transition-colors">
                            {pat.pattern}
                          </h3>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            Priority {pat.priority}/5
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                            {pat.category}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                          {pat.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-center">
                      <span className="text-[11px] font-semibold text-slate-400 hidden md:inline">
                        {pat.problems.length} problems
                      </span>
                      <div className="p-1 rounded-md text-slate-400">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Detail */}
                  {isExpanded && (
                    <div className="p-5 border-t border-slate-100 bg-slate-50/60 space-y-4 text-xs">
                      
                      {/* Recognition Keywords */}
                      <div>
                        <span className="font-bold text-slate-700 block mb-1.5 uppercase tracking-wider text-[11px]">
                          Recognition Keywords:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {pat.keywords.map((kw, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded bg-white text-slate-700 font-medium border border-slate-200 shadow-2xs"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Code Template Snippet */}
                      {pat.templateSnippet && (
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
                              Standard Template Code:
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCopy(pat.templateSnippet!, `pat-${pat.id}`);
                              }}
                              className="flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold shadow-2xs"
                            >
                              {copiedId === `pat-${pat.id}` ? (
                                <>
                                  <Check className="w-3 h-3 text-emerald-600" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>

                          <div className="rounded-xl overflow-hidden bg-[#0d1117] p-3.5 border border-slate-800 text-slate-100 font-mono leading-relaxed">
                            <pre className="overflow-x-auto text-[11px]">
                              <code>{pat.templateSnippet}</code>
                            </pre>
                          </div>
                        </div>
                      )}

                      {/* Direct LeetCode Problems */}
                      <div className="space-y-2 pt-2 border-t border-slate-200/60">
                        <span className="font-bold text-slate-700 block uppercase tracking-wider text-[11px]">
                          Mastery Practice Problems ({pat.problems.length}):
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                          {pat.problems.map((prob) => {
                            const matchedRoadmap = ALL_PROBLEMS.find(p => 
                              p.title.toLowerCase().includes(prob.name.toLowerCase()) || 
                              (prob.lcNumber && p.leetcodeUrl?.includes(`/${prob.lcNumber}/`))
                            );

                            return (
                              <div
                                key={prob.name}
                                className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2 shadow-2xs hover:border-slate-300 transition-colors"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-mono font-bold text-amber-600 text-[10px]">
                                      LC {prob.lcNumber}
                                    </span>
                                    <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold border ${
                                      prob.difficulty === 'Easy'
                                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                        : prob.difficulty === 'Medium'
                                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                                        : 'bg-rose-50 text-rose-700 border-rose-200'
                                    }`}>
                                      {prob.difficulty}
                                    </span>
                                  </div>
                                  <div className="font-semibold text-slate-900 truncate text-xs mt-0.5">
                                    {prob.name}
                                  </div>
                                </div>

                                <div className="flex items-center gap-1 shrink-0">
                                  {matchedRoadmap && (
                                    <button
                                      onClick={() => setSelectedProblem(matchedRoadmap)}
                                      className="px-2 py-1 rounded bg-blue-600 text-white font-bold text-[10px] hover:bg-blue-500 transition-colors shadow-2xs"
                                      title="Solve problem"
                                    >
                                      Solve
                                    </button>
                                  )}

                                  <a
                                    href={prob.leetcodeUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                                    title="Open on LeetCode"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 3: SLIDING WINDOW 15 VARIATIONS DEEP DIVE (White Theme)              */}
      {/* ========================================================================= */}
      {activeTab === 'sliding-window' && (
        <div className="space-y-6">
          
          {/* Master Idea & Formula Banner */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-600" />
              <h2 className="text-lg font-extrabold text-slate-900">
                Complete Sliding Window Pattern Masterclass
              </h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Master Rule:</strong> Expand right &rarr; maintain window state &rarr; if invalid, move left &rarr; update answer/count.
              Sliding Window is mainly used for contiguous subarrays and substrings, especially problems involving longest, shortest, fixed K, at most K, exactly K, at least K, frequencies, or window constraints.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              <div className="bg-amber-50/60 p-4 rounded-xl border border-amber-200 text-xs">
                <span className="font-bold text-amber-900 block mb-1">The "Exactly K" Golden Equation:</span>
                <code className="font-mono text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded border border-amber-200">
                  Exact(K) = AtMost(K) − AtMost(K − 1)
                </code>
                <p className="text-slate-600 text-[11px] mt-1.5">Used in Subarrays with K Different Integers, Count Nice Subarrays, Binary Subarrays With Sum.</p>
              </div>

              <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-200 text-xs">
                <span className="font-bold text-emerald-900 block mb-1">Subarray Counting Formula:</span>
                <code className="font-mono text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
                  count += (right - left + 1);
                </code>
                <p className="text-slate-600 text-[11px] mt-1.5">Every contiguous subarray ending at right and starting anywhere from left to right is valid.</p>
              </div>
            </div>
          </div>

          {/* Interactive Decision Tree */}
          <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 shadow-md space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-2">
              <GitFork className="w-4 h-4" />
              <span>Sliding Window Decision Tree (Mental Navigation)</span>
            </h3>

            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700/80 font-mono text-xs text-slate-200 leading-relaxed whitespace-pre-wrap overflow-x-auto">
{`Is it a contiguous subarray or substring?
            |
           YES
            |
     Is window size fixed?
       /             \\
     YES              NO
      |                |
   Fixed K       Is it longest?
                    /      \\
                  YES       NO
                   |         |
             Keep valid   Is it minimum?
             window          /     \\
                           YES      NO
                            |         |
                       Shrink while   Count subarrays?
                       valid          |
                                      YES
                                       |
                              AtMost(K) / Exactly(K)`}
            </div>
          </div>

          {/* 10-Second Interview Checklist */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>10-Second Interview Checklist Before Writing Code</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2 text-xs">
              {[
                '1. Is it contiguous?',
                '2. Fixed size or variable?',
                '3. What makes window invalid?',
                '4. What state to maintain?',
                '5. When should left move?',
                '6. Finding longest?',
                '7. Finding shortest / minimum?',
                '8. Counting all valid?',
                '9. Is it At Most K?',
                '10. Exact(K) = AtMost(K) - AtMost(K-1)?'
              ].map((item, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 font-medium">
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* 15 Variations Grid */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">
              15 Comprehensive Sliding Window Variations & Templates
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SLIDING_WINDOW_15_PATTERNS.map((sw) => (
                <div
                  key={sw.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-slate-900">
                        {sw.title}
                      </h4>
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-bold border border-amber-200">
                        {sw.exampleProblem.split('—')[0]}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {sw.whenToUse}
                    </p>

                    <div className="flex flex-wrap gap-1 text-[11px]">
                      {sw.keywords.map((kw, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px] border border-slate-200">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-600">C++ Template</span>
                      <button
                        onClick={() => handleCopy(sw.template, `sw-${sw.id}`)}
                        className="text-slate-500 hover:text-slate-800 font-medium flex items-center gap-1"
                      >
                        {copiedId === `sw-${sw.id}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === `sw-${sw.id}` ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>

                    <div className="rounded-xl overflow-hidden bg-[#0d1117] p-3 text-slate-100 font-mono text-[11px] leading-relaxed border border-slate-800">
                      <pre className="overflow-x-auto">
                        <code>{sw.template}</code>
                      </pre>
                    </div>

                    <div className="text-[11px] text-amber-700 font-semibold pt-1">
                      Target Example: {sw.exampleProblem}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 4: QUICK MEMORY TRICKS & RECOGNITION MATRIX (White Theme)            */}
      {/* ========================================================================= */}
      {activeTab === 'recognition' && (
        <div className="space-y-6">
          
          {/* One-Line Memory Tricks Grid */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Instant Recall Triggers</span>
              <h3 className="text-xl font-bold text-slate-900">One-Line Memory Tricks</h3>
              <p className="text-xs text-slate-500">When you spot these keywords in a problem description, instantly trigger this strategy:</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {ONE_LINE_MEMORY_TRICKS.map((trick, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-slate-300 transition-all flex flex-col justify-between shadow-2xs"
                >
                  <span className="text-[11px] font-bold text-slate-600 font-mono">
                    {trick.trigger}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-black text-amber-700 mt-2">
                    <ArrowRight className="w-3.5 h-3.5 text-amber-600" />
                    <span>{trick.pattern}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Pattern Recognition Matrix Table */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                Question Clues &rarr; Algorithmic Strategy Matrix
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">When Question Says...</th>
                    <th className="py-3 px-4">Primary Thought / Strategy</th>
                    <th className="py-3 px-4">Common Fallback / Alternate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {QUICK_RECOGNITION_MATRIX.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4 font-semibold text-slate-900">{row.questionSays}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded font-bold bg-amber-50 text-amber-800 border border-amber-200">
                          {row.think}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{row.fallback}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 5: MONOTONIC & BIT CHEAT SHEET (White Theme)                         */}
      {/* ========================================================================= */}
      {activeTab === 'formulas' && (
        <div className="space-y-6">
          
          {/* Monotonic Stack Cheat Sheet */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Stack Patterns</span>
              <h3 className="text-xl font-bold text-slate-900">Monotonic Stack Rules Table</h3>
              <p className="text-xs text-slate-500">Exact comparison rule for popping elements while maintaining monotonic order:</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-50 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Target Query</th>
                    <th className="py-3 px-4">Stack Order</th>
                    <th className="py-3 px-4">While Loop Comparison</th>
                    <th className="py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {MONOTONIC_STACK_RULES.map((rule, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-sans font-bold text-slate-900">{rule.target}</td>
                      <td className="py-3 px-4 text-blue-700 font-bold">{rule.stackOrder}</td>
                      <td className="py-3 px-4 text-amber-700 bg-amber-50/50">{rule.comparison}</td>
                      <td className="py-3 px-4 font-sans text-slate-600">{rule.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Essential Bit Manipulation Cheat Sheet */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Bitwise Tricks</span>
              <h3 className="text-xl font-bold text-slate-900">Essential Bit Manipulation Toolkit</h3>
              <p className="text-xs text-slate-500">Every formula needed for Single Number, Subsets, and Bitmask DP:</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              {BIT_MANIPULATION_CHEATSHEET.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start justify-between gap-3 shadow-2xs">
                  <div>
                    <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 block mb-1">
                      {item.formula}
                    </span>
                    <span className="font-sans text-xs text-slate-600">
                      {item.purpose}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCopy(item.formula, `bit-${idx}`)}
                    className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-200 shrink-0"
                    title="Copy formula"
                  >
                    {copiedId === `bit-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 6: 3-LEVEL REVISION ROADMAP (White Theme)                            */}
      {/* ========================================================================= */}
      {activeTab === 'revision' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-2">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Strategic Study Order</span>
            <h3 className="text-xl font-bold text-slate-900">Personalized 3-Level DSA Revision Plan</h3>
            <p className="text-xs text-slate-500">
              Don't attempt advanced graph and interval DP before solidifying Level 1 fundamentals. Master in this exact sequential order:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVISION_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      lvl.level === 1
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : lvl.level === 2
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-blue-50 text-blue-700 border-blue-200'
                    }`}>
                      {lvl.badge}
                    </span>
                    <span className="font-mono font-bold text-slate-400 text-xs">
                      Phase {lvl.level}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-900 mb-3">
                    {lvl.title}
                  </h4>

                  <ul className="space-y-2 text-xs text-slate-700">
                    {lvl.topics.map((t, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${
                          lvl.level === 1
                            ? 'text-emerald-600'
                            : lvl.level === 2
                            ? 'text-amber-600'
                            : 'text-blue-600'
                        }`} />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <span className="text-[11px] text-slate-500 block font-medium">
                    {lvl.level === 1
                      ? 'Covers 80% of Google, Meta & Amazon phone screen problems.'
                      : lvl.level === 2
                      ? 'Essential for FAANG on-site coding rounds & senior design.'
                      : 'Top 1% tier for Staff roles and competitive coding rounds.'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
