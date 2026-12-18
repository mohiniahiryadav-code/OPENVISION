import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.join(__dirname, '..', 'data', 'local-db.json');

export const dbState = {
  mode: 'memory', // 'mongodb' | 'local-json'
  connected: false,
};

export async function connectDB(uri) {
  if (!uri) {
    console.log('[DB] No MONGODB_URI provided. Using local JSON persistence fallback.');
    dbState.mode = 'local-json';
    dbState.connected = true;
    return;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    dbState.mode = 'mongodb';
    dbState.connected = true;
    console.log('[DB] Connected to MongoDB.');
  } catch (err) {
    console.warn(`[DB] MongoDB unavailable (${err.message}). Falling back to local JSON persistence.`);
    dbState.mode = 'local-json';
    dbState.connected = true;
  }
}

export function loadLocalStore(seedData) {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn('[DB] Could not read local-db.json, re-seeding:', err.message);
  }
  saveLocalStore(seedData);
  return structuredClone(seedData);
}

export function saveLocalStore(store) {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[DB] Could not persist local-db.json:', err.message);
  }
}
