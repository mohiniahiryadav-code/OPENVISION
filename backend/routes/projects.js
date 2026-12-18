import express from 'express';
import { dbState } from '../config/db.js';
import { Project, getLocalStore, persistLocal } from '../data/store.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

function formatProject(p) {
  const obj = p.toObject ? p.toObject() : { ...p };
  obj.id = obj.id || String(obj._id);
  return obj;
}

router.get('/', async (req, res) => {
  try {
    const { search = '', category = '', difficulty = '', tech = '' } = req.query;
    let list = [];
    if (dbState.mode === 'mongodb') {
      list = (await Project.find().sort({ stars: -1 })).map(formatProject);
    } else {
      list = [...getLocalStore().projects].sort((a, b) => b.stars - a.stars);
    }

    const q = search.toLowerCase().trim();
    const filtered = list.filter((p) => {
      if (category && category !== 'All' && p.category !== category) return false;
      if (difficulty && difficulty !== 'All' && p.difficulty !== difficulty) return false;
      if (tech && tech !== 'All' && !p.techStack.some((t) => t.toLowerCase().includes(tech.toLowerCase()))) return false;
      if (q) {
        const hay = `${p.name} ${p.summary} ${p.category} ${p.techStack.join(' ')} ${p.author}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    res.json({ projects: filtered });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:slugOrId', async (req, res) => {
  try {
    const key = req.params.slugOrId;
    let project = null;
    if (dbState.mode === 'mongodb') {
      project = await Project.findOne({ $or: [{ slug: key }, ...(key.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: key }] : [])] });
    } else {
      project = getLocalStore().projects.find((p) => p.slug === key || p.id === key);
    }
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    res.json({ project: formatProject(project) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, summary, description, category, difficulty, techStack, hardware, githubUrl, estimatedCostUsd, license } = req.body;
    if (!name || !summary || !category || !difficulty || !githubUrl) {
      return res.status(400).json({ error: 'Name, summary, category, difficulty, and GitHub URL are required.' });
    }
    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;
    const payload = {
      slug,
      name: name.trim(),
      summary: summary.trim(),
      description: (description || summary).trim(),
      category,
      difficulty,
      techStack: Array.isArray(techStack) ? techStack : String(techStack || '').split(',').map((s) => s.trim()).filter(Boolean),
      hardware: Array.isArray(hardware) ? hardware : String(hardware || '').split(',').map((s) => s.trim()).filter(Boolean),
      githubUrl: githubUrl.trim(),
      docsUrl: '/docs',
      stars: 1,
      forks: 0,
      contributors: [req.user.username],
      author: req.user.name,
      license: license || 'MIT',
      estimatedCostUsd: Number(estimatedCostUsd) || 35,
      featured: false,
    };

    if (dbState.mode === 'mongodb') {
      const created = await Project.create(payload);
      return res.status(201).json({ project: formatProject(created) });
    }
    const store = getLocalStore();
    const created = { id: `prj_${Date.now()}`, ...payload, createdAt: new Date().toISOString() };
    store.projects.unshift(created);
    persistLocal();
    res.status(201).json({ project: created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/fork', requireAuth, async (req, res) => {
  try {
    const id = req.params.id;
    if (dbState.mode === 'mongodb') {
      const updated = await Project.findByIdAndUpdate(id, { $inc: { forks: 1 } }, { new: true });
      if (!updated) return res.status(404).json({ error: 'Project not found.' });
      return res.json({ project: formatProject(updated) });
    }
    const store = getLocalStore();
    const p = store.projects.find((item) => item.id === id || item.slug === id);
    if (!p) return res.status(404).json({ error: 'Project not found.' });
    p.forks += 1;
    persistLocal();
    res.json({ project: p });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/star', async (req, res) => {
  try {
    const id = req.params.id;
    if (dbState.mode === 'mongodb') {
      const updated = await Project.findByIdAndUpdate(id, { $inc: { stars: 1 } }, { new: true });
      if (!updated) return res.status(404).json({ error: 'Project not found.' });
      return res.json({ project: formatProject(updated) });
    }
    const store = getLocalStore();
    const p = store.projects.find((item) => item.id === id || item.slug === id);
    if (!p) return res.status(404).json({ error: 'Project not found.' });
    p.stars += 1;
    persistLocal();
    res.json({ project: p });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
