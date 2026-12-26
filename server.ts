import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import {
  createExpressApp,
  StorageAdapter,
  StoredUser,
  StoredAdminConfig,
} from './server/createApp';
import { createSupabaseStorage, hasSupabaseConfig } from './server/supabaseStorage';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, '.data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

const fileStorage: StorageAdapter = {
  async readUsers(): Promise<StoredUser[]> {
    try {
      ensureDataDir();
      if (!fs.existsSync(USERS_FILE)) return [];
      const raw = fs.readFileSync(USERS_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  async writeUsers(users: StoredUser[]): Promise<void> {
    ensureDataDir();
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
  },

  async readAdminConfig(): Promise<StoredAdminConfig | null> {
    try {
      if (!fs.existsSync(ADMIN_FILE)) return null;
      const raw = fs.readFileSync(ADMIN_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.passcodeHash === 'string' && typeof parsed.ownerEmail === 'string') {
        return parsed as StoredAdminConfig;
      }
      return null;
    } catch {
      return null;
    }
  },

  async claimAdminConfig(config: StoredAdminConfig): Promise<'claimed' | 'exists'> {
    ensureDataDir();
    try {
      fs.writeFileSync(ADMIN_FILE, JSON.stringify(config, null, 2), { encoding: 'utf8', flag: 'wx' });
      return 'claimed';
    } catch (err: any) {
      if (err?.code === 'EEXIST') {
        return 'exists';
      }
      throw err;
    }
  },
};

const app = createExpressApp(hasSupabaseConfig() ? createSupabaseStorage() : fileStorage);

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`algox server running on http://0.0.0.0:${PORT} [${isProd ? 'production' : 'development'}]`);
  });
}

startServer();
