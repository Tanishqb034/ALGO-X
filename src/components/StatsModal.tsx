import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import { ROADMAP_CATEGORIES, ALL_PROBLEMS } from '../data/roadmapData';
import { 
  X, 
  Award, 
  CheckCircle2, 
  Clock, 
  Bookmark, 
  RotateCw, 
  BarChart2, 
  Flame, 
  RotateCcw,
  ExternalLink
} from 'lucide-react';

interface StatsModalProps {
  onClose: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({ onClose }) => {
  const { stats, problemStates, setSelectedProblem, resetProgress } = useRoadmap();

  const bookmarkedProblems = ALL_PROBLEMS.filter(
    p => problemStates[p.id]?.isBookmarked
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-6 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Your DSA Practice Progress</h2>
              <p className="text-xs text-slate-500">Track preparation velocity and sheet completion</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Big metric cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
            <span className="text-2xl font-extrabold text-slate-900">{stats.solved}</span>
            <div className="text-xs font-semibold text-slate-500 mt-0.5">Problems Solved</div>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
            <span className="text-2xl font-extrabold text-emerald-700">{stats.easySolved} / {stats.easyTotal}</span>
            <div className="text-xs font-semibold text-emerald-800 mt-0.5">Easy Solved</div>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-center">
            <span className="text-2xl font-extrabold text-amber-700">{stats.mediumSolved} / {stats.mediumTotal}</span>
            <div className="text-xs font-semibold text-amber-800 mt-0.5">Medium Solved</div>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-center">
            <span className="text-2xl font-extrabold text-rose-700">{stats.hardSolved} / {stats.hardTotal}</span>
            <div className="text-xs font-semibold text-rose-800 mt-0.5">Hard Solved</div>
          </div>
        </div>

        {/* Overall Completion Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>Overall Roadmap Completion</span>
            <span className="text-emerald-600 font-extrabold text-sm">{stats.percentage}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-500 rounded-full transition-all duration-700"
              style={{ width: `${stats.percentage}%` }}
            />
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Category Breakdown
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {ROADMAP_CATEGORIES.map((cat) => {
              const catTotal = cat.subCategories.reduce((acc, s) => acc + s.problems.length, 0);
              const catSolved = cat.subCategories.reduce((acc, s) => {
                return acc + s.problems.filter(p => problemStates[p.id]?.status === 'solved').length;
              }, 0);
              const catPercent = catTotal > 0 ? Math.round((catSolved / catTotal) * 100) : 0;

              return (
                <div key={cat.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                    <span>{cat.title}</span>
                    <span className="font-mono text-slate-500">{catSolved}/{catTotal} ({catPercent}%)</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full"
                      style={{ width: `${catPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bookmarked Problems quick jump */}
        {bookmarkedProblems.length > 0 && (
          <div className="space-y-2 border-t border-slate-100 pt-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Starred for Review ({bookmarkedProblems.length})</span>
            </h4>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
              {bookmarkedProblems.map((prob) => (
                <button
                  key={prob.id}
                  onClick={() => {
                    setSelectedProblem(prob);
                    onClose();
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 transition-colors flex items-center gap-1"
                >
                  <span>{prob.title}</span>
                  <ExternalLink className="w-3 h-3 text-amber-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
          <button
            onClick={resetProgress}
            className="text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
