import React, { useState } from 'react';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';

interface LandingHeroViewProps {
  onStartLearning: () => void;
  onExploreAi: () => void;
  onOpenRoadmap: () => void;
}

export const LandingHeroView: React.FC<LandingHeroViewProps> = ({ 
  onStartLearning, 
  onExploreAi,
  onOpenRoadmap 
}) => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Solve DSA problems', time: '20 min', done: true },
    { id: 2, text: 'Revise LLD', time: '30 min', done: true },
    { id: 3, text: 'OOPS practice', time: '45 min', done: true },
    { id: 4, text: 'Binary Search revision', time: '25 min', done: false },
    { id: 5, text: 'Graph BFS practice', time: '35 min', done: false }
  ]);

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const doneCount = tasks.filter(t => t.done).length;

  return (
    <div className="py-6 sm:py-12 space-y-16 text-slate-900">
      
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Heading and CTAs */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">
            <span>18,73,020+ learners</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-slate-900">
            One Stop <br />
            <span className="relative">
              Learning Platform
              <span className="absolute left-0 -bottom-2 w-full h-1.5 bg-blue-500 rounded-full" />
            </span> <br />
            for Tech Interviews
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
            Learn DSA, System Design, and Core CS Subjects with personalised roadmaps, AI whiteboard solver, and practice built for results.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onStartLearning}
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-slate-900 hover:bg-slate-800 text-white transition-all shadow-xs"
            >
              Start Learning for free
            </button>

            <button
              onClick={onExploreAi}
              className="px-6 py-3.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-sm flex items-center gap-2"
            >
              <span>Explore AI Solver</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-4 flex items-center gap-6 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Full A2Z Roadmap</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>algox Sheet</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>Mock Interview AI</span>
            </div>
          </div>
        </div>

        {/* Right Column: Planly Card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md relative overflow-hidden space-y-6">
            
            <div className="space-y-1">
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                Planly
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Know exactly what you have to do each day. Planned.
              </p>
            </div>

            {/* Task list sub-container */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5 space-y-4">
              
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-bold text-slate-700">
                    Today's task
                  </span>
                  <span className="text-xs font-mono font-bold text-blue-600">
                    {doneCount} / {tasks.length}
                  </span>
                </div>

                <button 
                  onClick={onStartLearning}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                >
                  <span>View all tasks</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Task Items */}
              <div className="space-y-2.5">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white transition-colors cursor-pointer select-none group"
                  >
                    <div className="flex items-center gap-3">
                      {task.done ? (
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-400 group-hover:text-slate-600 shrink-0" />
                      )}
                      <span className={`text-xs sm:text-sm font-medium ${
                        task.done ? 'text-slate-400 line-through' : 'text-slate-800'
                      }`}>
                        {task.text}
                      </span>
                    </div>

                    <span className="text-[11px] font-mono text-slate-400">
                      {task.time}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            <div className="pt-1 flex items-center justify-between text-xs text-slate-500">
              <span>Personalized study schedules</span>
              <span className="text-blue-600 font-semibold">Updated daily</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
