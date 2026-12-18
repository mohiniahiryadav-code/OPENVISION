import express from 'express';
import bcrypt from 'bcryptjs';
import { dbState } from '../config/db.js';
import { User, getLocalStore, persistLocal } from '../data/store.js';
import { requireAuth, signToken } from '../middleware/auth.js';

const router = express.Router();

function sanitizeUser(u) {
  const obj = u.toObject ? u.toObject() : { ...u };
  delete obj.passwordHash;
  obj.id = obj.id || String(obj._id);
  return obj;
}

router.post('/register', async (req, res) => {
  try {
    const { name, username, email, password, githubUsername } = req.body;
    if (!name || !username || !email || !password) {
      return res.status(400).json({ error: 'Name, username, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const cleanEmail = email.toLowerCase().trim();
    const cleanUsername = username.toLowerCase().trim();

    if (dbState.mode === 'mongodb') {
      const existing = await User.findOne({ $or: [{ email: cleanEmail }, { username: cleanUsername }] });
      if (existing) return res.status(409).json({ error: 'Email or username is already registered.' });
      const created = await User.create({
        name: name.trim(),
        username: cleanUsername,
        email: cleanEmail,
        passwordHash,
        githubUsername: githubUsername || '',
      });
      const user = sanitizeUser(created);
      return res.status(201).json({ token: signToken(user), user });
    }

    const store = getLocalStore();
    if (store.users.some((u) => u.email === cleanEmail || u.username === cleanUsername)) {
      return res.status(409).json({ error: 'Email or username is already registered.' });
    }
    const newUser = {
      id: `usr_${Date.now()}`,
      name: name.trim(),
      username: cleanUsername,
      email: cleanEmail,
      passwordHash,
      role: 'Contributor',
      bio: 'Open-source smart glasses builder & maker.',
      githubUsername: githubUsername || '',
      skills: ['ESP32-CAM', 'Computer Vision'],
      contributions: 1,
      badges: ['New Maker'],
      preferences: { theme: 'dark', defaultAiUrl: 'http://127.0.0.1:8000', privacyAutoStopStream: true },
      createdAt: new Date().toISOString(),
    };
    store.users.push(newUser);
    persistLocal();
    const user = sanitizeUser(newUser);
    return res.status(201).json({ token: signToken(user), user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;
    if (!emailOrUsername || !password) {
      return res.status(400).json({ error: 'Email/username and password are required.' });
    }
    const query = emailOrUsername.toLowerCase().trim();

    let found = null;
    if (dbState.mode === 'mongodb') {
      found = await User.findOne({ $or: [{ email: query }, { username: query }] });
    } else {
      const store = getLocalStore();
      found = store.users.find((u) => u.email === query || u.username === query);
    }

    if (!found) return res.status(401).json({ error: 'Invalid credentials.' });
    const valid = await bcrypt.compare(password, found.passwordHash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials.' });

    const user = sanitizeUser(found);
    res.json({ token: signToken(user), user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  try {
    if (dbState.mode === 'mongodb') {
      const found = await User.findById(req.user.id);
      if (!found) return res.status(404).json({ error: 'User not found.' });
      return res.json({ user: sanitizeUser(found) });
    }
    const store = getLocalStore();
    const found = store.users.find((u) => u.id === req.user.id || u.username === req.user.username);
    if (!found) return res.status(404).json({ error: 'User not found.' });
    res.json({ user: sanitizeUser(found) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/me', requireAuth, async (req, res) => {
  try {
    const { name, bio, githubUsername, skills, preferences } = req.body;
    if (dbState.mode === 'mongodb') {
      const updated = await User.findByIdAndUpdate(
        req.user.id,
        {
          ...(name !== undefined && { name }),
          ...(bio !== undefined && { bio }),
          ...(githubUsername !== undefined && { githubUsername }),
          ...(skills !== undefined && { skills }),
          ...(preferences !== undefined && { preferences }),
        },
        { new: true }
      );
      if (!updated) return res.status(404).json({ error: 'User not found.' });
      return res.json({ user: sanitizeUser(updated) });
    }
    const store = getLocalStore();
    const idx = store.users.findIndex((u) => u.id === req.user.id || u.username === req.user.username);
    if (idx === -1) return res.status(404).json({ error: 'User not found.' });
    store.users[idx] = {
      ...store.users[idx],
      ...(name !== undefined && { name }),
      ...(bio !== undefined && { bio }),
      ...(githubUsername !== undefined && { githubUsername }),
      ...(skills !== undefined && { skills }),
      ...(preferences !== undefined && { preferences: { ...store.users[idx].preferences, ...preferences } }),
    };
    persistLocal();
    res.json({ user: sanitizeUser(store.users[idx]) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/oauth/status', (_req, res) => {
  res.json({
    githubConfigured: Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET),
    requiredEnvVars: ['GITHUB_CLIENT_ID', 'GITHUB_CLIENT_SECRET', 'GITHUB_CALLBACK_URL'],
  });
});

export default router;
