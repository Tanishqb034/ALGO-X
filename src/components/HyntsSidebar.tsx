import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  Building2, 
  Fingerprint, 
  DollarSign, 
  Database, 
  Cpu, 
  Tv, 
  BookOpen, 
  Share2, 
  ChevronRight, 
  ChevronDown,
  Sparkles,
  ExternalLink,
  Shield
} from 'lucide-react';
import { HyntsLogo } from './HyntsLogo';
import { EDUCATOR_SHEETS } from '../data/hyntsData';
import { ALL_CORE_COURSES } from '../data/coreSubjectsData';

export type SidebarView = 
  | 'dashboard'
  | 'dsa-sheets'
  | 'sheet-detail'
  | 'company-wise'
  | 'patterns'
  | 'package-wise'
  | 'sql-sheet'
  | 'system-design'
  | 'dsa-playlists'
  | 'love-babbar-playlist'
  | 'shradha-khapra-playlist'
  | 'rohit-negi-playlist'
  | 'core-subjects'
  | 'system-design-playlists'
  | 'resources'
  | 'owner-portal';

interface HyntsSidebarProps {
  currentView: SidebarView;
  selectedSheetId?: string;
  selectedCourseId?: string;
  onSelectView: (view: SidebarView, sheetId?: string, courseId?: string) => void;
  onGoHome: () => void;
  collapsed?: boolean;
}

export const HyntsSidebar: React.FC<HyntsSidebarProps> = ({
  currentView,
  selectedSheetId,
  selectedCourseId,
  onSelectView,
  onGoHome,
  collapsed = false,
}) => {
  const [dsaSheetsExpanded, setDsaSheetsExpanded] = useState<boolean>(true);
  const [playlistsExpanded, setPlaylistsExpanded] = useState<boolean>(true);
  const [coreSubjectsExpanded, setCoreSubjectsExpanded] = useState<boolean>(false);
  const [sysDesignPlaylistsExpanded, setSysDesignPlaylistsExpanded] = useState<boolean>(false);

  return (
    <aside className={`h-full flex flex-col bg-sidebar border-r border-border select-none transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Top Logo */}
      <div className={`h-16 flex items-center border-b border-border/60 shrink-0 ${collapsed ? 'justify-center px-2' : 'px-5'}`}>
        <button 
          onClick={onGoHome}
          className="cursor-pointer focus:outline-none flex items-center"
        >
          <HyntsLogo size="md" showText={!collapsed} />
        </button>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-thin scrollbar-thumb-border">
        
        {/* Top: Dashboard */}
        <div>
          <button
            onClick={() => onSelectView('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
              currentView === 'dashboard'
                ? 'bg-surface text-foreground shadow-xs border border-border/60'
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0 text-muted" />
            {!collapsed && <span>Dashboard</span>}
          </button>
        </div>

        {/* SECTION: SHEETS */}
        <div>
          {!collapsed && (
            <div className="px-3 mb-2 text-[11px] font-bold tracking-wider text-muted/70 uppercase">
              SHEETS
            </div>
          )}

          <div className="space-y-1">
            {/* Expandable DSA Sheets */}
            <div>
              <button
                onClick={() => {
                  setDsaSheetsExpanded(!dsaSheetsExpanded);
                  onSelectView('dsa-sheets');
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                  currentView === 'dsa-sheets' || currentView === 'sheet-detail'
                    ? 'text-foreground bg-surface/70'
                    : 'text-muted hover:text-foreground hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Layers className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>DSA Sheets</span>}
                </div>
                {!collapsed && (
                  dsaSheetsExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-muted" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-muted" />
                  )
                )}
              </button>

              {/* Sub-items matching Screenshot 4 */}
              {!collapsed && dsaSheetsExpanded && (
                <div className="ml-4 pl-3 mt-1 border-l border-border/80 space-y-0.5">
                  {EDUCATOR_SHEETS.map((sheet) => {
                    const isSelected = currentView === 'sheet-detail' && selectedSheetId === sheet.id;
                    return (
                      <button
                        key={sheet.id}
                        onClick={() => onSelectView('sheet-detail', sheet.id)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium truncate transition-all ${
                          isSelected
                            ? 'text-foreground bg-surface font-semibold'
                            : 'text-muted hover:text-foreground hover:bg-surface-hover/60'
                        }`}
                      >
                        {sheet.title}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Company Wise DSA */}
            <button
              onClick={() => onSelectView('company-wise')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentView === 'company-wise'
                  ? 'bg-surface text-foreground shadow-xs border border-border/60'
                  : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Company Wise DSA</span>}
            </button>

            {/* 20 DSA Patterns */}
            <button
              onClick={() => onSelectView('patterns')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentView === 'patterns'
                  ? 'bg-surface text-foreground shadow-xs border border-border/60'
                  : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <Fingerprint className="w-4 h-4 shrink-0" />
              {!collapsed && <span>20 DSA Patterns</span>}
            </button>

            {/* Package Wise DSA */}
            <button
              onClick={() => onSelectView('package-wise')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentView === 'package-wise'
                  ? 'bg-surface text-foreground shadow-xs border border-border/60'
                  : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <DollarSign className="w-4 h-4 shrink-0" />
              {!collapsed && <span>Package Wise DSA</span>}
            </button>

            {/* SQL Sheet */}
            <button
              onClick={() => onSelectView('sql-sheet')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentView === 'sql-sheet'
                  ? 'bg-surface text-foreground shadow-xs border border-border/60'
                  : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <Database className="w-4 h-4 shrink-0" />
              {!collapsed && <span>SQL Sheet</span>}
            </button>

            {/* System Design Sheet */}
            <button
              onClick={() => onSelectView('system-design')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                currentView === 'system-design'
                  ? 'bg-surface text-foreground shadow-xs border border-border/60'
                  : 'text-muted hover:text-foreground hover:bg-surface-hover'
              }`}
            >
              <Cpu className="w-4 h-4 shrink-0" />
              {!collapsed && <span>System Design Sheet</span>}
            </button>
          </div>
        </div>

        {/* SECTION: START LEARNING */}
        <div>
          {!collapsed && (
            <div className="px-3 mb-2 text-[11px] font-bold tracking-wider text-muted/70 uppercase">
              START LEARNING
            </div>
          )}

          <div className="space-y-1">
            {/* DSA Playlists */}
            <div>
              <button
                onClick={() => {
                  setPlaylistsExpanded(!playlistsExpanded);
                  onSelectView('dsa-playlists');
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                  currentView === 'dsa-playlists'
                    ? 'text-foreground bg-surface/70'
                    : 'text-muted hover:text-foreground hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Tv className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>DSA Playlists</span>}
                </div>
                {!collapsed && (
                  playlistsExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-muted" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-muted" />
                  )
                )}
              </button>

              {!collapsed && playlistsExpanded && (
                <div className="ml-4 pl-3 mt-1 border-l border-border/80 space-y-0.5">
                  <button
                    onClick={() => onSelectView('love-babbar-playlist')}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      currentView === 'love-babbar-playlist' || currentView === 'dsa-playlists'
                        ? 'text-foreground bg-surface font-semibold'
                        : 'text-muted hover:text-foreground hover:bg-surface-hover/60'
                    }`}
                  >
                    Love Babbar DSA
                  </button>
                  <button
                    onClick={() => onSelectView('shradha-khapra-playlist')}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      currentView === 'shradha-khapra-playlist'
                        ? 'text-foreground bg-surface font-semibold'
                        : 'text-muted hover:text-foreground hover:bg-surface-hover/60'
                    }`}
                  >
                    Shradha Khapra DSA
                  </button>
                  <button
                    onClick={() => onSelectView('rohit-negi-playlist')}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      currentView === 'rohit-negi-playlist'
                        ? 'text-foreground bg-surface font-semibold'
                        : 'text-muted hover:text-foreground hover:bg-surface-hover/60'
                    }`}
                  >
                    Rohit Negi DSA
                  </button>
                </div>
              )}
            </div>

            {/* Core Subjects */}
            <div>
              <button
                onClick={() => {
                  setCoreSubjectsExpanded(!coreSubjectsExpanded);
                  onSelectView('core-subjects');
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                  currentView === 'core-subjects'
                    ? 'text-foreground bg-surface/70'
                    : 'text-muted hover:text-foreground hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>Core Subjects</span>}
                </div>
                {!collapsed && (
                  coreSubjectsExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-muted" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-muted" />
                  )
                )}
              </button>

              {!collapsed && coreSubjectsExpanded && (
                <div className="ml-4 pl-3 mt-1 border-l border-border/80 space-y-0.5">
                  {ALL_CORE_COURSES.map((course) => {
                    const isSelected = currentView === 'core-subjects' && selectedCourseId === course.id;
                    return (
                      <button
                        key={course.id}
                        onClick={() => onSelectView('core-subjects', undefined, course.id)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium truncate transition-all ${
                          isSelected
                            ? 'text-foreground bg-surface font-semibold'
                            : 'text-muted hover:text-foreground hover:bg-surface-hover/60'
                        }`}
                        title={`${course.title} (${course.creator})`}
                      >
                        {course.subject}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* System Design Playlists */}
            <div>
              <button
                onClick={() => {
                  setSysDesignPlaylistsExpanded(!sysDesignPlaylistsExpanded);
                  onSelectView('system-design-playlists');
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                  currentView === 'system-design-playlists'
                    ? 'text-foreground bg-surface/70'
                    : 'text-muted hover:text-foreground hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Share2 className="w-4 h-4 shrink-0" />
                  {!collapsed && <span>System Design Playlists</span>}
                </div>
                {!collapsed && (
                  sysDesignPlaylistsExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-muted" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-muted" />
                  )
                )}
              </button>
            </div>
          </div>
        </div>

        {/* SECTION: RESOURCES */}
        <div>
          <button
            onClick={() => onSelectView('resources')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
              currentView === 'resources'
                ? 'bg-surface text-foreground shadow-xs border border-border/60'
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold tracking-wider uppercase">
                RESOURCES
              </span>
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            </div>
          </button>
        </div>

        {/* SECTION: OWNER / ADMIN */}
        <div className="pt-2 border-t border-border/60">
          {!collapsed && (
            <div className="px-3 mb-2 text-[11px] font-bold tracking-wider text-muted/70 uppercase">
              ADMIN
            </div>
          )}
          <button
            onClick={() => onSelectView('owner-portal')}
            title="Owner Console"
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              currentView === 'owner-portal'
                ? 'bg-orange-500/15 text-orange-400 border border-orange-500/30 shadow-xs'
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`}
          >
            <Shield className={`w-4 h-4 shrink-0 ${currentView === 'owner-portal' ? 'text-orange-400' : ''}`} />
            {!collapsed && <span>Owner Console</span>}
          </button>
        </div>

      </div>
    </aside>
  );
};
