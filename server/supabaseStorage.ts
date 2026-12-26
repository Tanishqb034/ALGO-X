// Only the database (PostgREST) client: no realtime/WebSocket, so it runs on any Node version.
import { PostgrestClient } from '@supabase/postgrest-js';
import type { StorageAdapter, StoredUser, StoredAdminConfig, TokenPayload } from './createApp';

function cleanEnv(v: string | undefined): string {
  return (v || '').trim().replace(/^["']+|["']+$/g, '').trim();
}

function cleanUrl(v: string | undefined): string {
  let url = cleanEnv(v).replace(/\/+$/, '');
  if (url && !/^https?:\/\//i.test(url)) url = `https://${url}`;
  return url;
}

export function hasSupabaseConfig(): boolean {
  return Boolean(cleanEnv(process.env.SUPABASE_URL) && cleanEnv(process.env.SUPABASE_SERVICE_KEY));
}

function rowToUser(r: any): StoredUser {
  return {
    id: r.id,
    name: r.name,
    email: r.email,
    passwordHash: r.password_hash,
    targetGoal: r.target_goal,
    status: r.status === 'suspended' ? 'suspended' : 'active',
    solvedIds: Array.isArray(r.solved_ids) ? r.solved_ids : [],
    totalAttempts: r.total_attempts ?? 0,
    successfulAttempts: r.successful_attempts ?? 0,
    dailyActivity: r.daily_activity && typeof r.daily_activity === 'object' ? r.daily_activity : {},
    createdAt: r.created_at,
    lastLoginAt: r.last_login_at,
  };
}

function userToRow(u: StoredUser) {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    password_hash: u.passwordHash,
    target_goal: u.targetGoal,
    status: u.status === 'suspended' ? 'suspended' : 'active',
    solved_ids: u.solvedIds ?? [],
    total_attempts: u.totalAttempts ?? 0,
    successful_attempts: u.successfulAttempts ?? 0,
    daily_activity: u.dailyActivity ?? {},
    created_at: u.createdAt,
    last_login_at: u.lastLoginAt || u.createdAt,
  };
}

export function createSupabaseStorage(): StorageAdapter {
  // Created on first use, so a bad env value gives a readable error instead of crashing at startup (502).
  let _client: PostgrestClient | null = null;
  const getClient = (): PostgrestClient => {
    if (!_client) {
      const key = cleanEnv(process.env.SUPABASE_SERVICE_KEY);
      _client = new PostgrestClient(`${cleanUrl(process.env.SUPABASE_URL)}/rest/v1`, {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
      });
    }
    return _client;
  };
  const client = new Proxy({} as PostgrestClient, {
    get: (_t, prop) => (getClient() as any)[prop],
  });

  // Remember what we last read so writeUsers only saves rows that really changed.
  let snapshot = new Map<string, string>();

  return {
    async diagnose() {
      try {
        const { error } = await client.from('users').select('id').limit(1);
        if (error) return { backend: 'supabase', ok: false, error: error.message };
        return { backend: 'supabase', ok: true };
      } catch (err: any) {
        return { backend: 'supabase', ok: false, error: String(err?.message || err) };
      }
    },

    async readUsers() {
      const { data, error } = await client.from('users').select('*');
      if (error) throw new Error(`Supabase readUsers: ${error.message}`);
      const users = (data || []).map(rowToUser);
      snapshot = new Map(users.map((u) => [u.id, JSON.stringify(userToRow(u))]));
      return users;
    },

    async writeUsers(users: StoredUser[]) {
      const changed = users
        .map(userToRow)
        .filter((row) => snapshot.get(row.id) !== JSON.stringify(row));
      if (changed.length === 0) return;
      const { error } = await client.from('users').upsert(changed, { onConflict: 'id' });
      if (error) {
        if ((error as any).code === '23505') {
          throw new Error('An account with this email already exists.');
        }
        throw new Error(`Supabase writeUsers: ${error.message}`);
      }
      for (const row of changed) snapshot.set(row.id, JSON.stringify(row));
    },

    async deleteUser(id: string) {
      const { error } = await client.from('users').delete().eq('id', id);
      if (error) throw new Error(`Supabase deleteUser: ${error.message}`);
      snapshot.delete(id);
    },

    async readAdminConfig(): Promise<StoredAdminConfig | null> {
      const { data, error } = await client.from('admin_config').select('*').eq('id', 1).maybeSingle();
      if (error) throw new Error(`Supabase readAdminConfig: ${error.message}`);
      if (!data) return null;
      return {
        ownerEmail: data.owner_email,
        passcodeHash: data.passcode_hash,
        claimedAt: data.claimed_at,
      };
    },

    async claimAdminConfig(config: StoredAdminConfig) {
      const { error } = await client.from('admin_config').insert({
        id: 1,
        owner_email: config.ownerEmail,
        passcode_hash: config.passcodeHash,
        claimed_at: config.claimedAt,
      });
      if (!error) return 'claimed';
      if ((error as any).code === '23505') return 'exists';
      throw new Error(`Supabase claimAdminConfig: ${error.message}`);
    },

    async saveSession(tokenHash: string, payload: TokenPayload) {
      const { error } = await client
        .from('sessions')
        .upsert({ token_hash: tokenHash, payload, exp: payload.exp }, { onConflict: 'token_hash' });
      if (error) console.error('Supabase saveSession error:', error.message);
      // Housekeeping: drop expired sessions
      await client.from('sessions').delete().lt('exp', Date.now());
    },

    async lookupSession(tokenHash: string) {
      const { data, error } = await client
        .from('sessions')
        .select('payload, exp')
        .eq('token_hash', tokenHash)
        .maybeSingle();
      if (error || !data || Date.now() > Number(data.exp)) return null;
      return data.payload as TokenPayload;
    },

    async deleteSession(tokenHash: string) {
      await client.from('sessions').delete().eq('token_hash', tokenHash);
    },
  } as StorageAdapter;
}
