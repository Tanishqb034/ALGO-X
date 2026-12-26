import express from 'express';
import crypto from 'crypto';
import { GoogleGenAI } from '@google/genai';

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  targetGoal: string;
  status?: 'active' | 'suspended';
  solvedIds: string[];
  totalAttempts: number;
  successfulAttempts: number;
  dailyActivity: Record<string, number>;
  createdAt: string;
  lastLoginAt: string;
}

export interface StoredAdminConfig {
  ownerEmail: string;
  passcodeHash: string;
  claimedAt: string;
}

export interface TokenPayload {
  sub: string;
  email: string;
  role: 'user' | 'owner';
  exp: number;
}

export interface StorageAdapter {
  readUsers(): Promise<StoredUser[]>;
  writeUsers(users: StoredUser[]): Promise<void>;
  readAdminConfig(): Promise<StoredAdminConfig | null>;
  claimAdminConfig(config: StoredAdminConfig): Promise<'claimed' | 'exists'>;
  saveSession?: (tokenHash: string, payload: TokenPayload) => Promise<void>;
  lookupSession?: (tokenHash: string) => Promise<TokenPayload | null>;
  deleteSession?: (tokenHash: string) => Promise<void>;
  deleteUser?: (id: string) => Promise<void>;
  diagnose?: () => Promise<{ backend: string; ok: boolean; error?: string }>;
}

const MODEL_NAME = 'gemini-3.8-flash';

function getSessionSecret(): string {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16) {
    return process.env.SESSION_SECRET;
  }
  return crypto.randomBytes(32).toString('hex');
}

const SESSION_SECRET = getSessionSecret();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuffer = Buffer.from(keyHex, 'hex');
  const derivedBuffer = crypto.scryptSync(password, salt, 64);
  if (keyBuffer.length !== derivedBuffer.length) return false;
  return crypto.timingSafeEqual(keyBuffer, derivedBuffer);
}

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token, 'utf8').digest('hex');
}

function signTokenPayload(payload: TokenPayload): string {
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifyHmacToken(token: string): TokenPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encodedPayload, providedSig] = parts;
    const expectedSig = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(encodedPayload)
      .digest('base64url');
    const providedBuf = Buffer.from(providedSig, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (providedBuf.length !== expectedBuf.length) return null;
    if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as TokenPayload;
    if (!payload.sub || !payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function extractBearerToken(req: express.Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

function verifyEnvPasscode(inputPasscode: string, envPasscode: string): boolean {
  const inputDigest = crypto.createHash('sha256').update(inputPasscode, 'utf8').digest();
  const envDigest = crypto.createHash('sha256').update(envPasscode, 'utf8').digest();
  return crypto.timingSafeEqual(inputDigest, envDigest);
}

export function sanitizeUser(user: StoredUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    targetGoal: user.targetGoal,
    status: user.status === 'suspended' ? 'suspended' : 'active',
    solvedIds: Array.isArray(user.solvedIds) ? user.solvedIds : [],
    totalAttempts: typeof user.totalAttempts === 'number' ? user.totalAttempts : 0,
    successfulAttempts: typeof user.successfulAttempts === 'number' ? user.successfulAttempts : 0,
    dailyActivity: user.dailyActivity && typeof user.dailyActivity === 'object' ? user.dailyActivity : {},
    createdAt: user.createdAt,
    lastLoginAt: user.lastLoginAt || user.createdAt,
  };
}

function getAllowedOrigins(): Set<string> {
  const raw = process.env.ALLOWED_ORIGINS || '';
  const origins = raw
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return new Set(origins);
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function createExpressApp(storage: StorageAdapter): express.Express {
  const app = express();

  app.use(express.json({ limit: '10mb' }));

  // Normalize Netlify Functions rewrite prefix if present
  app.use((req, _res, next) => {
    if (req.url.startsWith('/.netlify/functions/api')) {
      req.url = '/api' + req.url.slice('/.netlify/functions/api'.length);
    }
    next();
  });

  // Strict origin-allowlist CORS when ALLOWED_ORIGINS is configured (never wildcard '*')
  app.use((req, res, next) => {
    const requestOrigin = typeof req.headers.origin === 'string'
      ? req.headers.origin.trim().replace(/\/+$/, '')
      : '';
    if (requestOrigin) {
      const allowed = getAllowedOrigins();
      if (allowed.has(requestOrigin)) {
        res.setHeader('Access-Control-Allow-Origin', requestOrigin);
        res.setHeader('Vary', 'Origin');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      }
    }
    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }
    next();
  });

  async function issueToken(payload: TokenPayload): Promise<string> {
    const token = signTokenPayload(payload);
    if (storage.saveSession) {
      await storage.saveSession(hashToken(token), payload);
    }
    return token;
  }

  async function verifyToken(token: string): Promise<TokenPayload | null> {
    const hmacPayload = verifyHmacToken(token);
    if (hmacPayload) return hmacPayload;
    if (storage.lookupSession) {
      const sessionPayload = await storage.lookupSession(hashToken(token));
      if (sessionPayload && Date.now() <= sessionPayload.exp) {
        return sessionPayload;
      }
    }
    return null;
  }

  async function requireOwnerAuth(
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) {
    try {
      const token = extractBearerToken(req);
      if (!token) {
        return res.status(401).json({ error: 'Owner authentication required.' });
      }
      const payload = await verifyToken(token);
      if (!payload || payload.role !== 'owner') {
        return res.status(403).json({ error: 'Owner access required.' });
      }
      (req as any).owner = payload;
      next();
    } catch (error) {
      console.error('Owner auth verification error:', error);
      return res.status(500).json({ error: 'Authentication verification failed.' });
    }
  }

  // Health check
  app.get('/api/health', (_req, res) => {
    return res.json({ ok: true });
  });

  // Setup checker: shows which settings exist (true/false only, never the values) and whether the database answers
  app.get('/api/diagnose', async (_req, res) => {
    const url = (process.env.SUPABASE_URL || '').trim();
    const storageCheck = storage.diagnose
      ? await storage.diagnose()
      : { backend: 'other', ok: true };
    return res.json({
      env: {
        SUPABASE_URL_set: Boolean(url),
        SUPABASE_URL_starts_with_https: url.startsWith('https://'),
        SUPABASE_URL_has_quotes_or_trailing_slash: /^["']|["']$|\/$/.test(url),
        SUPABASE_SERVICE_KEY_set: Boolean((process.env.SUPABASE_SERVICE_KEY || '').trim()),
        SESSION_SECRET_ok: (process.env.SESSION_SECRET || '').length >= 16,
        GEMINI_API_KEY_set: Boolean((process.env.GEMINI_API_KEY || '').trim()),
      },
      storage: storageCheck,
    });
  });

  // Auth Endpoints
  app.post('/api/auth/signup', async (req, res) => {
    try {
      const { name, email, password, targetGoal } = req.body || {};

      const trimmedName = typeof name === 'string' ? name.trim() : '';
      const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
      const rawPassword = typeof password === 'string' ? password : '';

      if (trimmedName.length < 2 || trimmedName.length > 60) {
        return res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(normalizedEmail)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (rawPassword.length < 1) {
        return res.status(400).json({ error: 'Password is required.' });
      }

      const users = await storage.readUsers();
      if (users.some((u) => u.email === normalizedEmail)) {
        return res.status(409).json({ error: 'An account with this email already exists. Please log in.' });
      }

      const now = new Date().toISOString();

      // Every new user starts strictly at 0 solved problems, 0% accuracy, and 0 rating
      const newUser: StoredUser = {
        id: crypto.randomUUID(),
        name: trimmedName,
        email: normalizedEmail,
        passwordHash: hashPassword(rawPassword),
        targetGoal: typeof targetGoal === 'string' && targetGoal.trim() ? targetGoal.trim() : 'SDE-1 / Product Companies',
        status: 'active',
        solvedIds: [],
        totalAttempts: 0,
        successfulAttempts: 0,
        dailyActivity: {},
        createdAt: now,
        lastLoginAt: now,
      };

      users.push(newUser);
      await storage.writeUsers(users);

      const token = await issueToken({
        sub: newUser.id,
        email: newUser.email,
        role: 'user',
        exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
      });

      return res.status(201).json({
        token,
        user: sanitizeUser(newUser),
      });
    } catch (error: any) {
      console.error('Signup error:', error);
      return res.status(500).json({ error: 'Unable to create account right now. Please try again.' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body || {};
      const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
      const rawPassword = typeof password === 'string' ? password : '';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(normalizedEmail) || !rawPassword) {
        return res.status(400).json({ error: 'Please enter a valid email address and password.' });
      }

      const users = await storage.readUsers();
      let userIndex = users.findIndex((u) => u.email === normalizedEmail);
      const now = new Date().toISOString();

      if (userIndex === -1) {
        // Auto-register first-time visitor with 0 solved problems, 0% accuracy, and 0 rating
        const localPart = normalizedEmail.split('@')[0] || 'User';
        const derivedName =
          localPart
            .replace(/[._-]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
            .replace(/\b\w/g, (c) => c.toUpperCase())
            .slice(0, 60) || 'Algox User';

        const newUser: StoredUser = {
          id: crypto.randomUUID(),
          name: derivedName.length >= 2 ? derivedName : 'Algox User',
          email: normalizedEmail,
          passwordHash: hashPassword(rawPassword),
          targetGoal: 'SDE-1 / Product Companies',
          status: 'active',
          solvedIds: [],
          totalAttempts: 0,
          successfulAttempts: 0,
          dailyActivity: {},
          createdAt: now,
          lastLoginAt: now,
        };
        users.push(newUser);
        await storage.writeUsers(users);
        userIndex = users.length - 1;
      } else {
        if (!verifyPassword(rawPassword, users[userIndex].passwordHash)) {
          return res.status(401).json({ error: 'Invalid password for this registered email.' });
        }
        if (users[userIndex].status === 'suspended') {
          return res.status(403).json({ error: 'This account has been suspended by the site owner.' });
        }
        users[userIndex].lastLoginAt = now;
        await storage.writeUsers(users);
      }

      const token = await issueToken({
        sub: users[userIndex].id,
        email: users[userIndex].email,
        role: 'user',
        exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
      });

      return res.json({
        token,
        user: sanitizeUser(users[userIndex]),
      });
    } catch (error: any) {
      console.error('Login error:', error);
      return res.status(500).json({ error: 'Unable to sign in right now. Please try again.' });
    }
  });

  app.get('/api/auth/me', async (req, res) => {
    try {
      const token = extractBearerToken(req);
      if (!token) {
        return res.status(401).json({ error: 'Authentication required.' });
      }
      const payload = await verifyToken(token);
      if (!payload || payload.role !== 'user') {
        return res.status(401).json({ error: 'Session expired or invalid.' });
      }
      const users = await storage.readUsers();
      const user = users.find((u) => u.id === payload.sub);
      if (!user) {
        return res.status(401).json({ error: 'Account not found.' });
      }
      if (user.status === 'suspended') {
        return res.status(403).json({ error: 'This account has been suspended by the site owner.' });
      }
      return res.json({ user: sanitizeUser(user) });
    } catch (error) {
      console.error('Auth me error:', error);
      return res.status(500).json({ error: 'Unable to verify session.' });
    }
  });

  app.patch('/api/auth/profile', async (req, res) => {
    try {
      const token = extractBearerToken(req);
      if (!token) {
        return res.status(401).json({ error: 'Authentication required.' });
      }
      const payload = await verifyToken(token);
      if (!payload || payload.role !== 'user') {
        return res.status(401).json({ error: 'Session expired or invalid.' });
      }

      const users = await storage.readUsers();
      const idx = users.findIndex((u) => u.id === payload.sub);
      if (idx === -1) {
        return res.status(404).json({ error: 'User not found.' });
      }
      if (users[idx].status === 'suspended') {
        return res.status(403).json({ error: 'This account has been suspended by the site owner.' });
      }

      const { name, targetGoal, solvedIds, totalAttempts, successfulAttempts, dailyActivity } = req.body || {};
      if (typeof name === 'string' && name.trim().length >= 2) {
        users[idx].name = name.trim().slice(0, 60);
      }
      if (typeof targetGoal === 'string' && targetGoal.trim()) {
        users[idx].targetGoal = targetGoal.trim().slice(0, 80);
      }
      if (Array.isArray(solvedIds)) {
        users[idx].solvedIds = Array.from(
          new Set(solvedIds.filter((id): id is string => typeof id === 'string'))
        ).slice(0, 2000);
      }
      if (typeof totalAttempts === 'number' && Number.isFinite(totalAttempts) && totalAttempts >= 0) {
        users[idx].totalAttempts = Math.floor(totalAttempts);
      }
      if (typeof successfulAttempts === 'number' && Number.isFinite(successfulAttempts) && successfulAttempts >= 0) {
        users[idx].successfulAttempts = Math.floor(successfulAttempts);
      }
      if (dailyActivity && typeof dailyActivity === 'object' && !Array.isArray(dailyActivity)) {
        const sanitizedActivity: Record<string, number> = {};
        for (const [k, v] of Object.entries(dailyActivity)) {
          if (/^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'number' && Number.isFinite(v) && v >= 0) {
            sanitizedActivity[k] = Math.floor(v);
          }
        }
        users[idx].dailyActivity = sanitizedActivity;
      }

      await storage.writeUsers(users);
      return res.json({ user: sanitizeUser(users[idx]) });
    } catch (error: any) {
      console.error('Profile update error:', error);
      return res.status(500).json({ error: 'Failed to update profile.' });
    }
  });

  app.post('/api/auth/logout', async (req, res) => {
    const token = extractBearerToken(req);
    if (token && storage.deleteSession) {
      await storage.deleteSession(hashToken(token)).catch(() => {});
    }
    return res.json({ ok: true });
  });

  // Owner / Admin Portal Endpoints
  app.get('/api/admin/status', async (req, res) => {
    try {
      const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
      const adminConfig = await storage.readAdminConfig();
      const claimed = Boolean(envPasscode || adminConfig);
      const token = extractBearerToken(req);
      const payload = token ? await verifyToken(token) : null;
      const isAuthenticated = Boolean(payload && payload.role === 'owner');

      return res.json({
        claimed,
        usingEnvSecret: Boolean(envPasscode),
        isAuthenticated,
        ownerEmail: isAuthenticated ? payload?.email : undefined,
      });
    } catch (error) {
      console.error('Admin status error:', error);
      return res.status(500).json({ error: 'Failed to load owner console status.' });
    }
  });

  app.post('/api/admin/claim', async (req, res) => {
    try {
      const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
      if (envPasscode) {
        return res.status(403).json({
          error: 'Site owner passcode is already configured via server environment.',
        });
      }

      const { ownerEmail, passcode } = req.body || {};
      const normalizedEmail = typeof ownerEmail === 'string' ? ownerEmail.trim().toLowerCase() : '';
      const rawPasscode = typeof passcode === 'string' ? passcode : '';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(normalizedEmail)) {
        return res.status(400).json({ error: 'Please enter a valid owner email address.' });
      }
      if (rawPasscode.length < 6) {
        return res.status(400).json({ error: 'Owner passcode must be at least 6 characters long.' });
      }

      const newConfig: StoredAdminConfig = {
        ownerEmail: normalizedEmail,
        passcodeHash: hashPassword(rawPasscode),
        claimedAt: new Date().toISOString(),
      };

      const claimOutcome = await storage.claimAdminConfig(newConfig);
      if (claimOutcome === 'exists') {
        return res.status(403).json({ error: 'Owner access has already been claimed. Please sign in.' });
      }

      const token = await issueToken({
        sub: 'site-owner',
        email: normalizedEmail,
        role: 'owner',
        exp: Date.now() + 24 * 60 * 60 * 1000,
      });

      return res.status(201).json({
        token,
        ownerEmail: normalizedEmail,
      });
    } catch (error: any) {
      console.error('Admin claim error:', error);
      return res.status(500).json({ error: 'Failed to claim owner access.' });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    try {
      const { passcode, ownerEmail } = req.body || {};
      const rawPasscode = typeof passcode === 'string' ? passcode : '';
      if (!rawPasscode) {
        return res.status(400).json({ error: 'Owner passcode is required.' });
      }

      const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
      if (envPasscode) {
        if (!verifyEnvPasscode(rawPasscode, envPasscode)) {
          return res.status(401).json({ error: 'Invalid owner passcode.' });
        }
        const email = typeof ownerEmail === 'string' && ownerEmail.trim()
          ? ownerEmail.trim().toLowerCase()
          : 'owner@algox.dev';
        const token = await issueToken({
          sub: 'site-owner',
          email,
          role: 'owner',
          exp: Date.now() + 24 * 60 * 60 * 1000,
        });
        return res.json({
          token,
          ownerEmail: email,
        });
      }

      const adminConfig = await storage.readAdminConfig();
      if (!adminConfig) {
        return res.status(403).json({ error: 'Owner access is not claimed yet. Please set up your owner passcode first.' });
      }

      if (!verifyPassword(rawPasscode, adminConfig.passcodeHash)) {
        return res.status(401).json({ error: 'Invalid owner passcode.' });
      }

      const token = await issueToken({
        sub: 'site-owner',
        email: adminConfig.ownerEmail,
        role: 'owner',
        exp: Date.now() + 24 * 60 * 60 * 1000,
      });

      return res.json({
        token,
        ownerEmail: adminConfig.ownerEmail,
      });
    } catch (error: any) {
      console.error('Admin login error:', error);
      return res.status(500).json({ error: 'Failed to sign in as site owner.' });
    }
  });

  app.get('/api/admin/users', requireOwnerAuth, async (_req, res) => {
    try {
      const users = (await storage.readUsers()).map(sanitizeUser);
      const now = new Date();
      const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

      let totalSolvedPlatformWide = 0;
      let activeTodayCount = 0;
      let activeUsers = 0;
      let suspendedUsers = 0;

      for (const u of users) {
        totalSolvedPlatformWide += u.solvedIds.length;
        if ((u.dailyActivity?.[todayKey] || 0) > 0) activeTodayCount += 1;
        if (u.status === 'suspended') suspendedUsers += 1;
        else activeUsers += 1;
      }

      return res.json({
        users,
        summary: {
          totalUsers: users.length,
          activeUsers,
          suspendedUsers,
          totalSolvedPlatformWide,
          activeTodayCount,
        },
      });
    } catch (error) {
      console.error('Admin list users error:', error);
      return res.status(500).json({ error: 'Failed to load user records.' });
    }
  });

  app.post('/api/admin/users', requireOwnerAuth, async (req, res) => {
    try {
      const { name, email, password, targetGoal } = req.body || {};
      const trimmedName = typeof name === 'string' ? name.trim() : '';
      const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
      const rawPassword = typeof password === 'string' ? password : '';

      if (trimmedName.length < 2 || trimmedName.length > 60) {
        return res.status(400).json({ error: 'Name must be between 2 and 60 characters.' });
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(normalizedEmail)) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }
      if (rawPassword.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters.' });
      }

      const users = await storage.readUsers();
      if (users.some((u) => u.email === normalizedEmail)) {
        return res.status(409).json({ error: 'A user with this email already exists.' });
      }

      const now = new Date().toISOString();
      const newUser: StoredUser = {
        id: crypto.randomUUID(),
        name: trimmedName,
        email: normalizedEmail,
        passwordHash: hashPassword(rawPassword),
        targetGoal: typeof targetGoal === 'string' && targetGoal.trim() ? targetGoal.trim().slice(0, 80) : 'SDE-1 / Product Companies',
        status: 'active',
        solvedIds: [],
        totalAttempts: 0,
        successfulAttempts: 0,
        dailyActivity: {},
        createdAt: now,
        lastLoginAt: now,
      };

      users.push(newUser);
      await storage.writeUsers(users);

      return res.status(201).json({ user: sanitizeUser(newUser) });
    } catch (error: any) {
      console.error('Admin create user error:', error);
      return res.status(500).json({ error: 'Failed to create user.' });
    }
  });

  app.patch('/api/admin/users/:id', requireOwnerAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const users = await storage.readUsers();
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: 'User not found.' });
      }

      const { name, targetGoal, status } = req.body || {};
      if (typeof name === 'string' && name.trim().length >= 2) {
        users[idx].name = name.trim().slice(0, 60);
      }
      if (typeof targetGoal === 'string' && targetGoal.trim()) {
        users[idx].targetGoal = targetGoal.trim().slice(0, 80);
      }
      if (status === 'active' || status === 'suspended') {
        users[idx].status = status;
      }

      await storage.writeUsers(users);
      return res.json({ user: sanitizeUser(users[idx]) });
    } catch (error: any) {
      console.error('Admin update user error:', error);
      return res.status(500).json({ error: 'Failed to update user.' });
    }
  });

  app.post('/api/admin/users/:id/reset', requireOwnerAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const users = await storage.readUsers();
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) {
        return res.status(404).json({ error: 'User not found.' });
      }

      users[idx].solvedIds = [];
      users[idx].totalAttempts = 0;
      users[idx].successfulAttempts = 0;
      users[idx].dailyActivity = {};

      await storage.writeUsers(users);
      return res.json({ user: sanitizeUser(users[idx]) });
    } catch (error: any) {
      console.error('Admin reset user error:', error);
      return res.status(500).json({ error: 'Failed to reset user progress.' });
    }
  });

  app.delete('/api/admin/users/:id', requireOwnerAuth, async (req, res) => {
    try {
      const { id } = req.params;
      const users = await storage.readUsers();
      const filtered = users.filter((u) => u.id !== id);
      if (filtered.length === users.length) {
        return res.status(404).json({ error: 'User not found.' });
      }
      if (storage.deleteUser) {
        await storage.deleteUser(id);
      } else {
        await storage.writeUsers(filtered);
      }
      return res.json({ ok: true, deletedId: id });
    } catch (error: any) {
      console.error('Admin delete user error:', error);
      return res.status(500).json({ error: 'Failed to delete user.' });
    }
  });

  // AI Solver endpoint
  app.post('/api/ai/solve', async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        return res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      }
      const { problemTitle, problemDescription, userConstraints, language = 'Python' } = req.body;

      if (!problemTitle && !problemDescription) {
        return res.status(400).json({ error: 'Problem title or description is required' });
      }

      const prompt = `You are algox - the world-class AI Problem Solver for coding interviews, inspired by Striver's TakeUForward (TUF) and top FAANG interviewers.
Analyze the following coding interview problem thoroughly and produce a structured, high-clarity interview guide.

Problem Title: ${problemTitle || 'Custom Problem'}
Problem Description & Examples:
${problemDescription || ''}
${userConstraints ? `Constraints:\n${userConstraints}` : ''}
Preferred Language for primary solution: ${language}

Provide a response in JSON format matching this schema:
{
  "summary": "1-2 sentence core requirement and interview objective",
  "keyObservations": ["Observation 1", "Observation 2", "Observation 3"],
  "approaches": [
    {
      "name": "Brute Force Approach",
      "intuition": "Explanation of the naive approach",
      "algorithm": "Step-by-step logic",
      "timeComplexity": "O(...)",
      "spaceComplexity": "O(...)",
      "whySuboptimal": "Why it fails or TLEs on large constraints"
    },
    {
      "name": "Better / Intermediate Approach",
      "intuition": "Key pattern or data structure trade-off",
      "algorithm": "Step-by-step logic",
      "timeComplexity": "O(...)",
      "spaceComplexity": "O(...)",
      "whySuboptimal": "Room for further space/time improvement"
    },
    {
      "name": "Optimal Approach",
      "intuition": "The 'Aha!' moment, invariant, and pattern recognition (e.g. Two Pointers / Monotonic Stack / Kadane's / DP state)",
      "algorithm": "Step-by-step algorithm ready for interview whiteboard",
      "timeComplexity": "O(...)",
      "spaceComplexity": "O(...)",
      "whySuboptimal": "None - Optimal for modern interview standards"
    }
  ],
  "visualDryRun": {
    "sampleInput": "e.g. nums = [2, 7, 11, 15], target = 9",
    "steps": [
      { "stepNumber": 1, "state": "Pointers / variables description", "action": "Comparison or transition performed", "explanation": "Why this happens" },
      { "stepNumber": 2, "state": "Updated state", "action": "Next iteration or operation", "explanation": "Result after step" }
    ],
    "finalOutput": "Final return value"
  },
  "codeSolutions": {
    "cpp": "// Optimal C++ solution with clear comments\\n#include <vector>...",
    "java": "// Optimal Java solution with clear comments\\nclass Solution...",
    "python": "# Optimal Python 3 solution with clear comments\\nclass Solution:...",
    "javascript": "// Optimal JavaScript / TypeScript solution with clear comments\\nfunction solve()..."
  },
  "edgeCases": [
    "Edge case 1 (e.g. empty array, single element)",
    "Edge case 2 (e.g. negative numbers, duplicates)",
    "Edge case 3 (e.g. large numbers / integer overflow)"
  ],
  "interviewTips": [
    "How to communicate this approach to a FAANG interviewer before coding",
    "Common trap to avoid"
  ]
}

Ensure all code solutions are complete, bug-free, and follow clean coding standards with comments. Return ONLY valid JSON.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.2,
        },
      });

      const text = response.text || '{}';
      const parsed = JSON.parse(text);
      return res.json(parsed);
    } catch (error: any) {
      console.error('Error in /api/ai/solve:', error);
      return res.status(500).json({
        error: 'Failed to generate solution breakdown',
        details: error.message || String(error),
      });
    }
  });

  // AI Socratic Hint generator
  app.post('/api/ai/hint', async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        return res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      }
      const { problemTitle, problemDescription, hintLevel = 1, currentThinking = '' } = req.body;

      const levelDescriptions: Record<number, string> = {
        1: 'Level 1: High-level intuition & pattern trigger. Do NOT give away the data structure or algorithm directly. Ask a thought-provoking question or highlight a key constraint.',
        2: 'Level 2: Data structure & pattern recommendation. Hint at the technique (e.g. "Notice how sorting or keeping track of frequency changes the search time?").',
        3: 'Level 3: Algorithmic blueprint. Provide the 3-step pseudo-code or invariant to maintain without writing the final syntax.'
      };

      const prompt = `You are algox's Socratic Interview Mentor.
The user is working on: "${problemTitle}".
Problem context: "${problemDescription || ''}"
User's current thought process / attempt: "${currentThinking || 'None provided'}"

Generate Hint Level ${hintLevel}: ${levelDescriptions[hintLevel] || levelDescriptions[1]}

Return JSON:
{
  "hintLevel": ${hintLevel},
  "title": "Short catchy hint title",
  "hint": "The guidance text (clear, encouraging, socratic)",
  "questionToAskSelf": "A probing question the candidate should ask themselves right now"
}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.3,
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json(parsed);
    } catch (error: any) {
      console.error('Error in /api/ai/hint:', error);
      return res.status(500).json({ error: 'Failed to generate hint', details: error.message });
    }
  });

  // AI Code Debugger & Edge Case Finder
  app.post('/api/ai/debug', async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        return res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      }
      const { problemTitle, problemDescription, code, language = 'python' } = req.body;

      if (!code) {
        return res.status(400).json({ error: 'Code is required' });
      }

      const prompt = `You are algox Code Debugger & Interview Code Reviewer.
The candidate wrote the following ${language} code for the problem "${problemTitle || 'Coding Problem'}":

Problem Statement:
${problemDescription || ''}

Candidate's Code:
\`\`\`${language}
${code}
\`\`\`

Analyze the code rigorously for:
1. Correctness bugs, logic flaws, off-by-one errors.
2. Failing edge cases (e.g. empty inputs, duplicates, extreme values, negative numbers, overflow).
3. Suboptimal time/space complexity or infinite loops.

Return JSON format:
{
  "isCorrect": boolean,
  "verdict": "Accepted" | "Wrong Answer" | "Time Limit Exceeded" | "Memory Limit Exceeded" | "Runtime Error",
  "summary": "1-2 sentence overall review",
  "bugs": [
    {
      "line": "approximate line or snippet",
      "issue": "What is wrong",
      "fix": "How to correct it"
    }
  ],
  "counterExample": {
    "input": "Specific concrete testcase where this code fails",
    "expectedOutput": "Expected output according to problem description",
    "actualOutput": "What this candidate code produces (or crashes with)"
  },
  "correctedCode": "The fully corrected, clean, interview-ready version with comments",
  "timeComplexity": "O(...)",
  "spaceComplexity": "O(...)"
}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.1,
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json(parsed);
    } catch (error: any) {
      console.error('Error in /api/ai/debug:', error);
      return res.status(500).json({ error: 'Failed to debug code', details: error.message });
    }
  });

  // AI Mock Interviewer Interaction
  app.post('/api/ai/interview', async (req, res) => {
    try {
      const ai = getAiClient();
      if (!ai) {
        return res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      }
      const { problemTitle, problemDescription, history = [], userMessage } = req.body;

      const prompt = `You are a Senior Principal Software Engineer at a Tier-1 tech company (Google/Meta) conducting a technical coding interview on algox.
Problem being solved: "${problemTitle}"
Problem Context: "${problemDescription || ''}"

Interview conversation history so far:
${history.map((h: any) => `${h.role === 'user' ? 'Candidate' : 'Interviewer'}: ${h.text}`).join('\n')}

Candidate's latest response:
"${userMessage}"

Act as a realistic, encouraging yet rigorous interviewer:
- Test their understanding before they write code (ask about constraints, brute force vs optimal).
- If they gave an approach, probe their time/space complexity or an edge case.
- If they wrote code, ask them to dry run on a tricky test case or explain edge cases.
- Provide a score / rating if the interview is concluding.

Return JSON:
{
  "reply": "Your conversational response as the interviewer",
  "stage": "clarification" | "approach_discussion" | "coding" | "dry_run" | "optimization" | "feedback",
  "candidateImpression": "Strong" | "Good" | "Needs Guidance" | "Struggling",
  "followUpQuestion": "A crisp question for the candidate to address next"
}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.4,
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json(parsed);
    } catch (error: any) {
      console.error('Error in /api/ai/interview:', error);
      return res.status(500).json({ error: 'Failed to run mock interview turn', details: error.message });
    }
  });

  return app;
}
