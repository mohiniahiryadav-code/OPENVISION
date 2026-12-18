import express from 'express';
import { dbState } from '../config/db.js';
import { Discussion, getLocalStore, persistLocal } from '../data/store.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

function formatDisc(d) {
  const obj = d.toObject ? d.toObject() : { ...d };
  obj.id = obj.id || String(obj._id);
  return obj;
}

router.get('/discussions', async (req, res) => {
  try {
    const { type = 'All' } = req.query;
    let items = [];
    if (dbState.mode === 'mongodb') {
      items = (await Discussion.find().sort({ createdAt: -1 })).map(formatDisc);
    } else {
      items = [...getLocalStore().discussions];
    }
    if (type !== 'All') items = items.filter((d) => d.type === type);
    res.json({ discussions: items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/discussions', requireAuth, async (req, res) => {
  try {
    const { type, title, body, tags } = req.body;
    if (!title || !body) return res.status(400).json({ error: 'Title and body are required.' });
    const payload = {
      type: type || 'Discussion',
      title: title.trim(),
      body: body.trim(),
      author: req.user.username,
      tags: Array.isArray(tags) ? tags : String(tags || '').split(',').map((t) => t.trim()).filter(Boolean),
      upvotes: 1,
      replies: [],
    };
    if (dbState.mode === 'mongodb') {
      const created = await Discussion.create(payload);
      return res.status(201).json({ discussion: formatDisc(created) });
    }
    const store = getLocalStore();
    const created = { id: `disc_${Date.now()}`, ...payload, createdAt: new Date().toISOString() };
    store.discussions.unshift(created);
    persistLocal();
    res.status(201).json({ discussion: created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/discussions/:id/upvote', async (req, res) => {
  try {
    if (dbState.mode === 'mongodb') {
      const updated = await Discussion.findByIdAndUpdate(req.params.id, { $inc: { upvotes: 1 } }, { new: true });
      if (!updated) return res.status(404).json({ error: 'Not found.' });
      return res.json({ discussion: formatDisc(updated) });
    }
    const store = getLocalStore();
    const item = store.discussions.find((d) => d.id === req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found.' });
    item.upvotes += 1;
    persistLocal();
    res.json({ discussion: item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/discussions/:id/replies', requireAuth, async (req, res) => {
  try {
    const { body } = req.body;
    if (!body) return res.status(400).json({ error: 'Reply body is required.' });
    const reply = { author: req.user.username, body: body.trim(), createdAt: new Date().toISOString() };
    if (dbState.mode === 'mongodb') {
      const updated = await Discussion.findByIdAndUpdate(req.params.id, { $push: { replies: reply } }, { new: true });
      if (!updated) return res.status(404).json({ error: 'Not found.' });
      return res.json({ discussion: formatDisc(updated) });
    }
    const store = getLocalStore();
    const item = store.discussions.find((d) => d.id === req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found.' });
    item.replies.push(reply);
    persistLocal();
    res.json({ discussion: item });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/leaderboard', async (_req, res) => {
  const store = getLocalStore();
  const contributors = [...store.users]
    .sort((a, b) => (b.contributions || 0) - (a.contributions || 0))
    .map(({ passwordHash, email, ...pub }) => pub);
  res.json({ contributors });
});

router.get('/roadmap', (_req, res) => {
  res.json({ roadmap: getLocalStore().roadmap || [] });
});

router.post('/roadmap/:id/vote', (req, res) => {
  const store = getLocalStore();
  const item = (store.roadmap || []).find((r) => r.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Roadmap item not found.' });
  item.votes += 1;
  persistLocal();
  res.json({ item });
});

export default router;
