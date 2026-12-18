import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Radio, Play, Square, Camera, Maximize2, Plus, Trash2, QrCode,
  Wifi, WifiOff, AlertCircle, ShieldAlert, RefreshCw, Sparkles, History
} from 'lucide-react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';
import QRConfigModal from '../components/features/QRConfigModal';

export default function LiveDashboardPage() {
  const [devices, setDevices] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [streamUrl, setStreamUrl] = useState('http://192.168.1.45:81/stream');
  const [isStreaming, setIsStreaming] = useState(false);
  const [simulationMode, setSimulationMode] = useState(false);
  const [streamError, setStreamError] = useState('');
  const [probing, setProbing] = useState(false);
  const [telemetry, setTelemetry] = useState(null);
  const [resolution, setResolution] = useState('VGA (640x480)');
  const [brightness, setBrightness] = useState(0);
  const [qrDevice, setQrDevice] = useState(null);
  const [snapshots, setSnapshots] = useState([]);

  // Add device form
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIp, setNewIp] = useState('192.168.1.45');
  const [newBoard, setNewBoard] = useState('AI-Thinker ESP32-CAM');

  const streamBoxRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const simTimerRef = useRef(null);

  const { addToast } = useToast();
  const navigate = useNavigate();

  const loadDevices = async () => {
    try {
      const res = await api.get('/devices');
      const list = res.devices || [];
      setDevices(list);
      if (list.length > 0 && !selectedDevice) {
        setSelectedDevice(list[0]);
        setStreamUrl(list[0].streamUrl);
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadDevices();
    return () => {
      if (simTimerRef.current) clearInterval(simTimerRef.current);
    };
  }, []);

  // Simulation canvas renderer (explicitly labeled Simulation Mode)
  useEffect(() => {
    if (!simulationMode || !isStreaming) {
      if (simTimerRef.current) clearInterval(simTimerRef.current);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frame = 0;

    simTimerRef.current = setInterval(() => {
      frame += 1;
      ctx.fillStyle = '#080D0C';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid
      ctx.strokeStyle = 'rgba(131, 225, 177, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Moving synthetic target box
      const bx = 180 + Math.sin(frame * 0.05) * 110;
      const by = 140 + Math.cos(frame * 0.04) * 50;
      ctx.strokeStyle = '#83E1B1';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, 140, 100);

      ctx.fillStyle = '#83E1B1';
      ctx.font = '12px monospace';
      ctx.fillText('SIMULATION MODE — NO HARDWARE CONNECTED', 20, 30);
      ctx.fillStyle = '#9BAAA3';
      ctx.fillText(`Frame #${frame} | ${resolution} | 15 FPS (Synthetic)`, 20, 52);
    }, 66);

    return () => clearInterval(simTimerRef.current);
  }, [simulationMode, isStreaming, resolution]);

  const handleStartStream = async () => {
    setStreamError('');
    if (simulationMode) {
      setIsStreaming(true);
      addToast('Started clearly labeled Simulation Mode.', 'info');
      return;
    }

    setProbing(true);
    try {
      // Probe status or stream endpoint via backend to report helpful errors
      const statusUrl = selectedDevice?.statusUrl || streamUrl.replace(':81/stream', '/status');
      const probe = await api.post('/devices/probe', { url: statusUrl });
      if (probe.telemetry) setTelemetry(probe.telemetry);
      if (!probe.reachable) {
        setStreamError(
          probe.error || `Device at ${streamUrl} did not respond. Verify ESP32-CAM is powered on and on the same Wi-Fi.`
        );
      }
      // Still allow MJPEG <img> attempt so browser tries direct LAN stream even if /status isn't implemented
      setIsStreaming(true);
      if (selectedDevice) {
        const updated = await api.post(`/devices/${selectedDevice.id || selectedDevice._id}/activity`, {
          event: 'Stream Started',
          details: streamUrl,
        });
        setSelectedDevice(updated.device);
      }
    } catch (err) {
      setStreamError(err.message);
    } finally {
      setProbing(false);
    }
  };

  const handleStopStream = async () => {
    setIsStreaming(false);
    setStreamError('');
    if (selectedDevice && !simulationMode) {
      api
        .post(`/devices/${selectedDevice.id || selectedDevice._id}/activity`, {
          event: 'Stream Stopped',
          details: 'User disconnected stream',
        })
        .then((res) => setSelectedDevice(res.device))
        .catch(() => {});
    }
  };

  const handleCaptureSnapshot = () => {
    if (!isStreaming) return addToast('Start the stream before capturing a snapshot.', 'info');

    try {
      let dataUrl = null;
      if (simulationMode && canvasRef.current) {
        dataUrl = canvasRef.current.toDataURL('image/jpeg', 0.9);
      } else if (imgRef.current) {
        const temp = document.createElement('canvas');
        temp.width = imgRef.current.naturalWidth || 640;
        temp.height = imgRef.current.naturalHeight || 480;
        const ctx = temp.getContext('2d');
        ctx.drawImage(imgRef.current, 0, 0, temp.width, temp.height);
        dataUrl = temp.toDataURL('image/jpeg', 0.92);
      }
      if (dataUrl) {
        const snap = { id: Date.now(), url: dataUrl, timestamp: new Date().toLocaleTimeString(), simulated: simulationMode };
        setSnapshots((prev) => [snap, ...prev].slice(0, 6));
        addToast('Snapshot captured locally!', 'success');
      }
    } catch {
      addToast('Browser blocked canvas export due to CORS. Ensure ESP32-CAM sends Access-Control-Allow-Origin: *.', 'error');
    }
  };

  const sendToAiLab = (snap) => {
    sessionStorage.setItem('ov_ai_snapshot', snap.url);
    navigate('/ai-lab');
  };

  const handleAddDevice = async (e) => {
    e.preventDefault();
    try {
      const cleanIp = newIp.trim();
      const res = await api.post('/devices', {
        name: newName,
        boardType: newBoard,
        ipAddress: cleanIp,
        streamUrl: cleanIp.startsWith('http') ? cleanIp : `http://${cleanIp}:81/stream`,
      });
      setDevices((prev) => [res.device, ...prev]);
      setSelectedDevice(res.device);
      setStreamUrl(res.device.streamUrl);
      setShowAdd(false);
      setNewName('');
      addToast('Device configuration saved!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDeleteDevice = async (id) => {
    try {
      await api.del(`/devices/${id}`);
      const remaining = devices.filter((d) => (d.id || d._id) !== id);
      setDevices(remaining);
      if ((selectedDevice?.id || selectedDevice?._id) === id) {
        setSelectedDevice(remaining[0] || null);
        setIsStreaming(false);
      }
      addToast('Device removed.', 'info');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const toggleFullscreen = () => {
    if (!streamBoxRef.current) return;
    if (!document.fullscreenElement) {
      streamBoxRef.current.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header & Privacy Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Local Wi-Fi Telemetry</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">Live Smart Glasses Dashboard</h1>
          <p className="text-sm text-ov-muted mt-1">
            Connect directly to your ESP32-CAM MJPEG stream over local Wi-Fi. Camera never activates without your action.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-ov-border bg-ov-surface text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={simulationMode}
              onChange={(e) => {
                setIsStreaming(false);
                setStreamError('');
                setSimulationMode(e.target.checked);
              }}
              className="accent-[#83E1B1]"
            />
            <span className="font-mono text-ov-text">Simulation Mode (No Hardware)</span>
          </label>
          <button onClick={() => setShowAdd((s) => !s)} className="ov-btn-primary">
            <Plus className="w-4 h-4" /> Add Device
          </button>
        </div>
      </div>

      {/* Add Device Form */}
      {showAdd && (
        <form onSubmit={handleAddDevice} className="ov-card p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div>
            <label className="block text-xs text-ov-muted mb-1">Device Name</label>
            <input required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="My Glasses #1" className="ov-input" />
          </div>
          <div>
            <label className="block text-xs text-ov-muted mb-1">Local IP or Stream URL</label>
            <input required value={newIp} onChange={(e) => setNewIp(e.target.value)} placeholder="192.168.1.45" className="ov-input" />
          </div>
          <div>
            <label className="block text-xs text-ov-muted mb-1">Board Type</label>
            <select value={newBoard} onChange={(e) => setNewBoard(e.target.value)} className="ov-input">
              <option>AI-Thinker ESP32-CAM</option>
              <option>ESP32-S3-EYE</option>
              <option>XIAO ESP32S3 Sense</option>
            </select>
          </div>
          <button type="submit" className="ov-btn-primary">Save Device</button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Video Feed & Camera Controls */}
        <div className="lg:col-span-8 space-y-5">
          <div ref={streamBoxRef} className="ov-card overflow-hidden">
            {/* Stream Top Bar */}
            <div className="px-4 py-3 border-b border-ov-border bg-ov-surface flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                {isStreaming ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-mono">
                    <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                    {simulationMode ? 'SIMULATED STREAM' : 'LIVE STREAMING'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ov-card border border-ov-border text-ov-muted text-xs font-mono">
                    <WifiOff className="w-3 h-3" /> STANDBY
                  </span>
                )}
                <span className="text-xs font-mono text-ov-muted truncate max-w-[220px] sm:max-w-xs">
                  {simulationMode ? 'Synthetic Test Pattern' : streamUrl}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {!isStreaming ? (
                  <button onClick={handleStartStream} disabled={probing} className="ov-btn-primary !py-1.5 !px-3 text-xs">
                    <Play className="w-3.5 h-3.5" /> {probing ? 'Connecting...' : 'Start Stream'}
                  </button>
                ) : (
                  <button onClick={handleStopStream} className="px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/40 text-red-300 hover:bg-red-500/30 text-xs font-medium inline-flex items-center gap-1.5">
                    <Square className="w-3.5 h-3.5" /> Disconnect
                  </button>
                )}
                <button onClick={handleCaptureSnapshot} className="ov-btn-secondary !py-1.5 !px-3 text-xs">
                  <Camera className="w-3.5 h-3.5" /> Capture
                </button>
                <button onClick={toggleFullscreen} className="p-1.5 rounded-lg border border-ov-border bg-ov-card text-ov-muted hover:text-ov-text" title="Fullscreen">
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Viewport */}
            <div className="relative bg-[#050807] aspect-video flex items-center justify-center">
              {!isStreaming ? (
                <div className="text-center p-6 space-y-3 max-w-md">
                  <Radio className="w-10 h-10 text-[#83E1B1]/50 mx-auto" />
                  <h3 className="font-display font-bold text-lg text-ov-text">Camera Stream Inactive</h3>
                  <p className="text-xs text-ov-muted leading-relaxed">
                    For your privacy, the camera never activates automatically. Enter your ESP32-CAM MJPEG URL below and click <strong>Start Stream</strong>, or enable <strong>Simulation Mode</strong> to test the interface.
                  </p>
                </div>
              ) : simulationMode ? (
                <canvas ref={canvasRef} width={640} height={360} className="w-full h-full object-contain" />
              ) : (
                <img
                  ref={imgRef}
                  src={streamUrl}
                  alt="ESP32-CAM Live Stream"
                  crossOrigin="anonymous"
                  onError={() =>
                    setStreamError(
                      `Unable to load MJPEG stream from ${streamUrl}. Check Wi-Fi connection, IP address, and ensure ESP32-CAM firmware is running.`
                    )
                  }
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            {streamError && (
              <div className="p-3.5 bg-amber-500/10 border-t border-amber-500/30 flex items-start justify-between gap-3 text-xs text-amber-200">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{streamError}</span>
                </div>
                <button onClick={handleStartStream} className="inline-flex items-center gap-1 text-[#83E1B1] hover:underline shrink-0">
                  <RefreshCw className="w-3.5 h-3.5" /> Retry
                </button>
              </div>
            )}
          </div>

          {/* Endpoint & Camera Controls */}
          <div className="ov-card p-5 space-y-4">
            <h3 className="font-display font-bold text-base text-ov-text">Stream Endpoint & Camera Controls</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs text-ov-muted mb-1">MJPEG Stream URL</label>
                <input
                  value={streamUrl}
                  onChange={(e) => setStreamUrl(e.target.value)}
                  placeholder="http://192.168.1.45:81/stream"
                  className="ov-input font-mono"
                />
              </div>
              <div>
                <label className="block text-xs text-ov-muted mb-1">Resolution</label>
                <select value={resolution} onChange={(e) => setResolution(e.target.value)} className="ov-input">
                  <option>QVGA (320x240)</option>
                  <option>VGA (640x480)</option>
                  <option>SVGA (800x600)</option>
                  <option>HD (1280x720)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-ov-border text-xs">
              <div className="flex items-center gap-3">
                <span className="text-ov-muted">Brightness ({brightness}):</span>
                <input
                  type="range"
                  min={-2}
                  max={2}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="accent-[#83E1B1]"
                />
              </div>
              <div className="text-ov-muted font-mono">
                {telemetry ? `RSSI: ${telemetry.rssi} dBm | Quality: ${telemetry.quality}` : 'Telemetry: Waiting for /status'}
              </div>
            </div>
          </div>

          {/* Captured Snapshots */}
          {snapshots.length > 0 && (
            <div className="ov-card p-5 space-y-3">
              <h3 className="font-display font-bold text-base text-ov-text">Captured Snapshots (Local Browser Only)</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {snapshots.map((snap) => (
                  <div key={snap.id} className="rounded-lg overflow-hidden border border-ov-border bg-ov-surface">
                    <img src={snap.url} alt="Snapshot" className="w-full h-28 object-cover" />
                    <div className="p-2 flex items-center justify-between text-[11px]">
                      <span className="font-mono text-ov-muted">{snap.timestamp}</span>
                      <button
                        onClick={() => sendToAiLab(snap)}
                        className="text-[#83E1B1] hover:underline inline-flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" /> Analyze
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Device Management & Activity History */}
        <div className="lg:col-span-4 space-y-5">
          <div className="ov-card p-5 space-y-4">
            <h3 className="font-display font-bold text-base text-ov-text flex items-center gap-2">
              <Wifi className="w-4 h-4 text-[#83E1B1]" /> Saved Devices
            </h3>
            <div className="space-y-2.5">
              {devices.map((dev) => {
                const did = dev.id || dev._id;
                const active = (selectedDevice?.id || selectedDevice?._id) === did;
                return (
                  <div
                    key={did}
                    onClick={() => {
                      setSelectedDevice(dev);
                      setStreamUrl(dev.streamUrl);
                    }}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      active ? 'bg-[#83E1B1]/10 border-[#83E1B1]' : 'bg-ov-surface border-ov-border hover:border-ov-accent/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-ov-text">{dev.name}</div>
                        <div className="text-[11px] font-mono text-ov-muted">{dev.ipAddress} • {dev.boardType}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setQrDevice(dev);
                          }}
                          className="p-1.5 rounded hover:bg-ov-card text-ov-muted hover:text-[#83E1B1]"
                          title="QR Config"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteDevice(did);
                          }}
                          className="p-1.5 rounded hover:bg-ov-card text-ov-muted hover:text-red-400"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Privacy Guarantee */}
          <div className="ov-card p-5 space-y-2 border-[#83E1B1]/30">
            <div className="flex items-center gap-2 text-xs font-mono text-[#83E1B1] uppercase">
              <ShieldAlert className="w-4 h-4" /> Privacy Controls
            </div>
            <p className="text-xs text-ov-muted leading-relaxed">
              Video streams directly from your ESP32-CAM to your browser on your local Wi-Fi. Snapshots remain in browser memory until you explicitly send one to the AI Vision Lab.
            </p>
          </div>

          {/* Activity History */}
          {selectedDevice?.activityHistory?.length > 0 && (
            <div className="ov-card p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-display font-bold text-ov-text">
                <History className="w-4 h-4 text-[#83E1B1]" /> Device Activity History
              </div>
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {selectedDevice.activityHistory.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-ov-surface border border-ov-border text-xs">
                    <div className="font-medium text-ov-text">{item.event}</div>
                    <div className="text-[11px] font-mono text-ov-muted truncate">{item.details}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <QRConfigModal device={qrDevice} onClose={() => setQrDevice(null)} />
    </div>
  );
}
