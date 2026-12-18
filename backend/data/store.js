import { dbState, loadLocalStore, saveLocalStore } from '../config/db.js';
import { seedData } from './seed.js';
import { User, Project, Device, Discussion, Snippet } from '../models/schemas.js';

let localStore = null;

export async function initStore() {
  if (dbState.mode === 'mongodb') {
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(seedData.projects.map(({ id, ...rest }) => rest));
      await Discussion.insertMany(seedData.discussions.map(({ id, ...rest }) => rest));
      await Snippet.insertMany(seedData.snippets.map(({ id, ...rest }) => rest));
      console.log('[DB] Seeded MongoDB with initial OpenVision data.');
    }
  } else {
    localStore = loadLocalStore(seedData);
    console.log('[DB] Local JSON store initialized.');
  }
}

export function getLocalStore() {
  if (!localStore) {
    localStore = loadLocalStore(seedData);
  }
  return localStore;
}

export function persistLocal() {
  if (localStore) saveLocalStore(localStore);
}

export { User, Project, Device, Discussion, Snippet };
