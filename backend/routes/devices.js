import express from 'express';
import { dbState } from '../config/db.js';
import { Device, getLocalStore, persistLocal } from '../data/store.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

function formatDevice(d) {
  const obj = d.toObject ? d.toObject() : { ...d };
  obj.id = obj.id || String(obj._id);
  return obj;
}

router.get('/', optionalAuth, async (req, res) => {
  try {
    if (dbState.mode === 'mongodb') {
      const filter = req.user ? { ownerId: req.user.id } : {};
      const devices = await Device.find(filter).sort({ updatedAt: -1 });
      return res.json({ devices: devices.map(formatDevice) });
    }
    const store = getLocalStore();
    const devices = req.user
      ? store.devices.filter((d) => d.ownerId === req.user.id || d.ownerId === 'usr_core_1')
      : store.devices;
    res.json({ devices });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', optionalAuth, async (req, res) => {
  try {
    const { name, boardType, ipAddress, streamUrl, snapshotUrl, statusUrl, resolution } = req.body;
    if (!name || !streamUrl) {
      return res.status(400).json({ error: 'Device name and stream URL are required.' });
    }
    const cleanIp = ipAddress || (() => {
      try { return new URL(streamUrl).hostname; } catch { return '192.168.1.45'; }
    })();

    const payload = {
      ownerId: req.user?.id || 'guest',
      name: name.trim(),
      boardType: boardType || 'AI-Thinker ESP32-CAM',
      ipAddress: cleanIp,
      streamUrl: streamUrl.trim(),
      snapshotUrl: snapshotUrl || `http://${cleanIp}/capture`,
      statusUrl: statusUrl || `http://${cleanIp}/status`,
      resolution: resolution || 'VGA (640x480)',
      lastConnectedAt: null,
      activityHistory: [
        { event: 'Device Registered', timestamp: new Date().toISOString(), details: `Stream: ${streamUrl.trim()}` },
      ],
    };

    if (dbState.mode === 'mongodb') {
      const created = await Device.create(payload);
      return res.status(201).json({ device: formatDevice(created) });
    }
    const store = getLocalStore();
    const created = { id: `dev_${Date.now()}`, ...payload };
    store.devices.unshift(created);
    persistLocal();
    res.status(201).json({ device: created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:id/activity', optionalAuth, async (req, res) => {
  try {
    const { event, details } = req.body;
    const entry = { event: event || 'Status Check', timestamp: new Date().toISOString(), details: details || '' };
    if (dbState.mode === 'mongodb') {
      const updated = await Device.findByIdAndUpdate(
        req.params.id,
        { $push: { activityHistory: { $each: [entry], $position: 0, $slice: 25 } }, lastConnectedAt: new Date() },
        { new: true }
      );
      if (!updated) return res.status(404).json({ error: 'Device not found.' });
      return res.json({ device: formatDevice(updated) });
    }
    const store = getLocalStore();
    const dev = store.devices.find((d) => d.id === req.params.id);
    if (!dev) return res.status(404).json({ error: 'Device not found.' });
    dev.activityHistory = [entry, ...(dev.activityHistory || [])].slice(0, 25);
    dev.lastConnectedAt = entry.timestamp;
    persistLocal();
    res.json({ device: dev });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', optionalAuth, async (req, res) => {
  try {
    if (dbState.mode === 'mongodb') {
      await Device.findByIdAndDelete(req.params.id);
      return res.json({ deleted: true });
    }
    const store = getLocalStore();
    store.devices = store.devices.filter((d) => d.id !== req.params.id);
    persistLocal();
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Real network probe to check if an ESP32-CAM status/stream endpoint is reachable
router.post('/probe', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'Target URL is required.' });
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    const response = await fetch(url, { method: 'GET', signal: controller.signal });
    clearTimeout(timeout);
    const contentType = response.headers.get('content-type') || '';
    let telemetry = null;
    if (contentType.includes('application/json')) {
      telemetry = await response.json();
    }
    res.json({
      reachable: response.ok,
      statusCode: response.status,
      contentType,
      telemetry,
    });
  } catch (err) {
    res.json({
      reachable: false,
      error: err.name === 'AbortError' ? 'Connection timed out after 3s. Ensure ESP32-CAM is powered on and on the same Wi-Fi.' : err.message,
    });
  }
});

export default router;
