import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import { 
  LayoutDashboard, 
  Map, 
  Compass, 
  HelpCircle, 
  Coins, 
  Flame, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

export type NavTab = 'dashboard' | 'roadmap' | 'sheet' | 'faq';

interface NavbarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenStats: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  onOpenStats
}) => {
  const { stats } = useRoadmap();

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md border-b bg-white/95 border-slate-200 text-slate-900 shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Clean Logo matching user request */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center text-left group transition-all"
            >
              <span className="text-2xl font-black tracking-tight select-none">
                algo<span className="text-amber-500">x</span>
              </span>
            </button>
          </div>

          {/* Navigation Links - Core Content Only */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'roadmap'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>DSA Roadmap</span>
            </button>

            <button
              onClick={() => setActiveTab('sheet')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'sheet'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>algox Sheet</span>
            </button>

            <button
              onClick={() => setActiveTab('faq')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'faq'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FAQ</span>
            </button>
          </nav>

          {/* Right Action Widgets */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Coins badge */}
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border bg-amber-50 border-amber-200 text-amber-700">
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              <span>+20</span>
            </div>

            {/* Streak flame */}
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border bg-orange-50 border-orange-200 text-orange-700">
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500/20" />
              <span>3</span>
            </div>

            {/* Progress pill */}
            <button
              onClick={onOpenStats}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border transition-colors bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
              title="View your preparation stats"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>{stats.solved}/{stats.total}</span>
            </button>

            {/* Get Started Button */}
            <button
              onClick={() => setActiveTab('roadmap')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
