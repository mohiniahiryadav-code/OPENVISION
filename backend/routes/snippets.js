import express from 'express';
import { dbState } from '../config/db.js';
import { Snippet, getLocalStore, persistLocal } from '../data/store.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { hardware = 'All', search = '' } = req.query;
    let items = [];
    if (dbState.mode === 'mongodb') {
      items = await Snippet.find().sort({ createdAt: -1 });
    } else {
      items = [...getLocalStore().snippets];
    }
    const q = search.toLowerCase().trim();
    const filtered = items.filter((s) => {
      if (hardware !== 'All' && s.hardware !== hardware) return false;
      if (q && !`${s.title} ${s.description} ${s.category} ${s.hardware}`.toLowerCase().includes(q)) return false;
      return true;
    });
    res.json({ snippets: filtered });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, category, hardware, language, description, code, githubUrl } = req.body;
    if (!title || !code || !hardware) {
      return res.status(400).json({ error: 'Title, hardware, and code are required.' });
    }
    const payload = {
      title: title.trim(),
      category: category || 'Community',
      hardware,
      language: language || 'cpp',
      description: (description || 'Community submitted firmware snippet.').trim(),
      code,
      githubUrl: githubUrl || 'https://github.com/openvision-org/openvision-firmware',
      author: req.user.username,
    };
    if (dbState.mode === 'mongodb') {
      const created = await Snippet.create(payload);
      return res.status(201).json({ snippet: created });
    }
    const store = getLocalStore();
    const created = { id: `snip_${Date.now()}`, ...payload, createdAt: new Date().toISOString() };
    store.snippets.unshift(created);
    persistLocal();
    res.status(201).json({ snippet: created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
