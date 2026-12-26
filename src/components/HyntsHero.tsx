import React from 'react';
import { ArrowRight, Zap, ChevronRight, BookOpen, Building2, Layers, DollarSign, Database, Cpu } from 'lucide-react';

interface HyntsHeroProps {
  onStartPreparation: () => void;
  onNavigateSection: (section: string) => void;
}

export const HyntsHero: React.FC<HyntsHeroProps> = ({
  onStartPreparation,
  onNavigateSection,
}) => {
  return (
    <div className="relative overflow-hidden w-full">
      {/* SCREENSHOT 1: Hero Section */}
      <section className="relative min-h-[82vh] flex flex-col items-center justify-center text-center px-4 pt-16 pb-24 overflow-hidden">
        
        {/* Subtle Orbital Ellipse Arcs */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-[850px] h-[550px] rounded-full border border-border/30 opacity-70" />
          <div className="absolute w-[1150px] h-[750px] rounded-full border border-border/20 opacity-40" />
          <div className="absolute w-[1450px] h-[950px] rounded-full border border-border/10 opacity-20" />
        </div>

        {/* Floating Orbital Badges (JS, Google, Visa, C++, Atlassian) - with smooth floating dynamics */}
        {/* JS Yellow Badge */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 hidden md:flex items-center justify-center pointer-events-none z-10">
          <div className="animate-float-1 floating-badge w-12 h-12 bg-amber-400 text-black font-extrabold text-xl rounded-xl flex items-center justify-center border border-amber-300 shadow-xl select-none">
            JS
          </div>
        </div>

        {/* Google G badge */}
        <div className="absolute left-[8%] sm:left-[13%] top-[40%] hidden md:flex items-center justify-center pointer-events-none z-10">
          <div className="animate-float-2 floating-badge w-14 h-14 rounded-2xl bg-surface/90 backdrop-blur-sm border border-border shadow-2xl flex items-center justify-center p-3 select-none">
            <svg viewBox="0 0 24 24" className="w-full h-full">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.36 7.33 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.16 0 9.97 0 12s.45 3.84 1.24 5.42l4.04-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
            </svg>
          </div>
        </div>

        {/* C++ Hexagon Badge */}
        <div className="absolute left-[18%] sm:left-[22%] bottom-[22%] hidden md:flex items-center justify-center pointer-events-none z-10">
          <div className="animate-float-3 floating-badge w-13 h-13 bg-blue-700/90 border border-blue-400/50 text-white font-black text-sm rounded-2xl flex items-center justify-center shadow-2xl select-none">
            C++
          </div>
        </div>

        {/* VISA Blue Badge */}
        <div className="absolute right-[8%] sm:right-[13%] top-[43%] hidden md:flex items-center justify-center pointer-events-none z-10">
          <div className="animate-float-4 floating-badge px-4 py-2 bg-gradient-to-r from-blue-900 to-blue-800 border border-blue-400/50 text-white font-black italic tracking-wider text-base rounded-xl flex items-center justify-center shadow-2xl select-none">
            VISA
          </div>
        </div>

        {/* Atlassian Sail Badge */}
        <div className="absolute right-[20%] sm:right-[24%] bottom-[24%] hidden md:flex items-center justify-center pointer-events-none z-10">
          <div className="animate-float-5 floating-badge w-13 h-13 bg-sky-950/90 border border-sky-400/50 text-sky-400 rounded-2xl flex items-center justify-center shadow-2xl p-3 select-none">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
              <path d="M11.53 2c0 2.4-1.97 4.35-4.4 4.35H2.8l8.73-4.35zm.94 4.65c2.43 0 4.4 1.95 4.4 4.35H21.2l-8.73-4.35zM2.8 11.05h4.33c2.43 0 4.4 1.95 4.4 4.35H2.8v-4.35zm14.07 0c0 2.4-1.97 4.35-4.4 4.35h-4.34l8.74-4.35z" />
            </svg>
          </div>
        </div>

        {/* Main Headline with purple UNFAIR gradient text */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-[1.12]">
          Your <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">UNFAIR</span> Advantage <br />
          For Tech Interviews
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed">
          Algox gives you everything to crack tech interviews — real job openings, genuine interview experiences, and preparation resources, all in one place.
        </p>

        {/* Primary CTA */}
        <div className="mt-10">
          <button
            onClick={onStartPreparation}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-semibold bg-foreground text-background hover:opacity-90 transition-all shadow-lg active:scale-95 cursor-pointer"
          >
            <span>Get Started for Free</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* SCREENSHOT 2: "Your Unfair Advantage Starts Here" */}
      <section className="border-t border-border/60 bg-surface/30 px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Top 2-Column Pitch */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-6 space-y-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500">
                <Zap className="w-6 h-6 fill-orange-500" />
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-[1.15]">
                Your Unfair<br />
                Advantage Starts<br />
                Here
              </h2>
            </div>

            <div className="lg:col-span-6 flex items-center h-full">
              <p className="text-muted text-base sm:text-lg leading-relaxed pt-4 lg:pt-14">
                Ditch the scattered tabs, unorganized directories, and endless bookmark lists. Algox gathers high-quality sheets, targeted company queries, role-wise roadmaps, and ready-to-use developer templates into one cohesive dashboard built for placement success.
              </p>
            </div>
          </div>

          {/* Quick Nav Cards Grid matching Screenshot 2 & 4 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            <button
              onClick={() => onNavigateSection('dsa-sheets')}
              className="group p-6 rounded-2xl bg-surface border border-border/80 hover:border-orange-500/50 hover:bg-surface-hover text-left transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black tracking-wider text-orange-500 uppercase">
                  DSA SHEETS
                </span>
                <ChevronRight className="w-4 h-4 text-muted group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">Curated Educator Sheets</h3>
              <p className="text-xs text-muted leading-relaxed">
                Strivers A2Z, Love Babbar 450, and Shradha Didi curated interview sheets.
              </p>
            </button>

            <button
              onClick={() => onNavigateSection('company-wise')}
              className="group p-6 rounded-2xl bg-surface border border-border/80 hover:border-orange-500/50 hover:bg-surface-hover text-left transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black tracking-wider text-orange-500 uppercase">
                  COMPANY WISE DSA
                </span>
                <ChevronRight className="w-4 h-4 text-muted group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">Targeted Company Sets</h3>
              <p className="text-xs text-muted leading-relaxed">
                Amazon, Flipkart, Uber, PayPal, Infosys, TCS, Cognizant, and Accenture interview sets.
              </p>
            </button>

            <button
              onClick={() => onNavigateSection('patterns')}
              className="group p-6 rounded-2xl bg-surface border border-border/80 hover:border-orange-500/50 hover:bg-surface-hover text-left transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black tracking-wider text-orange-500 uppercase">
                  20 DSA PATTERNS
                </span>
                <ChevronRight className="w-4 h-4 text-muted group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">20 Essential DSA Patterns</h3>
              <p className="text-xs text-muted leading-relaxed">
                180 curated problems across 20+ coding patterns from Fast & Slow Pointers to DP and Trees.
              </p>
            </button>

            <button
              onClick={() => onNavigateSection('package-wise')}
              className="group p-6 rounded-2xl bg-surface border border-border/80 hover:border-orange-500/50 hover:bg-surface-hover text-left transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black tracking-wider text-orange-500 uppercase">
                  PACKAGE WISE DSA
                </span>
                <ChevronRight className="w-4 h-4 text-muted group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">200 Package-Wise Problems</h3>
              <p className="text-xs text-muted leading-relaxed">
                6 curated tiers from 3–5 LPA mass recruiter essentials to 60+ LPA FAANG & quant sets.
              </p>
            </button>

            <button
              onClick={() => onNavigateSection('sql-sheet')}
              className="group p-6 rounded-2xl bg-surface border border-border/80 hover:border-orange-500/50 hover:bg-surface-hover text-left transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black tracking-wider text-orange-500 uppercase">
                  SQL SHEET
                </span>
                <ChevronRight className="w-4 h-4 text-muted group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">Top 110 SQL Queries</h3>
              <p className="text-xs text-muted leading-relaxed">
                SELECT operations, JOINs, subqueries, aggregations, window functions, and real-world scenarios.
              </p>
            </button>

            <button
              onClick={() => onNavigateSection('system-design')}
              className="group p-6 rounded-2xl bg-surface border border-border/80 hover:border-orange-500/50 hover:bg-surface-hover text-left transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-black tracking-wider text-orange-500 uppercase">
                  SYSTEM DESIGN SHEET
                </span>
                <ChevronRight className="w-4 h-4 text-muted group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-1">Top 32 System Design Questions</h3>
              <p className="text-xs text-muted leading-relaxed">
                22 High Level Design (HLD) + 10 Low Level Design (LLD) interview questions asked at top tech companies.
              </p>
            </button>

          </div>

        </div>
      </section>
    </div>
  );
};
