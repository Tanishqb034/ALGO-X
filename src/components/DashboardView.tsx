import React, { useState } from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import { ALL_PROBLEMS } from '../data/roadmapData';
import { 
  Compass, 
  Plus, 
  Clock, 
  Coins, 
  Flame, 
  ChevronRight, 
  ExternalLink,
  ArrowRight,
  Layers,
  Sparkles
} from 'lucide-react';

interface DashboardViewProps {
  onNavigate: (tab: 'roadmap' | 'sheet' | 'faq') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const { stats, setSelectedProblem } = useRoadmap();
  
  // Pick today's problem of the day
  const potd = ALL_PROBLEMS.find(p => p.id === 'p-subarray-sum-equals-k') || ALL_PROBLEMS[2];

  const [pinnedSubjects] = useState([
    { title: 'DSA Roadmap (A2Z)', tab: 'roadmap' as const, count: `${stats.solved}/${stats.total} Solved`, tag: 'Core Curriculum' },
    { title: 'algox Sheet', tab: 'sheet' as const, count: '450+ Problems', tag: 'Interview Sheet' },
    { title: 'Curriculum & FAQ', tab: 'faq' as const, count: 'Guides & Prep', tag: 'Resource' }
  ]);

  return (
    <div className="space-y-8 pb-16 text-slate-900">
      
      {/* Top greeting banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Long day?
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            One last push before calling it a day.
          </p>
        </div>

        {/* Top Quick Status bar */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800">
            <Coins className="w-4 h-4 text-amber-600" />
            <span>+20 XP</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-xs font-semibold text-orange-700">
            <Flame className="w-4 h-4 text-orange-600 fill-orange-600/20" />
            <span>3 Day Streak</span>
          </div>

          <button 
            onClick={() => onNavigate('sheet')}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Plus</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Left Main Feed + Right Sidebar Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left 8 Columns */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Pin Your Subjects */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <span>Pin your subjects</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {pinnedSubjects.map((sub, idx) => (
                <div
                  key={idx}
                  onClick={() => onNavigate(sub.tab)}
                  className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between group space-y-3"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
                      {sub.tag}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                      {sub.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <span className="font-mono text-[11px]">{sub.count}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))}

              {/* Add Pin Card */}
              <button
                onClick={() => onNavigate('roadmap')}
                className="p-4 rounded-2xl border border-dashed border-slate-300 hover:border-slate-400 bg-slate-50/50 flex flex-col items-center justify-center text-slate-500 hover:text-slate-800 transition-colors min-h-[110px]"
              >
                <Plus className="w-5 h-5 mb-1" />
                <span className="text-xs font-semibold">Add subject</span>
              </button>
            </div>
          </div>

          {/* PLANLY Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                  PLANLY - Your personal planner
                </span>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight pt-1">
                  Know what to study every day and readjust as you go
                </h3>
              </div>

              <button
                onClick={() => onNavigate('roadmap')}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all flex items-center gap-1.5 shrink-0 self-start sm:self-center shadow-xs"
              >
                <span>Build my plan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs text-slate-600 border-t border-slate-100">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div className="font-bold text-slate-900 text-sm">{stats.solved}</div>
                <div className="text-[11px] text-slate-500">Solved</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div className="font-bold text-slate-900 text-sm">{stats.percentage}%</div>
                <div className="text-[11px] text-slate-500">Progress</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div className="font-bold text-slate-900 text-sm">450+</div>
                <div className="text-[11px] text-slate-500">algox Sheet</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div className="font-bold text-slate-900 text-sm">3 Day</div>
                <div className="text-[11px] text-slate-500">Streak</div>
              </div>
            </div>
          </div>

          {/* Explore Popular Topics */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              Explore Popular Topics
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                { name: 'Sliding Window Masterclass', desc: '15 Sub-patterns, formula exact(K) = atMost(K) - atMost(K-1)', tab: 'sheet' as const },
                { name: 'Two Pointers & Pairs', desc: 'Opposite direction, 3Sum, Container With Most Water', tab: 'roadmap' as const },
                { name: 'Binary Search on Answer Space', desc: 'Feasibility functions, Koko Bananas, Capacity to Ship', tab: 'roadmap' as const },
                { name: 'Monotonic Stack Cheatsheet', desc: 'Next greater/smaller in O(N), Trapping Rain Water', tab: 'sheet' as const }
              ].map((topic, i) => (
                <div
                  key={i}
                  onClick={() => onNavigate(topic.tab)}
                  className="p-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer flex items-center justify-between group shadow-2xs"
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <div className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                      {topic.name}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {topic.desc}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 4 Columns */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* One-stop platform / Too many tabs open? card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              One-stop platform
            </span>
            <h4 className="text-base font-bold italic text-slate-900">
              Too many tabs open?
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Time lost never comes back. Find the best of all at one place: roadmap, patterns, hints, and AI code review.
            </p>

            <button
              onClick={() => onNavigate('roadmap')}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors shadow-2xs"
            >
              Explore Full Curriculum
            </button>
          </div>

          {/* Problem Of The Day */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                <span>Problem Of The Day</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </span>
              <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold">
                +20 XP
              </span>
            </div>

            <div className="space-y-1">
              <h5 className="text-sm font-bold text-slate-900">
                {potd.title}
              </h5>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                  {potd.difficulty}
                </span>
                <span>{potd.subCategory}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>4 hrs left</span>
              </div>

              <button
                onClick={() => setSelectedProblem(potd)}
                className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shadow-xs"
              >
                Solve Problem
              </button>
            </div>
          </div>

          {/* Daily Planner Widget */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
            <span className="text-xs font-bold text-slate-900 block">
              Daily Planner
            </span>

            <div className="py-4 flex flex-col items-center justify-center text-center space-y-2">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                <Layers className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold text-slate-900">
                Sign in to view your planner
              </div>
              <p className="text-[11px] text-slate-500 max-w-[200px]">
                Log in to sync tasks and view daily plan with AI progress tracking.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
