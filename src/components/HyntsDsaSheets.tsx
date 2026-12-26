import React from 'react';
import { AlignLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { EDUCATOR_SHEETS } from '../data/hyntsData';
import { EducatorSheet } from '../types/hynts';

interface HyntsDsaSheetsProps {
  onSelectSheet: (sheetId: string) => void;
  solvedCountMap: Record<string, number>;
}

export const HyntsDsaSheets: React.FC<HyntsDsaSheetsProps> = ({
  onSelectSheet,
  solvedCountMap,
}) => {
  // Educator banner image/graphic styling mapping matching Screenshot 4
  const educatorVisuals: Record<string, {
    educatorName: string;
    badgeColor: string;
    bannerGradient: string;
    avatarInitials: string;
    accentGlow: string;
  }> = {
    'strivers-a2z': {
      educatorName: 'STRIVER',
      badgeColor: 'bg-red-600',
      bannerGradient: 'from-amber-950/60 via-red-950/40 to-slate-950',
      avatarInitials: 'RV',
      accentGlow: 'border-red-500/20 group-hover:border-red-500/50'
    },
    'love-babbar': {
      educatorName: 'LOVE BABBAR',
      badgeColor: 'bg-red-600',
      bannerGradient: 'from-blue-950/60 via-indigo-950/40 to-slate-950',
      avatarInitials: 'LB',
      accentGlow: 'border-blue-500/20 group-hover:border-blue-500/50'
    },
    'shradha-didi': {
      educatorName: 'SHRADHA KHAPRA',
      badgeColor: 'bg-red-600',
      bannerGradient: 'from-amber-950/60 via-orange-950/40 to-slate-950',
      avatarInitials: 'SK',
      accentGlow: 'border-orange-500/20 group-hover:border-orange-500/50'
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Heading matching Screenshot 4 */}
      <div>
        <h1 className="text-3xl font-black tracking-tight text-foreground">
          DSA Sheets
        </h1>
        <p className="mt-1 text-sm text-muted">
          Curated problem sheets from top educators to help you master DSA
        </p>
      </div>

      {/* Grid of Educator Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {EDUCATOR_SHEETS.map((sheet) => {
          const visual = educatorVisuals[sheet.id] || {
            educatorName: sheet.badgeText,
            badgeColor: 'bg-red-600',
            bannerGradient: 'from-slate-900 to-black',
            avatarInitials: 'DS',
            accentGlow: 'border-border'
          };
          const solvedForThis = solvedCountMap[sheet.id] || 0;

          return (
            <div
              key={sheet.id}
              onClick={() => onSelectSheet(sheet.id)}
              className={`group flex flex-col rounded-2xl bg-surface border ${visual.accentGlow} overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer`}
            >
              {/* Thumbnail Banner matching Screenshot 4 */}
              <div className={`relative h-44 w-full bg-gradient-to-br ${visual.bannerGradient} p-4 flex flex-col justify-between overflow-hidden border-b border-border/60`}>
                
                {/* Cyber/Tech Grid Texture Background */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

                {/* Top Badge: Educator Name + DSA SHEET Pill */}
                <div className="relative z-10 flex flex-col items-start gap-1">
                  <span className="text-[10px] font-black tracking-widest text-white/90 drop-shadow-sm uppercase">
                    {visual.educatorName}
                  </span>
                  
                  {/* Red DSA SHEET Badge matching Screenshot 4 */}
                  <div className="inline-flex items-center px-2 py-0.5 rounded bg-red-600 text-white font-black tracking-wider text-[11px] shadow-sm">
                    DSA SHEET
                  </div>
                </div>

                {/* Stylized Educator Visual Right/Bottom */}
                <div className="absolute -bottom-2 right-2 w-32 h-32 flex items-end justify-center pointer-events-none">
                  {/* Stylized Circular Avatar representation */}
                  <div className="w-28 h-28 rounded-2xl bg-surface/40 backdrop-blur-xs border border-white/10 flex flex-col items-center justify-center text-center p-2 shadow-2xl group-hover:scale-105 transition-transform">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center font-black text-sm text-white border border-white/20 mb-1">
                      {visual.avatarInitials}
                    </div>
                    <span className="text-[9px] font-medium text-white/80 truncate max-w-full">
                      {sheet.educator.split(' ')[0]}
                    </span>
                  </div>
                </div>

                {/* Solved Progress pill if active */}
                {solvedForThis > 0 && (
                  <div className="relative z-10 self-start mt-auto inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{solvedForThis} Solved</span>
                  </div>
                )}
              </div>

              {/* Card Footer matching Screenshot 4 */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-base font-bold text-foreground group-hover:text-orange-500 transition-colors">
                    {sheet.title}
                  </h3>
                </div>

                {/* Bottom line: ≡ 455 Problems matching Screenshot 4 */}
                <div className="flex items-center justify-between pt-2 border-t border-border/50 text-xs text-muted">
                  <div className="flex items-center gap-1.5 font-medium">
                    <AlignLeft className="w-3.5 h-3.5" />
                    <span>{sheet.totalProblems} Problems</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
