import React from 'react';
import { Problem, ProblemStatus } from '../types/dsa';
import { useRoadmap } from '../context/RoadmapContext';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Bookmark, 
  FileText, 
  Sparkles, 
  ExternalLink,
  ChevronRight,
  RotateCw
} from 'lucide-react';

interface ProblemCardProps {
  problem: Problem;
  indexNumber: number;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({ problem, indexNumber }) => {
  const { 
    problemStates, 
    setProblemStatus, 
    toggleBookmark, 
    setSelectedProblem 
  } = useRoadmap();

  const state = problemStates[problem.id] || { 
    status: 'unsolved', 
    isBookmarked: false, 
    notes: '' 
  };

  const getDifficultyBadge = (diff: string) => {
    switch (diff) {
      case 'Easy':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Hard':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const handleStatusCycle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextStatus: Record<ProblemStatus, ProblemStatus> = {
      unsolved: 'in_progress',
      in_progress: 'solved',
      solved: 'revision',
      revision: 'unsolved'
    };
    setProblemStatus(problem.id, nextStatus[state.status]);
  };

  const renderStatusButton = () => {
    switch (state.status) {
      case 'solved':
        return (
          <button
            onClick={handleStatusCycle}
            className="text-emerald-600 hover:text-emerald-700 transition-colors p-1"
            title="Status: Solved (Click to change)"
          >
            <CheckCircle2 className="w-5 h-5 fill-emerald-100" />
          </button>
        );
      case 'in_progress':
        return (
          <button
            onClick={handleStatusCycle}
            className="text-amber-500 hover:text-amber-600 transition-colors p-1"
            title="Status: In Progress (Click to change)"
          >
            <Clock className="w-5 h-5 fill-amber-100" />
          </button>
        );
      case 'revision':
        return (
          <button
            onClick={handleStatusCycle}
            className="text-purple-600 hover:text-purple-700 transition-colors p-1"
            title="Status: Revision Needed (Click to change)"
          >
            <RotateCw className="w-5 h-5" />
          </button>
        );
      default:
        return (
          <button
            onClick={handleStatusCycle}
            className="text-slate-300 hover:text-slate-500 transition-colors p-1"
            title="Status: Unsolved (Click to change)"
          >
            <Circle className="w-5 h-5" />
          </button>
        );
    }
  };

  return (
    <div
      onClick={() => setSelectedProblem(problem)}
      className={`group relative flex flex-col md:flex-row md:items-center justify-between gap-3 p-3.5 sm:px-4 sm:py-3 rounded-xl border transition-all cursor-pointer ${
        state.status === 'solved'
          ? 'bg-emerald-50/20 border-emerald-200/80 hover:border-emerald-300'
          : state.status === 'in_progress'
          ? 'bg-amber-50/20 border-amber-200/80 hover:border-amber-300'
          : 'bg-white border-slate-200/90 hover:border-slate-300 hover:shadow-xs'
      }`}
    >
      {/* Left section: Status icon, Index, Title, Badges */}
      <div className="flex items-start md:items-center gap-3 min-w-0 flex-1">
        <div className="pt-0.5 md:pt-0 shrink-0">
          {renderStatusButton()}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-mono text-slate-400">
              #{indexNumber.toString().padStart(2, '0')}
            </span>

            <span className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${getDifficultyBadge(problem.difficulty)}`}>
              {problem.difficulty}
            </span>

            <h4 className="text-sm font-semibold text-slate-900 group-hover:text-amber-600 transition-colors truncate">
              {problem.title}
            </h4>

            {state.isBookmarked && (
              <span className="text-amber-500">
                <Bookmark className="w-3.5 h-3.5 fill-amber-400" />
              </span>
            )}

            {state.notes && (
              <span className="text-slate-400 hover:text-slate-600" title="Has notes">
                <FileText className="w-3.5 h-3.5" />
              </span>
            )}
          </div>

          {/* Tags and Company badges */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <span className="text-slate-400 font-medium">{problem.subCategory}</span>
            <span className="text-slate-300">•</span>
            {problem.companies.slice(0, 3).map((comp) => (
              <span
                key={comp}
                className="px-1.5 py-0.2 rounded bg-slate-100 text-[10px] font-medium text-slate-600 border border-slate-200/60"
              >
                {comp}
              </span>
            ))}
            {problem.companies.length > 3 && (
              <span className="text-[10px] text-slate-400 font-medium">
                +{problem.companies.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Right actions: AI Solver Button, Bookmark, Practice indicator */}
      <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
        {/* Quick AI Solver Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedProblem(problem);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/10 hover:bg-amber-500 text-amber-700 hover:text-white border border-amber-300/50 hover:border-amber-500 transition-all shadow-2xs"
          title="Open AI Solution Breakdown & Dry Run"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Solver</span>
        </button>

        {/* Bookmark button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleBookmark(problem.id);
          }}
          className={`p-1.5 rounded-md hover:bg-slate-100 transition-colors ${
            state.isBookmarked ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'
          }`}
          title={state.isBookmarked ? 'Remove Bookmark' : 'Bookmark Problem'}
        >
          <Bookmark className={`w-4 h-4 ${state.isBookmarked ? 'fill-amber-400' : ''}`} />
        </button>

        {/* Arrow trigger */}
        <div className="text-slate-300 group-hover:text-slate-500 transition-colors pl-1">
          <ChevronRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
