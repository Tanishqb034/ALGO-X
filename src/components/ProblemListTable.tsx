import React, { useState, useMemo } from 'react';
import { 
  Search, 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  ChevronRight, 
  Code2, 
  Filter,
  Check
} from 'lucide-react';
import { ProblemItem } from '../types/hynts';

interface ProblemListTableProps {
  problems: ProblemItem[];
  title: string;
  subtitle?: string;
  solvedIds: Set<string>;
  onToggleSolved: (problemId: string) => void;
  onOpenProblem: (problem: ProblemItem) => void;
}

export const ProblemListTable: React.FC<ProblemListTableProps> = ({
  problems,
  title,
  subtitle,
  solvedIds,
  onToggleSolved,
  onOpenProblem,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'solved' | 'unsolved'>('all');

  // Unique topics
  const topics = useMemo(() => {
    const set = new Set<string>();
    problems.forEach(p => set.add(p.topic));
    return Array.from(set);
  }, [problems]);

  // Filtered problems
  const filteredProblems = useMemo(() => {
    return problems.filter((p) => {
      const matchesSearch = 
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.companies.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesDiff = selectedDifficulty === 'all' || p.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
      const matchesTopic = selectedTopic === 'all' || p.topic === selectedTopic;
      const isSolved = solvedIds.has(p.id);
      const matchesStatus = 
        statusFilter === 'all' || 
        (statusFilter === 'solved' && isSolved) || 
        (statusFilter === 'unsolved' && !isSolved);

      return matchesSearch && matchesDiff && matchesTopic && matchesStatus;
    });
  }, [problems, searchQuery, selectedDifficulty, selectedTopic, statusFilter, solvedIds]);

  const solvedCount = problems.filter(p => solvedIds.has(p.id)).length;
  const progressPercent = Math.round((solvedCount / Math.max(problems.length, 1)) * 100);

  return (
    <div className="space-y-6">
      {/* Header Info & Progress */}
      <div className="p-6 rounded-2xl bg-surface border border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black text-foreground">{title}</h2>
          {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
        </div>

        {/* Progress Pill Bar */}
        <div className="w-full md:w-72 bg-background p-4 rounded-xl border border-border/80">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-muted">Progress</span>
            <span className="text-foreground">{solvedCount} / {problems.length} ({progressPercent}%)</span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface overflow-hidden">
            <div 
              className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search problems, topics, or companies..."
            className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-surface border border-border text-foreground placeholder:text-muted focus:outline-none focus:border-foreground transition-all"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Difficulty */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-surface border border-border text-foreground focus:outline-none cursor-pointer"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          {/* Topic */}
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-surface border border-border text-foreground focus:outline-none cursor-pointer max-w-[160px]"
          >
            <option value="all">All Topics</option>
            {topics.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          {/* Status */}
          <div className="inline-flex p-1 rounded-xl bg-surface border border-border">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                statusFilter === 'all' ? 'bg-background text-foreground shadow-xs' : 'text-muted'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('unsolved')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                statusFilter === 'unsolved' ? 'bg-background text-foreground shadow-xs' : 'text-muted'
              }`}
            >
              Unsolved
            </button>
            <button
              onClick={() => setStatusFilter('solved')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                statusFilter === 'solved' ? 'bg-background text-foreground shadow-xs' : 'text-muted'
              }`}
            >
              Solved
            </button>
          </div>
        </div>
      </div>

      {/* Problem Table */}
      <div className="rounded-2xl bg-surface border border-border overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background/80 border-b border-border text-xs font-semibold text-muted uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">Status</th>
                <th className="py-3.5 px-4">Problem</th>
                <th className="py-3.5 px-4">Topic</th>
                <th className="py-3.5 px-4 w-28">Difficulty</th>
                <th className="py-3.5 px-4 w-36">Companies</th>
                <th className="py-3.5 px-4 text-right w-28">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredProblems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-muted text-sm">
                    No problems match your current filter criteria.
                  </td>
                </tr>
              ) : (
                filteredProblems.map((problem) => {
                  const isSolved = solvedIds.has(problem.id);
                  const diffColor = 
                    problem.difficulty === 'Easy' 
                      ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' 
                      : problem.difficulty === 'Medium' 
                      ? 'text-amber-500 bg-amber-500/10 border-amber-500/20' 
                      : 'text-rose-500 bg-rose-500/10 border-rose-500/20';

                  return (
                    <tr 
                      key={problem.id}
                      className="hover:bg-surface-hover/70 transition-colors group"
                    >
                      {/* Solved Checkbox */}
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => onToggleSolved(problem.id)}
                          className="cursor-pointer focus:outline-none"
                          aria-label={`Mark ${problem.title} as ${isSolved ? 'unsolved' : 'solved'}`}
                        >
                          {isSolved ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-500/20" />
                          ) : (
                            <Circle className="w-5 h-5 text-muted hover:text-foreground transition-colors" />
                          )}
                        </button>
                      </td>

                      {/* Title + Subtopic */}
                      <td className="py-3 px-4">
                        <button
                          onClick={() => onOpenProblem(problem)}
                          className="font-semibold text-foreground hover:text-orange-500 transition-colors text-left flex items-center gap-2 group-hover:translate-x-0.5 duration-150 cursor-pointer"
                        >
                          <span>{problem.title}</span>
                          {problem.leetcodeUrl && (
                            <span 
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(problem.leetcodeUrl, '_blank');
                              }}
                              className="text-muted hover:text-foreground"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </button>
                        {problem.subtopic && (
                          <span className="text-xs text-muted block mt-0.5 font-normal">
                            {problem.subtopic}
                          </span>
                        )}
                      </td>

                      {/* Topic */}
                      <td className="py-3 px-4 text-xs font-medium text-muted">
                        <span className="px-2.5 py-1 rounded-md bg-background border border-border/80">
                          {problem.topic}
                        </span>
                      </td>

                      {/* Difficulty Badge */}
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${diffColor}`}>
                          {problem.difficulty}
                        </span>
                      </td>

                      {/* Companies */}
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                          {problem.companies.slice(0, 2).map((comp) => (
                            <span 
                              key={comp} 
                              className="text-[11px] px-2 py-0.5 rounded bg-surface-hover text-muted border border-border/60"
                            >
                              {comp}
                            </span>
                          ))}
                          {problem.companies.length > 2 && (
                            <span className="text-[10px] text-muted self-center">
                              +{problem.companies.length - 2}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Action View Solution */}
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => onOpenProblem(problem)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-background hover:bg-surface-hover text-foreground border border-border/80 transition-all cursor-pointer"
                        >
                          <Code2 className="w-3.5 h-3.5 text-muted" />
                          <span>Solve</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
