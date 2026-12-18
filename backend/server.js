import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB, dbState } from './config/db.js';
import { initStore } from './data/store.js';

import authRoutes from './routes/auth.js';
import projectRoutes from './routes/projects.js';
import deviceRoutes from './routes/devices.js';
import communityRoutes from './routes/community.js';
import snippetRoutes from './routes/snippets.js';
import aiRoutes from './routes/ai.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'openvision-api',
    databaseMode: dbState.mode,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/snippets', snippetRoutes);
app.use('/api/ai', aiRoutes);

async function start() {
  await connectDB(process.env.MONGODB_URI);
  await initStore();
  app.listen(PORT, () => {
    console.log(`[OpenVision API] Running on http://localhost:${PORT} (DB mode: ${dbState.mode})`);
  });
}

start();
