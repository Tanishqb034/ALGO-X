import React from 'react';
import { Home, LayoutGrid, Users, Sun, Moon, ChevronRight, Shield, Lock } from 'lucide-react';
import { HyntsLogo } from './HyntsLogo';
import { AuthModalMode, useAuth } from '../context/AuthContext';
import { UserProfileMenu } from './UserProfileMenu';

export type MainNavTab = 'home' | 'preparation' | 'community';

interface HyntsNavbarProps {
  activeTab: MainNavTab;
  onTabChange: (tab: MainNavTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onGetStarted: () => void;
  onOpenAuth: (mode: AuthModalMode) => void;
  onOpenOwnerPortal?: () => void;
}

export const HyntsNavbar: React.FC<HyntsNavbarProps> = ({
  activeTab,
  onTabChange,
  isDark,
  onToggleTheme,
  onGetStarted,
  onOpenAuth,
  onOpenOwnerPortal,
}) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/85 border-b border-border/60 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => onTabChange('home')}
          className="flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90 focus:outline-none"
        >
          <HyntsLogo size="md" />
        </button>

        {/* Center Navigation Pill */}
        <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-full bg-surface/60 border border-border/50 shadow-xs">
          <button
            onClick={() => onTabChange('home')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeTab === 'home'
                ? 'bg-foreground text-background shadow-xs'
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button
            onClick={() => onTabChange('preparation')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'preparation'
                ? 'bg-foreground text-background shadow-xs'
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            <span>Preparation</span>
            {!user && <Lock className="w-3 h-3 opacity-60" />}
          </button>

          <button
            onClick={() => onTabChange('community')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'community'
                ? 'bg-foreground text-background shadow-xs'
                : 'text-muted hover:text-foreground hover:bg-surface-hover'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Community</span>
            {!user && <Lock className="w-3 h-3 opacity-60" />}
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border border-border bg-surface text-foreground hover:bg-surface-hover transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Owner Console Quick Access */}
          {onOpenOwnerPortal && (
            <button
              onClick={onOpenOwnerPortal}
              aria-label="Owner Console"
              title="Owner Console"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border border-border bg-surface text-muted hover:text-orange-400 hover:bg-surface-hover transition-colors cursor-pointer"
            >
              <Shield className="w-4 h-4" />
            </button>
          )}

          {/* Auth / Profile Menu */}
          <UserProfileMenu
            onOpenAuth={onOpenAuth}
            onGoToDashboard={() => onTabChange('preparation')}
            onOpenOwnerPortal={onOpenOwnerPortal}
          />

          {/* Orange Get Started CTA */}
          <button
            onClick={onGetStarted}
            className="flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-orange-600 hover:bg-orange-500 text-white shadow-md shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
          >
            <span>{user ? 'Workspace' : 'Get Started'}</span>
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </header>
  );
};
