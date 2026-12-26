import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Shield,
  Users,
  CheckCircle2,
  Activity,
  Award,
  Search,
  RefreshCw,
  Download,
  UserPlus,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Trash2,
  RotateCcw,
  Ban,
  Check,
  X,
  AlertCircle,
  Loader2,
  Flame,
  Target,
  Calendar,
  ChevronRight,
} from 'lucide-react';
import { AuthUser, useAuth } from '../context/AuthContext';
import { computeUserStats, getLocalDateKey } from '../utils/userStats';
import { apiFetch, parseApiResponse } from '../utils/api';

interface AdminStatus {
  claimed: boolean;
  usingEnvSecret: boolean;
  isAuthenticated: boolean;
  ownerEmail?: string;
}

interface AdminSummary {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  totalSolvedPlatformWide: number;
  activeTodayCount: number;
}

const TARGET_GOALS = [
  'SDE-1 / Product Companies',
  'FAANG & Top Product (30–60+ LPA)',
  'Campus Placement Prep',
  'Service to Product Switch',
  'Data Engineering & ML Roles',
];

function sanitizeCsvCell(value: string | number): string {
  const str = String(value ?? '');
  const escaped = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${escaped.replace(/"/g, '""')}"`;
}

export const AdminDashboardView: React.FC = () => {
  const { adminToken, ownerEmail, setOwnerSession, clearOwnerSession } = useAuth();

  const [statusLoading, setStatusLoading] = useState(true);
  const [adminStatus, setAdminStatus] = useState<AdminStatus | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Claim / Login form state
  const [claimEmail, setClaimEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // User data state
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [summary, setSummary] = useState<AdminSummary>({
    totalUsers: 0,
    activeUsers: 0,
    suspendedUsers: 0,
    totalSolvedPlatformWide: 0,
    activeTodayCount: 0,
  });
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState<string | null>(null);

  // Filters & sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended'>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'solved' | 'accuracy' | 'recent' | 'newest'>('rating');

  // Selected user inspector modal
  const [inspectedUserId, setInspectedUserId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editGoal, setEditGoal] = useState('');
  const [actionBusy, setActionBusy] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Add user modal
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserGoal, setNewUserGoal] = useState(TARGET_GOALS[0]);
  const [addUserError, setAddUserError] = useState<string | null>(null);

  const checkAdminStatus = useCallback(async () => {
    setStatusLoading(true);
    setStatusError(null);
    try {
      const headers: Record<string, string> = {};
      if (adminToken) headers.Authorization = `Bearer ${adminToken}`;
      const res = await apiFetch('/api/admin/status', { headers });
      const data = await parseApiResponse(res);
      if (!res.ok) {
        throw new Error(data?.error || 'Unable to verify owner console status.');
      }
      setAdminStatus(data);
      if (adminToken && !data.isAuthenticated) {
        clearOwnerSession();
      }
    } catch (err: any) {
      setStatusError(err?.message || 'Unable to connect to the backend API.');
      setAdminStatus(null);
    } finally {
      setStatusLoading(false);
    }
  }, [adminToken, clearOwnerSession]);

  useEffect(() => {
    checkAdminStatus();
  }, [checkAdminStatus]);

  const fetchAllUsers = useCallback(async () => {
    if (!adminToken) return;
    setLoadingUsers(true);
    setUsersError(null);
    try {
      const res = await apiFetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await parseApiResponse(res);
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          clearOwnerSession();
        }
        throw new Error(data?.error || 'Failed to load user records.');
      }
      setUsers(Array.isArray(data.users) ? data.users : []);
      if (data.summary) setSummary(data.summary);
    } catch (err: any) {
      setUsersError(err?.message || 'Unable to fetch users.');
    } finally {
      setLoadingUsers(false);
    }
  }, [adminToken, clearOwnerSession]);

  useEffect(() => {
    if (!adminToken) return;
    fetchAllUsers();
    const timer = window.setInterval(() => {
      fetchAllUsers();
    }, 20000);
    return () => window.clearInterval(timer);
  }, [adminToken, fetchAllUsers]);

  const handleClaimOwner = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!claimEmail.trim()) {
      setAuthError('Please enter the site owner email address.');
      return;
    }
    if (passcode.length < 6) {
      setAuthError('Owner passcode must be at least 6 characters long.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await apiFetch('/api/admin/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ownerEmail: claimEmail.trim(), passcode }),
      });
      const data = await parseApiResponse(res);
      if (!res.ok) {
        throw new Error(data?.error || 'Failed to claim owner access.');
      }
      setOwnerSession(data.token, data.ownerEmail);
      setPasscode('');
      setConfirmPasscode('');
    } catch (err: any) {
      setAuthError(err?.message || 'Unable to claim owner access.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleOwnerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passcode) {
      setAuthError('Please enter your owner passcode.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const res = await apiFetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passcode,
          ownerEmail: claimEmail.trim() || undefined,
        }),
      });
      const data = await parseApiResponse(res);
      if (!res.ok) {
        throw new Error(data?.error || 'Invalid owner passcode.');
      }
      setOwnerSession(data.token, data.ownerEmail);
      setPasscode('');
    } catch (err: any) {
      setAuthError(err?.message || 'Owner login failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  // Enrich every user with computed stats
  const enrichedUsers = useMemo(() => {
    return users.map((u) => {
      const stats = computeUserStats({
        solvedCount: u.solvedIds?.length || 0,
        totalAttempts: u.totalAttempts || 0,
        successfulAttempts: u.successfulAttempts || 0,
        dailyActivity: u.dailyActivity || {},
      });
      return { user: u, stats };
    });
  }, [users]);

  const platformAverages = useMemo(() => {
    if (enrichedUsers.length === 0) {
      return { avgAccuracy: 0, avgRating: 0 };
    }
    const totalAcc = enrichedUsers.reduce((acc, item) => acc + item.stats.accuracy, 0);
    const totalRating = enrichedUsers.reduce((acc, item) => acc + item.stats.rating, 0);
    return {
      avgAccuracy: Math.round((totalAcc / enrichedUsers.length) * 10) / 10,
      avgRating: Math.round(totalRating / enrichedUsers.length),
    };
  }, [enrichedUsers]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedUsers
      .filter(({ user }) => {
        if (statusFilter !== 'all' && (user.status || 'active') !== statusFilter) {
          return false;
        }
        if (!q) return true;
        return (
          user.name.toLowerCase().includes(q) ||
          user.email.toLowerCase().includes(q) ||
          user.targetGoal.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.stats.rating - a.stats.rating;
        if (sortBy === 'solved') return b.stats.totalSolved - a.stats.totalSolved;
        if (sortBy === 'accuracy') return b.stats.accuracy - a.stats.accuracy;
        if (sortBy === 'recent') {
          return new Date(b.user.lastLoginAt || b.user.createdAt).getTime() -
            new Date(a.user.lastLoginAt || a.user.createdAt).getTime();
        }
        return new Date(b.user.createdAt).getTime() - new Date(a.user.createdAt).getTime();
      });
  }, [enrichedUsers, searchQuery, statusFilter, sortBy]);

  const inspectedEntry = useMemo(
    () => enrichedUsers.find((e) => e.user.id === inspectedUserId) || null,
    [enrichedUsers, inspectedUserId]
  );

  useEffect(() => {
    if (inspectedEntry) {
      setEditName(inspectedEntry.user.name);
      setEditGoal(inspectedEntry.user.targetGoal);
      setConfirmDeleteId(null);
      setConfirmResetId(null);
      setActionFeedback(null);
    }
  }, [inspectedEntry?.user.id]);

  const handleUpdateUser = async (userId: string, patch: { name?: string; targetGoal?: string; status?: 'active' | 'suspended' }) => {
    if (!adminToken) return;
    setActionBusy(true);
    setActionFeedback(null);
    try {
      const res = await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(patch),
      });
      const data = await parseApiResponse(res);
      if (!res.ok) throw new Error(data?.error || 'Update failed.');
      setUsers((prev) => prev.map((u) => (u.id === userId ? data.user : u)));
      setActionFeedback('User account updated.');
      fetchAllUsers();
    } catch (err: any) {
      setActionFeedback(err?.message || 'Failed to update user.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleResetUserProgress = async (userId: string) => {
    if (!adminToken) return;
    setActionBusy(true);
    setActionFeedback(null);
    try {
      const res = await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}/reset`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await parseApiResponse(res);
      if (!res.ok) throw new Error(data?.error || 'Reset failed.');
      setUsers((prev) => prev.map((u) => (u.id === userId ? data.user : u)));
      setConfirmResetId(null);
      setActionFeedback('User progress and rating reset to 0.');
      fetchAllUsers();
    } catch (err: any) {
      setActionFeedback(err?.message || 'Failed to reset user.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!adminToken) return;
    setActionBusy(true);
    try {
      const res = await apiFetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await parseApiResponse(res);
      if (!res.ok) throw new Error(data?.error || 'Delete failed.');
      setUsers((prev) => prev.filter((u) => u.id !== userId));
      setInspectedUserId(null);
      setConfirmDeleteId(null);
      fetchAllUsers();
    } catch (err: any) {
      setActionFeedback(err?.message || 'Failed to delete user.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setAddUserError(null);
    setActionBusy(true);
    try {
      const res = await apiFetch('/api/admin/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          name: newUserName.trim(),
          email: newUserEmail.trim(),
          password: newUserPassword,
          targetGoal: newUserGoal,
        }),
      });
      const data = await parseApiResponse(res);
      if (!res.ok) throw new Error(data?.error || 'Could not create user.');
      setNewUserName('');
      setNewUserEmail('');
      setNewUserPassword('');
      setAddUserOpen(false);
      fetchAllUsers();
    } catch (err: any) {
      setAddUserError(err?.message || 'Failed to create user.');
    } finally {
      setActionBusy(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Name',
      'Email',
      'Status',
      'Target Goal',
      'Total Solved',
      'Accuracy (%)',
      'Rating',
      'Rank Tier',
      'Current Streak',
      'Max Streak',
      'Active Days',
      'Joined At',
      'Last Login',
    ];
    const rows = filteredUsers.map(({ user, stats }) => [
      sanitizeCsvCell(user.name),
      sanitizeCsvCell(user.email),
      sanitizeCsvCell(user.status || 'active'),
      sanitizeCsvCell(user.targetGoal),
      sanitizeCsvCell(stats.totalSolved),
      sanitizeCsvCell(stats.accuracy),
      sanitizeCsvCell(stats.rating),
      sanitizeCsvCell(stats.rankTier),
      sanitizeCsvCell(stats.currentStreak),
      sanitizeCsvCell(stats.maxStreak),
      sanitizeCsvCell(stats.activeDays),
      sanitizeCsvCell(user.createdAt),
      sanitizeCsvCell(user.lastLoginAt || user.createdAt),
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `algox-users-${getLocalDateKey()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (statusLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin text-orange-500" />
      </div>
    );
  }

  // Gate: First-run owner claim OR owner sign-in
  if (!adminToken) {
    const needsFirstRunClaim = adminStatus && !adminStatus.claimed && !adminStatus.usingEnvSecret;

    return (
      <div className="max-w-md mx-auto mt-8 sm:mt-12 animate-fadeIn">
        <div className="rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden">
          <div className="h-1 w-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500" />
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500">
                <Shield className="w-5 h-5" />
              </div>
              <h1 className="text-2xl font-black tracking-tight text-foreground pt-1">
                {needsFirstRunClaim ? 'Claim Site Owner Access' : 'Site Owner Console'}
              </h1>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {needsFirstRunClaim
                  ? 'Set your private owner passcode once to lock admin controls and track all registered users.'
                  : 'Enter your site owner passcode to view, track, and manage every user on algox.'}
              </p>
            </div>

            {statusError && (
              <div className="space-y-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{statusError}</span>
                </div>
                <button
                  type="button"
                  onClick={checkAdminStatus}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-semibold cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry Connection</span>
                </button>
              </div>
            )}

            {authError && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={needsFirstRunClaim ? handleClaimOwner : handleOwnerLogin} className="space-y-4">
              {(needsFirstRunClaim || adminStatus?.usingEnvSecret) && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-muted" htmlFor="owner-email">
                    Owner Email {adminStatus?.usingEnvSecret ? '(Optional)' : ''}
                  </label>
                  <input
                    id="owner-email"
                    type="email"
                    required={Boolean(needsFirstRunClaim)}
                    value={claimEmail}
                    onChange={(e) => setClaimEmail(e.target.value)}
                    placeholder="owner@yourdomain.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-muted" htmlFor="owner-passcode">
                  {needsFirstRunClaim ? 'Create Owner Passcode (min 6 chars)' : 'Owner Passcode'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="owner-passcode"
                    type={showPasscode ? 'text' : 'password'}
                    required
                    minLength={needsFirstRunClaim ? 6 : 1}
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder={needsFirstRunClaim ? 'Minimum 6 characters' : 'Enter owner passcode'}
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-orange-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((prev) => !prev)}
                    aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground cursor-pointer"
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {needsFirstRunClaim && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-muted" htmlFor="owner-confirm">
                    Confirm Owner Passcode
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="owner-confirm"
                      type={showPasscode ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={confirmPasscode}
                      onChange={(e) => setConfirmPasscode(e.target.value)}
                      placeholder="Re-enter owner passcode"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold bg-orange-600 hover:bg-orange-500 disabled:opacity-60 text-white shadow-md shadow-orange-500/20 transition-all cursor-pointer"
              >
                {authSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    <span>{needsFirstRunClaim ? 'Claim Owner Access' : 'Unlock Owner Console'}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7 animate-fadeIn pb-16">
      {/* Top Owner Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Shield className="w-3.5 h-3.5" />
            <span>Site Owner Console</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-foreground">
            User Tracking & Management
          </h1>
          <p className="text-sm text-muted mt-1">
            Signed in as <span className="text-foreground font-semibold">{ownerEmail || 'Site Owner'}</span>. Monitor daily activity, accuracy, ratings, and account status across every user.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={fetchAllUsers}
            disabled={loadingUsers}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-surface hover:bg-surface-hover text-foreground border border-border transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingUsers ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredUsers.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-surface hover:bg-surface-hover disabled:opacity-50 text-foreground border border-border transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setAddUserError(null);
              setAddUserOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white shadow-sm transition-colors cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Add User</span>
          </button>

          <button
            type="button"
            onClick={clearOwnerSession}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-surface hover:bg-red-500/10 text-red-400 border border-border transition-colors cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between text-muted mb-2">
            <span className="text-xs font-semibold uppercase">Registered Users</span>
            <Users className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{summary.totalUsers}</div>
          <div className="text-xs text-muted mt-1">
            {summary.activeUsers} active • {summary.suspendedUsers} suspended
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between text-muted mb-2">
            <span className="text-xs font-semibold uppercase">Active Today</span>
            <Activity className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{summary.activeTodayCount}</div>
          <div className="text-xs text-muted mt-1">Users who solved problems today</div>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between text-muted mb-2">
            <span className="text-xs font-semibold uppercase">Platform Solves</span>
            <CheckCircle2 className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{summary.totalSolvedPlatformWide}</div>
          <div className="text-xs text-muted mt-1">Cumulative problems completed</div>
        </div>

        <div className="p-5 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between text-muted mb-2">
            <span className="text-xs font-semibold uppercase">Avg Rating / Accuracy</span>
            <Award className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-black text-foreground">
            {platformAverages.avgRating} <span className="text-sm font-semibold text-muted">/ {platformAverages.avgAccuracy}%</span>
          </div>
          <div className="text-xs text-muted mt-1">Mean user rating & acceptance</div>
        </div>
      </div>

      {usersError && (
        <div className="flex items-center gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{usersError}</span>
        </div>
      )}

      {/* Search, Filter & Sort Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 rounded-2xl bg-surface border border-border">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users by name, email, or goal..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-background border border-border text-xs text-foreground placeholder:text-muted focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex p-1 rounded-xl bg-background border border-border">
            {(['all', 'active', 'suspended'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  statusFilter === status
                    ? 'bg-foreground text-background'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            aria-label="Sort users"
            className="px-3 py-2 rounded-xl bg-background border border-border text-xs font-semibold text-foreground focus:outline-none focus:border-orange-500 cursor-pointer"
          >
            <option value="rating">Sort: Highest Rating</option>
            <option value="solved">Sort: Most Solved</option>
            <option value="accuracy">Sort: Best Accuracy</option>
            <option value="recent">Sort: Recently Active</option>
            <option value="newest">Sort: Newest Joined</option>
          </select>
        </div>
      </div>

      {/* Users Tracking Table */}
      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background/60 text-[11px] font-bold uppercase tracking-wider text-muted">
                <th className="py-3.5 px-5">User</th>
                <th className="py-3.5 px-4">Goal</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Solved</th>
                <th className="py-3.5 px-4">Accuracy</th>
                <th className="py-3.5 px-4">Rating</th>
                <th className="py-3.5 px-4">Streak</th>
                <th className="py-3.5 px-4">Last Login</th>
                <th className="py-3.5 px-5 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 text-xs">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-14 text-center text-muted">
                    {users.length === 0
                      ? 'No users have signed up yet. Share your app or click Add User to create an account.'
                      : 'No users matched your current search or filter.'}
                  </td>
                </tr>
              ) : (
                filteredUsers.map(({ user, stats }) => {
                  const initial = user.name.trim().charAt(0).toUpperCase() || 'U';
                  const isSuspended = user.status === 'suspended';
                  const lastLoginStr = user.lastLoginAt
                    ? new Date(user.lastLoginAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                      })
                    : '—';

                  return (
                    <tr
                      key={user.id}
                      onClick={() => setInspectedUserId(user.id)}
                      className="hover:bg-surface-hover/70 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-orange-600/90 text-white font-bold text-xs flex items-center justify-center shrink-0">
                            {initial}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-foreground truncate">{user.name}</div>
                            <div className="text-[11px] text-muted truncate">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-muted max-w-[180px] truncate">
                        {user.targetGoal}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                            isSuspended
                              ? 'bg-red-500/10 text-red-400 border-red-500/30'
                              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          }`}
                        >
                          {isSuspended ? 'Suspended' : 'Active'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-foreground">
                        {stats.totalSolved}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-foreground">
                        {stats.accuracy}%
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-mono font-bold text-foreground">{stats.rating}</div>
                        <div className="text-[10px] text-orange-400 font-semibold">{stats.rankTier}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                          <Flame className={`w-3.5 h-3.5 ${stats.currentStreak > 0 ? 'text-orange-500 fill-orange-500' : 'text-muted'}`} />
                          {stats.currentStreak}d
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-muted">{lastLoginStr}</td>
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInspectedUserId(user.id);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-background border border-border text-xs font-semibold text-foreground hover:border-orange-500 transition-colors cursor-pointer"
                        >
                          <span>Inspect</span>
                          <ChevronRight className="w-3.5 h-3.5 text-muted" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Inspector Modal */}
      {inspectedEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setInspectedUserId(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-surface border border-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-border flex items-center justify-between sticky top-0 bg-surface z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-600 text-white font-black text-sm flex items-center justify-center">
                  {inspectedEntry.user.name.trim().charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{inspectedEntry.user.name}</h3>
                  <p className="text-xs text-muted">{inspectedEntry.user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInspectedUserId(null)}
                className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-hover cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {actionFeedback && (
                <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold">
                  {actionFeedback}
                </div>
              )}

              {/* User Live Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-background border border-border">
                  <div className="text-[11px] text-muted font-semibold uppercase">Solved</div>
                  <div className="text-xl font-black text-foreground mt-1">
                    {inspectedEntry.stats.totalSolved}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-background border border-border">
                  <div className="text-[11px] text-muted font-semibold uppercase">Accuracy</div>
                  <div className="text-xl font-black text-foreground mt-1">
                    {inspectedEntry.stats.accuracy}%
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-background border border-border">
                  <div className="text-[11px] text-muted font-semibold uppercase">Rating</div>
                  <div className="text-xl font-black text-orange-400 mt-1">
                    {inspectedEntry.stats.rating}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-background border border-border">
                  <div className="text-[11px] text-muted font-semibold uppercase">Streak</div>
                  <div className="text-xl font-black text-foreground mt-1">
                    {inspectedEntry.stats.currentStreak}d <span className="text-xs font-normal text-muted">/ {inspectedEntry.stats.maxStreak}d max</span>
                  </div>
                </div>
              </div>

              {/* Daily Activity History */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                  <Calendar className="w-3.5 h-3.5 text-orange-500" />
                  <span>Daily Activity Log</span>
                </div>
                {Object.keys(inspectedEntry.user.dailyActivity || {}).length === 0 ? (
                  <div className="p-4 rounded-xl bg-background border border-border text-xs text-muted">
                    No daily problem-solving activity recorded yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-40 overflow-y-auto pr-1">
                    {Object.entries(inspectedEntry.user.dailyActivity)
                      .sort((a, b) => b[0].localeCompare(a[0]))
                      .map(([dateKey, count]) => (
                        <div
                          key={dateKey}
                          className="flex items-center justify-between px-3 py-2 rounded-lg bg-background border border-border text-xs"
                        >
                          <span className="text-muted font-mono">{dateKey}</span>
                          <span className="font-bold text-orange-400">{count} solved</span>
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Solved Problem IDs */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-muted">
                  Solved Problems ({inspectedEntry.user.solvedIds.length})
                </div>
                {inspectedEntry.user.solvedIds.length === 0 ? (
                  <div className="p-4 rounded-xl bg-background border border-border text-xs text-muted">
                    0 problems solved so far.
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-3 rounded-xl bg-background border border-border">
                    {inspectedEntry.user.solvedIds.map((pid) => (
                      <span
                        key={pid}
                        className="px-2 py-0.5 rounded-md bg-surface border border-border text-[11px] font-mono text-foreground"
                      >
                        {pid}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Edit User Details */}
              <div className="p-4 rounded-xl bg-background border border-border space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-orange-500" />
                  <span>Edit Account Details</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Full Name"
                    className="px-3 py-2 rounded-lg bg-surface border border-border text-xs text-foreground focus:outline-none focus:border-orange-500"
                  />
                  <select
                    value={editGoal}
                    onChange={(e) => setEditGoal(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-surface border border-border text-xs text-foreground focus:outline-none focus:border-orange-500"
                  >
                    {TARGET_GOALS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                    {!TARGET_GOALS.includes(editGoal) && editGoal && (
                      <option value={editGoal}>{editGoal}</option>
                    )}
                  </select>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() =>
                      handleUpdateUser(inspectedEntry.user.id, {
                        name: editName.trim(),
                        targetGoal: editGoal,
                      })
                    }
                    className="px-4 py-1.5 rounded-lg text-xs font-bold bg-foreground text-background hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>

              {/* Owner Moderation Actions */}
              <div className="pt-2 border-t border-border flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Suspend / Reactivate */}
                  <button
                    type="button"
                    disabled={actionBusy}
                    onClick={() =>
                      handleUpdateUser(inspectedEntry.user.id, {
                        status: inspectedEntry.user.status === 'suspended' ? 'active' : 'suspended',
                      })
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      inspectedEntry.user.status === 'suspended'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20'
                    }`}
                  >
                    {inspectedEntry.user.status === 'suspended' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Reactivate User</span>
                      </>
                    ) : (
                      <>
                        <Ban className="w-3.5 h-3.5" />
                        <span>Suspend User</span>
                      </>
                    )}
                  </button>

                  {/* Reset Progress */}
                  {confirmResetId === inspectedEntry.user.id ? (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={actionBusy}
                        onClick={() => handleResetUserProgress(inspectedEntry.user.id)}
                        className="px-3 py-2 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-500 cursor-pointer"
                      >
                        Confirm Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmResetId(null)}
                        className="px-2.5 py-2 rounded-xl text-xs font-semibold bg-background border border-border text-muted cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmResetId(inspectedEntry.user.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-background hover:bg-surface-hover text-muted hover:text-foreground border border-border cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Stats</span>
                    </button>
                  )}
                </div>

                {/* Delete Account */}
                {confirmDeleteId === inspectedEntry.user.id ? (
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={actionBusy}
                      onClick={() => handleDeleteUser(inspectedEntry.user.id)}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-red-600 text-white hover:bg-red-500 cursor-pointer"
                    >
                      Confirm Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2.5 py-2 rounded-xl text-xs font-semibold bg-background border border-border text-muted cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(inspectedEntry.user.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete User</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {addUserOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setAddUserOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground">Create User Account</h3>
              <button
                type="button"
                onClick={() => setAddUserOpen(false)}
                className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-surface-hover cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateUser} className="p-6 space-y-4">
              {addUserError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                  {addUserError}
                </div>
              )}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted">Full Name</label>
                <input
                  type="text"
                  required
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  placeholder="e.g. Priya Verma"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted">Email Address</label>
                <input
                  type="email"
                  required
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  placeholder="priya@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted">Temporary Password (min 6 chars)</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newUserPassword}
                  onChange={(e) => setNewUserPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted">Target Goal</label>
                <select
                  value={newUserGoal}
                  onChange={(e) => setNewUserGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:border-orange-500"
                >
                  {TARGET_GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={actionBusy}
                className="w-full py-2.5 rounded-xl text-sm font-bold bg-orange-600 hover:bg-orange-500 disabled:opacity-60 text-white cursor-pointer"
              >
                {actionBusy ? 'Creating...' : 'Create User'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
