import express from 'express';

const router = express.Router();

router.get('/status', async (req, res) => {
  const aiUrl = req.query.aiUrl || process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 2500);
    const resp = await fetch(`${aiUrl.replace(/\/$/, '')}/health`, { signal: controller.signal });
    clearTimeout(t);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    res.json({ connected: true, aiUrl, ...data });
  } catch (err) {
    res.json({
      connected: false,
      aiUrl,
      error: `FastAPI AI service not reachable at ${aiUrl}. Start ai-service/main.py or configure AI_SERVICE_URL in Settings.`,
    });
  }
});

export default router;
