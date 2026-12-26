import React, { useState, useEffect } from 'react';
import { 
  PanelLeftClose, 
  PanelLeft, 
  Sun, 
  Moon, 
  ChevronDown, 
  ChevronRight,
  ExternalLink,
  BookOpen,
  Award
} from 'lucide-react';
import { Preloader } from './components/Preloader';
import { HyntsNavbar, MainNavTab } from './components/HyntsNavbar';
import { HyntsHero } from './components/HyntsHero';
import { HyntsSidebar, SidebarView } from './components/HyntsSidebar';
import { HyntsDashboard } from './components/HyntsDashboard';
import { HyntsDsaSheets } from './components/HyntsDsaSheets';
import { ProblemListTable } from './components/ProblemListTable';
import { CompanyWiseView } from './components/CompanyWiseView';
import { PatternsMasteryView } from './components/PatternsMasteryView';
import { SqlSheetView, SystemDesignView } from './components/SqlAndSystemDesignViews';
import { PackageWiseDsaView } from './components/PackageWiseDsaView';
import { LoveBabbarPlaylistView } from './components/LoveBabbarPlaylistView';
import { LOVE_BABBAR_PLAYLIST } from './data/loveBabbarPlaylistData';
import { SHRADHA_KHAPRA_PLAYLIST, ROHIT_NEGI_PLAYLIST } from './data/otherPlaylistsData';
import { CommunityView } from './components/CommunityView';
import { HyntsProblemModal } from './components/HyntsProblemModal';
import { CoreSubjectsView } from './components/CoreSubjectsView';
import { ALL_CORE_COURSES } from './data/coreSubjectsData';
import { EDUCATOR_SHEETS, COMMON_DSA_PROBLEMS } from './data/hyntsData';
import { ProblemItem } from './types/hynts';
import { AuthModalMode, useAuth } from './context/AuthContext';
import { AuthModal } from './components/AuthModal';
import { UserProfileMenu } from './components/UserProfileMenu';
import { AdminDashboardView } from './components/AdminDashboardView';
import { getLocalDateKey } from './utils/userStats';

const PROGRESS_STORAGE_KEY = 'algox_user_progress';

export function App() {
  const { user, syncProgress } = useAuth();
  const [showPreloader, setShowPreloader] = useState(true);
  const [mainTab, setMainTab] = useState<MainNavTab>('home');
  const [sidebarView, setSidebarView] = useState<SidebarView>('dashboard');
  const [selectedSheetId, setSelectedSheetId] = useState<string>('strivers-a2z');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('python-cwh');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [selectedProblem, setSelectedProblem] = useState<ProblemItem | null>(null);
  const [isDark, setIsDark] = useState<boolean>(true); // Dark mode default matching screenshots
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('signup');
  const [authModalSubtitle, setAuthModalSubtitle] = useState<string | undefined>(undefined);
  const [pendingAuthTarget, setPendingAuthTarget] = useState<{
    tab: MainNavTab;
    view?: SidebarView;
  } | null>(null);

  // User metrics start strictly at 0 by default
  const [solvedIds, setSolvedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed?.solvedIds)) return new Set(parsed.solvedIds);
      }
    } catch {
      // ignore
    }
    return new Set<string>();
  });

  const [totalAttempts, setTotalAttempts] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed?.totalAttempts === 'number') return parsed.totalAttempts;
      }
    } catch {
      // ignore
    }
    return 0;
  });

  const [successfulAttempts, setSuccessfulAttempts] = useState<number>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed?.successfulAttempts === 'number') return parsed.successfulAttempts;
      }
    } catch {
      // ignore
    }
    return 0;
  });

  const [dailyActivity, setDailyActivity] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.dailyActivity && typeof parsed.dailyActivity === 'object') {
          return parsed.dailyActivity;
        }
      }
    } catch {
      // ignore
    }
    return {};
  });

  const saveLocalProgress = (payload: {
    solvedIds: string[];
    totalAttempts: number;
    successfulAttempts: number;
    dailyActivity: Record<string, number>;
  }) => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
  };

  // Sync state when user logs in, signs up, or logs out
  const prevUserIdRef = React.useRef<string | null>(null);
  useEffect(() => {
    if (user) {
      const nextSolved = Array.isArray(user.solvedIds) ? user.solvedIds : [];
      const nextTotal = typeof user.totalAttempts === 'number' ? user.totalAttempts : 0;
      const nextSuccess = typeof user.successfulAttempts === 'number' ? user.successfulAttempts : 0;
      const nextDaily = user.dailyActivity && typeof user.dailyActivity === 'object' ? user.dailyActivity : {};

      setSolvedIds(new Set(nextSolved));
      setTotalAttempts(nextTotal);
      setSuccessfulAttempts(nextSuccess);
      setDailyActivity(nextDaily);
      saveLocalProgress({
        solvedIds: nextSolved,
        totalAttempts: nextTotal,
        successfulAttempts: nextSuccess,
        dailyActivity: nextDaily,
      });
      prevUserIdRef.current = user.id;
    } else if (prevUserIdRef.current !== null) {
      // User just logged out -> reset metrics cleanly to 0
      setSolvedIds(new Set());
      setTotalAttempts(0);
      setSuccessfulAttempts(0);
      setDailyActivity({});
      try {
        localStorage.removeItem(PROGRESS_STORAGE_KEY);
        localStorage.removeItem('algox_solved_ids');
      } catch {
        // ignore
      }
      prevUserIdRef.current = null;
      if (mainTab === 'community' || (mainTab === 'preparation' && sidebarView !== 'owner-portal')) {
        setMainTab('home');
      }
    }
  }, [user?.id, mainTab, sidebarView]);

  // Apply dark/light class to root HTML
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [isDark]);

  const openAuthModal = (
    mode: AuthModalMode = 'signup',
    targetAfterAuth: { tab: MainNavTab; view?: SidebarView } | null = null,
    subtitle?: string
  ) => {
    setAuthModalMode(mode);
    setPendingAuthTarget(targetAfterAuth);
    setAuthModalSubtitle(subtitle);
    setAuthModalOpen(true);
  };

  const handleTabChange = (tab: MainNavTab) => {
    if ((tab === 'community' || tab === 'preparation') && !user) {
      openAuthModal(
        'login',
        { tab, view: tab === 'preparation' ? 'dashboard' : undefined },
        tab === 'community'
          ? 'Please log in or sign up to access the algox Community.'
          : 'Please log in or sign up to access your Preparation workspace.'
      );
      return;
    }
    setMainTab(tab);
  };

  const handleGetStartedAction = (targetView: SidebarView = 'dashboard') => {
    if (!user) {
      openAuthModal(
        'signup',
        { tab: 'preparation', view: targetView },
        'Create an account or log in to start your Preparation workspace.'
      );
      return;
    }
    setMainTab('preparation');
    setSidebarView(targetView);
  };

  const handleHeroNavigateSection = (section: string) => {
    const sectionMap: Record<string, SidebarView> = {
      'dsa-sheets': 'dsa-sheets',
      'company-wise': 'company-wise',
      'patterns': 'patterns',
      'package-wise': 'package-wise',
      'sql-sheet': 'sql-sheet',
      'system-design': 'system-design',
    };
    const targetView = sectionMap[section] || 'dashboard';
    if (!user) {
      openAuthModal(
        'login',
        { tab: 'preparation', view: targetView },
        'Please log in or sign up to access Preparation sheets and resources.'
      );
      return;
    }
    setMainTab('preparation');
    setSidebarView(targetView);
  };

  const openOwnerPortal = () => {
    setMainTab('preparation');
    setSidebarView('owner-portal');
  };

  const toggleSolved = (problemId: string) => {
    const todayKey = getLocalDateKey();
    const wasSolved = solvedIds.has(problemId);

    const nextSet = new Set(solvedIds);
    if (wasSolved) nextSet.delete(problemId);
    else nextSet.add(problemId);

    const nextSolvedArray = Array.from(nextSet);
    const nextTotal = wasSolved ? Math.max(0, totalAttempts - 1) : totalAttempts + 1;
    const nextSuccess = wasSolved ? Math.max(0, successfulAttempts - 1) : successfulAttempts + 1;

    const nextDaily = { ...dailyActivity };
    if (wasSolved) {
      const updated = Math.max(0, (nextDaily[todayKey] || 0) - 1);
      if (updated === 0) delete nextDaily[todayKey];
      else nextDaily[todayKey] = updated;
    } else {
      nextDaily[todayKey] = (nextDaily[todayKey] || 0) + 1;
    }

    setSolvedIds(nextSet);
    setTotalAttempts(nextTotal);
    setSuccessfulAttempts(nextSuccess);
    setDailyActivity(nextDaily);

    const payload = {
      solvedIds: nextSolvedArray,
      totalAttempts: nextTotal,
      successfulAttempts: nextSuccess,
      dailyActivity: nextDaily,
    };
    saveLocalProgress(payload);
    if (user) {
      syncProgress(payload);
    }
  };

  const recordFailedAttempt = () => {
    const nextTotal = totalAttempts + 1;
    setTotalAttempts(nextTotal);
    const payload = {
      solvedIds: Array.from(solvedIds),
      totalAttempts: nextTotal,
      successfulAttempts,
      dailyActivity,
    };
    saveLocalProgress(payload);
    if (user) {
      syncProgress(payload);
    }
  };

  const handleSelectSheet = (sheetId: string) => {
    setSelectedSheetId(sheetId);
    setSidebarView('sheet-detail');
  };

  const currentSheet = EDUCATOR_SHEETS.find(s => s.id === selectedSheetId) || EDUCATOR_SHEETS[0];

  // Solved count map per sheet
  const solvedCountMap: Record<string, number> = {};
  EDUCATOR_SHEETS.forEach(sheet => {
    solvedCountMap[sheet.id] = sheet.problems.filter(p => solvedIds.has(p.id)).length;
  });

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground antialiased selection:bg-orange-500/30 selection:text-orange-200">
      
      {/* Auto Preloader on Reload / Load */}
      {showPreloader && (
        <Preloader onComplete={() => setShowPreloader(false)} />
      )}

      {/* VIEW: HOME */}
      {(mainTab === 'home' || (!user && (mainTab === 'community' || (mainTab === 'preparation' && sidebarView !== 'owner-portal')))) && (
        <>
          <HyntsNavbar
            activeTab="home"
            onTabChange={handleTabChange}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
            onGetStarted={() => handleGetStartedAction('dsa-sheets')}
            onOpenAuth={(mode) => openAuthModal(mode, null)}
            onOpenOwnerPortal={openOwnerPortal}
          />
          <main className="flex-1">
            <HyntsHero
              onStartPreparation={() => handleGetStartedAction('dashboard')}
              onNavigateSection={handleHeroNavigateSection}
            />
          </main>
        </>
      )}

      {/* VIEW: COMMUNITY */}
      {mainTab === 'community' && user && (
        <>
          <HyntsNavbar
            activeTab="community"
            onTabChange={handleTabChange}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
            onGetStarted={() => handleGetStartedAction('dsa-sheets')}
            onOpenAuth={(mode) => openAuthModal(mode, null)}
            onOpenOwnerPortal={openOwnerPortal}
          />
          <main className="flex-1">
            <CommunityView />
          </main>
        </>
      )}

      {/* VIEW: PREPARATION (Screenshots 3 & 4 Layout) */}
      {mainTab === 'preparation' && (user || sidebarView === 'owner-portal') && (
        <div className="flex h-screen overflow-hidden">
          {/* Left Sidebar */}
          <HyntsSidebar
            currentView={sidebarView}
            selectedSheetId={selectedSheetId}
            selectedCourseId={selectedCourseId}
            onSelectView={(view, sheetId, courseId) => {
              if (sheetId) setSelectedSheetId(sheetId);
              if (courseId) setSelectedCourseId(courseId);
              if (!user && view !== 'owner-portal') {
                openAuthModal(
                  'login',
                  { tab: 'preparation', view },
                  'Please log in or sign up to access your Preparation workspace.'
                );
                return;
              }
              setSidebarView(view);
            }}
            onGoHome={() => setMainTab('home')}
            collapsed={sidebarCollapsed}
          />

          {/* Right Main Column */}
          <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
            
            {/* Top Breadcrumb & User Header matching Screenshot 3 & 4 */}
            <header className="h-16 px-6 border-b border-border/80 flex items-center justify-between bg-surface/40 backdrop-blur-sm shrink-0">
              
              {/* Left: Collapse Sidebar Icon + Breadcrumbs */}
              <div className="flex items-center gap-4 text-xs font-semibold">
                <button
                  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                  className="p-1.5 rounded-lg border border-border/80 bg-surface hover:bg-surface-hover text-muted hover:text-foreground transition-colors cursor-pointer"
                  title="Toggle sidebar"
                >
                  {sidebarCollapsed ? (
                    <PanelLeft className="w-4 h-4" />
                  ) : (
                    <PanelLeftClose className="w-4 h-4" />
                  )}
                </button>

                <div className="flex items-center gap-2 text-muted">
                  <button 
                    onClick={() => setSidebarView('dashboard')}
                    className="hover:text-foreground transition-colors"
                  >
                    Preparation
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-muted/60" />
                  {(sidebarView === 'love-babbar-playlist' || sidebarView === 'dsa-playlists') ? (
                    <>
                      <button 
                        onClick={() => setSidebarView('love-babbar-playlist')}
                        className="hover:text-foreground transition-colors"
                      >
                        DSA Playlists
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-muted/60" />
                      <span className="text-foreground font-bold">
                        Love Babbar Dsa Playlist
                      </span>
                    </>
                  ) : sidebarView === 'shradha-khapra-playlist' ? (
                    <>
                      <button 
                        onClick={() => setSidebarView('shradha-khapra-playlist')}
                        className="hover:text-foreground transition-colors"
                      >
                        DSA Playlists
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-muted/60" />
                      <span className="text-foreground font-bold">
                        Shradha Khapra Dsa Playlist
                      </span>
                    </>
                  ) : sidebarView === 'rohit-negi-playlist' ? (
                    <>
                      <button 
                        onClick={() => setSidebarView('rohit-negi-playlist')}
                        className="hover:text-foreground transition-colors"
                      >
                        DSA Playlists
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-muted/60" />
                      <span className="text-foreground font-bold">
                        Rohit Negi Dsa Playlist
                      </span>
                    </>
                  ) : sidebarView === 'core-subjects' ? (
                    <>
                      <button 
                        onClick={() => setSidebarView('core-subjects')}
                        className="hover:text-foreground transition-colors"
                      >
                        Core Subjects
                      </button>
                      <ChevronRight className="w-3.5 h-3.5 text-muted/60" />
                      <span className="text-foreground font-bold">
                        {ALL_CORE_COURSES.find(c => c.id === selectedCourseId)?.subject || 'Python Programming'}
                      </span>
                    </>
                  ) : (
                    <span className="text-foreground capitalize font-bold">
                      {sidebarView === 'dashboard'
                        ? 'Dashboard'
                        : sidebarView === 'dsa-sheets'
                        ? 'DSA Sheets'
                        : sidebarView === 'sheet-detail'
                        ? currentSheet.title
                        : sidebarView === 'company-wise'
                        ? 'Company Wise DSA'
                        : sidebarView === 'patterns'
                        ? '20 Essential DSA Patterns'
                        : sidebarView === 'package-wise'
                        ? 'Package Wise DSA'
                        : sidebarView === 'sql-sheet'
                        ? 'SQL Sheet'
                        : sidebarView === 'system-design'
                        ? 'System Design Sheet'
                        : sidebarView === 'owner-portal'
                        ? 'Owner Console'
                        : sidebarView.replace(/-/g, ' ')}
                    </span>
                  )}
                </div>
              </div>

              {/* Right: Theme Toggle + User Profile Pill matching Screenshot 3 */}
              <div className="flex items-center gap-3">
                {/* Switch back to landing page */}
                <button
                  onClick={() => setMainTab('home')}
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold text-muted hover:text-foreground hover:bg-surface-hover border border-border/70 transition-colors"
                >
                  Home
                </button>

                {/* Dark/Light Pill Switch matching Screenshot 3 */}
                <button
                  onClick={() => setIsDark(!isDark)}
                  className="h-8 px-2.5 rounded-full flex items-center gap-1.5 border border-border bg-surface text-foreground hover:bg-surface-hover transition-colors"
                  title="Toggle theme"
                >
                  {isDark ? (
                    <Moon className="w-3.5 h-3.5 text-amber-300" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                  )}
                </button>

                {/* User Profile Pill / Login & Signup Controls */}
                <UserProfileMenu
                  compact
                  onOpenAuth={(mode) => openAuthModal(mode, null)}
                  onGoToDashboard={() => setSidebarView('dashboard')}
                  onOpenOwnerPortal={openOwnerPortal}
                />
              </div>

            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto p-6 sm:p-8">
              <div className="max-w-6xl mx-auto">
                
                {/* SUBVIEW 1: Dashboard */}
                {sidebarView === 'dashboard' && (
                  <HyntsDashboard
                    onNavigateToSheets={() => setSidebarView('dsa-sheets')}
                    solvedCount={solvedIds.size}
                    totalAttempts={totalAttempts}
                    successfulAttempts={successfulAttempts}
                    dailyActivity={dailyActivity}
                    userName={user?.name}
                    targetGoal={user?.targetGoal}
                  />
                )}

                {/* SUBVIEW 2: DSA Sheets Overview (Screenshot 4) */}
                {sidebarView === 'dsa-sheets' && (
                  <HyntsDsaSheets
                    onSelectSheet={handleSelectSheet}
                    solvedCountMap={solvedCountMap}
                  />
                )}

                {/* SUBVIEW 3: Specific Educator Sheet Detail (e.g. Striver's A2Z) */}
                {sidebarView === 'sheet-detail' && (
                  <ProblemListTable
                    problems={currentSheet.problems}
                    title={currentSheet.title}
                    subtitle={`Curated by ${currentSheet.educator} — ${currentSheet.tagline}`}
                    solvedIds={solvedIds}
                    onToggleSolved={toggleSolved}
                    onOpenProblem={(p) => setSelectedProblem(p)}
                  />
                )}

                {/* SUBVIEW 4: Company Wise DSA */}
                {sidebarView === 'company-wise' && (
                  <CompanyWiseView
                    onOpenProblem={(p) => setSelectedProblem(p)}
                    solvedIds={solvedIds}
                    onToggleSolved={toggleSolved}
                  />
                )}

                {/* SUBVIEW 5: 20 DSA Patterns */}
                {sidebarView === 'patterns' && (
                  <PatternsMasteryView
                    onOpenProblem={(p) => setSelectedProblem(p)}
                    solvedIds={solvedIds}
                  />
                )}

                {/* SUBVIEW 6: Package Wise DSA */}
                {sidebarView === 'package-wise' && (
                  <PackageWiseDsaView
                    onOpenProblem={(p) => setSelectedProblem(p)}
                  />
                )}

                {/* SUBVIEW 7: SQL Sheet */}
                {sidebarView === 'sql-sheet' && <SqlSheetView />}

                {/* SUBVIEW 8: System Design */}
                {sidebarView === 'system-design' && <SystemDesignView />}

                {/* SUBVIEW 9: Love Babbar DSA Playlist */}
                {(sidebarView === 'love-babbar-playlist' || sidebarView === 'dsa-playlists') && (
                  <LoveBabbarPlaylistView key="love-babbar" playlist={LOVE_BABBAR_PLAYLIST} />
                )}

                {/* SUBVIEW 10: Shradha Khapra DSA Playlist */}
                {sidebarView === 'shradha-khapra-playlist' && (
                  <LoveBabbarPlaylistView key="shradha-khapra" playlist={SHRADHA_KHAPRA_PLAYLIST} />
                )}

                {/* SUBVIEW 11: Rohit Negi DSA Playlist */}
                {sidebarView === 'rohit-negi-playlist' && (
                  <LoveBabbarPlaylistView key="rohit-negi" playlist={ROHIT_NEGI_PLAYLIST} />
                )}

                {/* SUBVIEW 10: Core Subjects View */}
                {sidebarView === 'core-subjects' && (
                  <CoreSubjectsView
                    initialCourseId={selectedCourseId}
                    onSelectCourse={(id) => setSelectedCourseId(id)}
                  />
                )}

                {/* SUBVIEW 11: System Design Playlists & Resources */}
                {(sidebarView === 'system-design-playlists' || sidebarView === 'resources') && (
                  <div className="space-y-6 p-8 rounded-2xl bg-surface border border-border text-center max-w-2xl mx-auto mt-12 animate-fadeIn">
                    <BookOpen className="w-10 h-10 text-orange-500 mx-auto" />
                    <h2 className="text-2xl font-black text-foreground capitalize">
                      {sidebarView.replace(/-/g, ' ')}
                    </h2>
                    <p className="text-sm text-muted">
                      Comprehensive curated syllabus, video playlists, and revision notes mapped for quick retention before your interviews.
                    </p>
                    <div className="pt-4 flex justify-center gap-3">
                      <button
                        onClick={() => setSidebarView('dsa-sheets')}
                        className="px-5 py-2.5 rounded-xl text-xs font-bold bg-foreground text-background hover:opacity-90"
                      >
                        Explore DSA Sheets
                      </button>
                    </div>
                  </div>
                )}

                {/* SUBVIEW 12: Site Owner / Admin Console */}
                {sidebarView === 'owner-portal' && <AdminDashboardView />}

              </div>
            </main>

          </div>
        </div>
      )}

      {/* Problem Modal */}
      {selectedProblem && (
        <HyntsProblemModal
          problem={selectedProblem}
          isSolved={solvedIds.has(selectedProblem.id)}
          onToggleSolved={() => toggleSolved(selectedProblem.id)}
          onRecordAttempt={recordFailedAttempt}
          onClose={() => setSelectedProblem(null)}
        />
      )}

      {/* Login & Signup Modal */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        subtitle={authModalSubtitle}
        onClose={() => {
          setAuthModalOpen(false);
          setPendingAuthTarget(null);
          setAuthModalSubtitle(undefined);
        }}
        onSuccess={() => {
          if (pendingAuthTarget) {
            setMainTab(pendingAuthTarget.tab);
            if (pendingAuthTarget.view) {
              setSidebarView(pendingAuthTarget.view);
            }
            setPendingAuthTarget(null);
          }
          setAuthModalSubtitle(undefined);
        }}
      />

    </div>
  );
}

export default App;
