import { useEffect, useState } from 'react';
import { Sparkles, Upload, Cpu, CheckCircle2, AlertTriangle, Clock, Send } from 'lucide-react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';

const TASKS = [
  { id: 'object_detection', label: 'Object Detection' },
  { id: 'classification', label: 'Image Classification' },
  { id: 'ocr', label: 'Text Recognition (OCR)' },
  { id: 'scene_description', label: 'Scene Description' },
  { id: 'vqa', label: 'Visual Q&A' },
];

export default function AiVisionLabPage() {
  const [aiStatus, setAiStatus] = useState({ connected: false, checking: true });
  const [aiUrl, setAiUrl] = useState(() => localStorage.getItem('ov_ai_url') || 'http://127.0.0.1:8000');
  const [task, setTask] = useState('object_detection');
  const [question, setQuestion] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const { addToast } = useToast();

  const checkAiHealth = async (targetUrl = aiUrl) => {
    setAiStatus((s) => ({ ...s, checking: true }));
    try {
      const res = await api.get(`/ai/status?aiUrl=${encodeURIComponent(targetUrl)}`);
      setAiStatus({ ...res, checking: false });
    } catch {
      setAiStatus({ connected: false, checking: false, aiUrl: targetUrl });
    }
  };

  useEffect(() => {
    checkAiHealth();
    const savedSnap = sessionStorage.getItem('ov_ai_snapshot');
    if (savedSnap) {
      setImagePreview(savedSnap);
      fetch(savedSnap)
        .then((r) => r.blob())
        .then((blob) => setImageFile(new File([blob], 'glasses-snapshot.jpg', { type: 'image/jpeg' })))
        .catch(() => {});
      sessionStorage.removeItem('ov_ai_snapshot');
    }
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (!imageFile) {
      return addToast('Please upload an image or capture a snapshot from the Live Dashboard.', 'info');
    }
    if (!aiStatus.connected) {
      return addToast('FastAPI AI service is offline. Start ai-service/main.py or configure URL in Settings.', 'error');
    }

    setAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('file', imageFile);
      formData.append('task', task);
      if (question) formData.append('question', question);

      const resp = await fetch(`${aiUrl.replace(/\/$/, '')}/analyze`, {
        method: 'POST',
        body: formData,
      });
      if (!resp.ok) throw new Error(`AI Service returned HTTP ${resp.status}`);
      const data = await resp.json();
      setResult(data);
      setHistory((prev) => [{ id: Date.now(), task, ...data }, ...prev].slice(0, 8));
      addToast('Analysis complete!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Experimental Computer Vision</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">AI Vision Lab</h1>
          <p className="text-sm text-ov-muted mt-1">
            Modular FastAPI + OpenCV workspace for object detection, OCR, scene analysis, and visual Q&A.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {aiStatus.connected ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#83E1B1]/15 border border-[#83E1B1]/40 text-xs font-mono text-[#83E1B1]">
              <CheckCircle2 className="w-4 h-4" /> FastAPI Online (OpenCV {aiStatus.opencv_version})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-xs font-mono text-amber-300">
              <AlertTriangle className="w-4 h-4" /> AI Service Offline — Start ai-service/main.py
            </span>
          )}
        </div>
      </div>

      {/* Modular Endpoint Config Bar */}
      <div className="ov-card p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-mono text-ov-muted shrink-0">
          <Cpu className="w-4 h-4 text-[#83E1B1]" /> FastAPI Endpoint:
        </div>
        <input
          value={aiUrl}
          onChange={(e) => {
            setAiUrl(e.target.value);
            localStorage.setItem('ov_ai_url', e.target.value);
          }}
          className="ov-input font-mono flex-1"
        />
        <button onClick={() => checkAiHealth(aiUrl)} className="ov-btn-secondary shrink-0">
          Check Connection
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Column */}
        <div className="lg:col-span-6 ov-card p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {TASKS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTask(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  task === t.id
                    ? 'bg-[#83E1B1]/15 border-[#83E1B1] text-[#83E1B1]'
                    : 'bg-ov-surface border-ov-border text-ov-muted hover:text-ov-text'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <label className="block border-2 border-dashed border-ov-border hover:border-[#83E1B1]/60 rounded-xl p-6 text-center cursor-pointer transition-colors bg-ov-surface/50">
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="max-h-64 mx-auto rounded-lg object-contain" />
            ) : (
              <div className="space-y-2 py-6">
                <Upload className="w-8 h-8 text-[#83E1B1] mx-auto" />
                <div className="text-sm font-medium text-ov-text">Upload frame or capture from Live Dashboard</div>
                <div className="text-xs text-ov-muted">Supports JPG, PNG, WebP</div>
              </div>
            )}
          </label>

          {task === 'vqa' && (
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a visual question about this frame..."
              className="ov-input"
            />
          )}

          <button onClick={handleAnalyze} disabled={analyzing || !imageFile} className="ov-btn-primary w-full">
            <Sparkles className="w-4 h-4" />
            {analyzing ? 'Running OpenCV / AI Pipeline...' : 'Run Analysis'}
          </button>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-6 space-y-5">
          <div className="ov-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-ov-text">AI Results Panel</h3>
              {result && (
                <span className="text-xs font-mono text-[#83E1B1]">{result.processing_ms} ms</span>
              )}
            </div>

            {!result ? (
              <div className="p-8 rounded-xl bg-ov-surface border border-ov-border text-center text-sm text-ov-muted space-y-2">
                <p>No analysis run yet.</p>
                <p className="text-xs">
                  Start <code className="text-[#83E1B1]">uvicorn main:app --port 8000</code> in <code className="text-[#83E1B1]">ai-service/</code> to run real OpenCV & modular model inference.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3.5 rounded-lg bg-ov-surface border border-ov-border text-sm text-ov-text">
                  {result.description}
                </div>

                {result.image_meta && (
                  <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded bg-ov-surface border border-ov-border">
                      <span className="text-ov-muted block text-[10px]">Resolution</span>
                      {result.image_meta.width}x{result.image_meta.height}
                    </div>
                    <div className="p-2.5 rounded bg-ov-surface border border-ov-border">
                      <span className="text-ov-muted block text-[10px]">Brightness</span>
                      {result.image_meta.mean_brightness}
                    </div>
                    <div className="p-2.5 rounded bg-ov-surface border border-ov-border">
                      <span className="text-ov-muted block text-[10px]">Edge Density</span>
                      {result.image_meta.edge_density}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase text-ov-muted">
                    Detected Regions / Objects ({result.detections?.length || 0})
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-1.5">
                    {(result.detections || []).map((d, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-ov-surface border border-ov-border flex items-center justify-between text-xs font-mono">
                        <span className="text-ov-text">{d.label} [{d.bbox.join(', ')}]</span>
                        <span className="text-[#83E1B1]">{(d.confidence * 100).toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {history.length > 0 && (
            <div className="ov-card p-5 space-y-3">
              <div className="text-sm font-display font-bold text-ov-text flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#83E1B1]" /> Analysis History
              </div>
              <div className="space-y-2 max-h-44 overflow-y-auto">
                {history.map((h) => (
                  <div key={h.id} className="p-2.5 rounded-lg bg-ov-surface border border-ov-border text-xs flex items-center justify-between">
                    <span className="font-mono text-ov-text">{h.task} • {h.detections?.length || 0} regions</span>
                    <span className="font-mono text-[#83E1B1]">{h.processing_ms} ms</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
