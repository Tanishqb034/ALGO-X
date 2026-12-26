import serverless from 'serverless-http';
import { connectLambda, getStore } from '@netlify/blobs';
import {
  createExpressApp,
  StorageAdapter,
  StoredUser,
  StoredAdminConfig,
  TokenPayload,
} from '../../server/createApp';
import { createSupabaseStorage, hasSupabaseConfig } from '../../server/supabaseStorage';

const STORE_NAME = 'algox-data';
const USERS_KEY = 'users';
const ADMIN_KEY = 'admin';
const SESSIONS_KEY = 'sessions';

function getBlobStore() {
  return getStore({ name: STORE_NAME, consistency: 'strong' });
}

// In-memory fallback only if running outside Netlify Blobs runtime
let memoryUsers: StoredUser[] = [];
let memoryAdmin: StoredAdminConfig | null = null;
const memorySessions = new Map<string, TokenPayload>();

function isMissingBlobsError(err: any): boolean {
  return (
    err?.name === 'MissingBlobsEnvironmentError' ||
    String(err?.message || '').includes('environment has not been configured to use Netlify Blobs')
  );
}

const netlifyBlobsStorage: StorageAdapter = {
  async readUsers(): Promise<StoredUser[]> {
    try {
      const store = getBlobStore();
      const data = await store.get(USERS_KEY, { type: 'json', consistency: 'strong' });
      return Array.isArray(data) ? (data as StoredUser[]) : [];
    } catch (err) {
      if (isMissingBlobsError(err)) return [...memoryUsers];
      // Never return [] on a real error: the next write would wipe every saved user.
      console.error('Blobs readUsers error:', err);
      throw err;
    }
  },

  async writeUsers(users: StoredUser[]): Promise<void> {
    try {
      const store = getBlobStore();
      await store.setJSON(USERS_KEY, users);
    } catch (err) {
      if (isMissingBlobsError(err)) {
        memoryUsers = [...users];
        return;
      }
      throw err;
    }
  },

  async readAdminConfig(): Promise<StoredAdminConfig | null> {
    try {
      const store = getBlobStore();
      const data = await store.get(ADMIN_KEY, { type: 'json', consistency: 'strong' });
      if (data && typeof data.passcodeHash === 'string' && typeof data.ownerEmail === 'string') {
        return data as StoredAdminConfig;
      }
      return null;
    } catch (err) {
      if (isMissingBlobsError(err)) return memoryAdmin;
      console.error('Blobs readAdminConfig error:', err);
      return null;
    }
  },

  async claimAdminConfig(config: StoredAdminConfig): Promise<'claimed' | 'exists'> {
    try {
      const store = getBlobStore();
      const result = await store.setJSON(ADMIN_KEY, config, { onlyIfNew: true });
      return result.modified ? 'claimed' : 'exists';
    } catch (err) {
      if (isMissingBlobsError(err)) {
        if (memoryAdmin) return 'exists';
        memoryAdmin = config;
        return 'claimed';
      }
      throw err;
    }
  },

  async saveSession(tokenHash: string, payload: TokenPayload): Promise<void> {
    try {
      const store = getBlobStore();
      const existing = (await store.get(SESSIONS_KEY, { type: 'json', consistency: 'strong' })) as
        | Record<string, TokenPayload>
        | null;
      const now = Date.now();
      const next: Record<string, TokenPayload> = {};
      if (existing && typeof existing === 'object') {
        for (const [k, v] of Object.entries(existing)) {
          if (v && typeof v.exp === 'number' && v.exp > now) {
            next[k] = v;
          }
        }
      }
      next[tokenHash] = payload;
      await store.setJSON(SESSIONS_KEY, next);
    } catch (err) {
      if (isMissingBlobsError(err)) {
        memorySessions.set(tokenHash, payload);
        return;
      }
      console.error('Blobs saveSession error:', err);
    }
  },

  async lookupSession(tokenHash: string): Promise<TokenPayload | null> {
    try {
      const store = getBlobStore();
      const existing = (await store.get(SESSIONS_KEY, { type: 'json', consistency: 'strong' })) as
        | Record<string, TokenPayload>
        | null;
      if (!existing || typeof existing !== 'object') return null;
      const entry = existing[tokenHash];
      if (!entry || typeof entry.exp !== 'number' || Date.now() > entry.exp) {
        return null;
      }
      return entry;
    } catch (err) {
      if (isMissingBlobsError(err)) {
        const entry = memorySessions.get(tokenHash);
        return entry && Date.now() <= entry.exp ? entry : null;
      }
      return null;
    }
  },

  async deleteSession(tokenHash: string): Promise<void> {
    try {
      const store = getBlobStore();
      const existing = (await store.get(SESSIONS_KEY, { type: 'json', consistency: 'strong' })) as
        | Record<string, TokenPayload>
        | null;
      if (!existing || typeof existing !== 'object' || !(tokenHash in existing)) return;
      delete existing[tokenHash];
      await store.setJSON(SESSIONS_KEY, existing);
    } catch (err) {
      if (isMissingBlobsError(err)) {
        memorySessions.delete(tokenHash);
      }
    }
  },
};

// Use Supabase when SUPABASE_URL + SUPABASE_SERVICE_KEY are set, otherwise fall back to Netlify Blobs
const app = createExpressApp(hasSupabaseConfig() ? createSupabaseStorage() : netlifyBlobsStorage);
const serverlessHandler = serverless(app);

export const handler = async (event: any, context: any) => {
  try {
    if (event && event.blobs) {
      connectLambda(event);
    }
  } catch (err) {
    console.warn('connectLambda notice:', err);
  }

  if (event && typeof event.path === 'string' && event.path.startsWith('/.netlify/functions/api')) {
    event.path = '/api' + event.path.slice('/.netlify/functions/api'.length);
  }

  return await serverlessHandler(event, context);
};
