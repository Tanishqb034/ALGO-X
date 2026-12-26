import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, LogOut, LayoutDashboard, Target, Mail, Shield } from 'lucide-react';
import { AuthModalMode, useAuth } from '../context/AuthContext';

interface UserProfileMenuProps {
  onOpenAuth: (mode: AuthModalMode) => void;
  onGoToDashboard?: () => void;
  onOpenOwnerPortal?: () => void;
  compact?: boolean;
}

export const UserProfileMenu: React.FC<UserProfileMenuProps> = ({
  onOpenAuth,
  onGoToDashboard,
  onOpenOwnerPortal,
  compact = false,
}) => {
  const { user, logout, isAuthLoading } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  if (isAuthLoading) {
    return (
      <div className="h-9 w-24 rounded-full bg-surface border border-border/60 animate-pulse" />
    );
  }

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpenAuth('login')}
          className={`rounded-full font-semibold text-foreground hover:bg-surface-hover border border-border bg-surface transition-colors cursor-pointer ${
            compact ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2 text-sm'
          }`}
        >
          Log in
        </button>
        {compact && (
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-orange-600 hover:bg-orange-500 text-white shadow-sm transition-colors cursor-pointer"
          >
            Sign up
          </button>
        )}
      </div>
    );
  }

  const initial = user.name.trim().charAt(0).toUpperCase() || 'U';
  const firstName = user.name.trim().split(/\s+/)[0] || user.name;

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface border border-border/80 shadow-xs cursor-pointer hover:bg-surface-hover transition-colors"
      >
        <div className="w-6 h-6 rounded-full bg-orange-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
          {initial}
        </div>
        <span className="text-xs font-bold text-foreground max-w-[110px] truncate">
          {firstName}
        </span>
        <ChevronDown className={`w-3.5 h-3.5 text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden z-50 animate-fadeIn">
          <div className="p-4 border-b border-border/80 space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-orange-600 text-white font-black text-sm flex items-center justify-center shrink-0">
                {initial}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-foreground truncate">{user.name}</div>
                <div className="flex items-center gap-1 text-[11px] text-muted truncate">
                  <Mail className="w-3 h-3 shrink-0" />
                  <span className="truncate">{user.email}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-background border border-border/80 text-[11px] text-muted">
              <Target className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              <span className="truncate">{user.targetGoal}</span>
            </div>
          </div>

          <div className="p-1.5 space-y-0.5">
            {onGoToDashboard && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onGoToDashboard();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-foreground hover:bg-surface-hover transition-colors cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4 text-muted" />
                <span>Preparation Dashboard</span>
              </button>
            )}

            {onOpenOwnerPortal && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenOwnerPortal();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-foreground hover:bg-surface-hover transition-colors cursor-pointer"
              >
                <Shield className="w-4 h-4 text-orange-400" />
                <span>Owner Console</span>
              </button>
            )}

            <button
              type="button"
              onClick={async () => {
                setOpen(false);
                await logout();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
