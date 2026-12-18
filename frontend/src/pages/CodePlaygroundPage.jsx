import { useEffect, useState } from 'react';
import { Search, Plus, ExternalLink, X, Info } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import CodeBlock from '../components/common/CodeBlock';

const HARDWARE_FILTERS = ['All', 'ESP32-CAM', 'OLED Display', 'FastAPI Backend', 'ESP32-S3'];

export default function CodePlaygroundPage() {
  const [snippets, setSnippets] = useState([]);
  const [hardware, setHardware] = useState('All');
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    title: '',
    category: 'Firmware',
    hardware: 'ESP32-CAM',
    language: 'cpp',
    description: '',
    code: '',
    githubUrl: '',
  });

  const { user } = useAuth();
  const { addToast } = useToast();

  const fetchSnippets = async () => {
    try {
      const params = new URLSearchParams();
      if (hardware !== 'All') params.set('hardware', hardware);
      if (search) params.set('search', search);
      const res = await api.get(`/snippets?${params.toString()}`);
      setSnippets(res.snippets || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, [hardware]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return addToast('Please sign in to submit a code example.', 'info');
    try {
      const res = await api.post('/snippets', form);
      setSnippets((prev) => [res.snippet, ...prev]);
      setShowAdd(false);
      addToast('Code example added!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Firmware & AI Snippets</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">Code Playground</h1>
          <p className="text-sm text-ov-muted mt-1">
            Browse, copy, and share verified Arduino IDE, ESP32-CAM, sensor, and FastAPI code templates.
          </p>
        </div>
        <button onClick={() => setShowAdd(true)} className="ov-btn-primary shrink-0">
          <Plus className="w-4 h-4" /> Submit Example
        </button>
      </div>

      <div className="p-3.5 rounded-xl bg-ov-surface border border-ov-border flex items-center gap-2.5 text-xs text-ov-muted">
        <Info className="w-4 h-4 text-[#83E1B1] shrink-0" />
        <span>
          Note: Copy snippets into Arduino IDE 2.x or PlatformIO to compile and flash over USB/FTDI. Direct in-browser WebSerial flashing is planned on the OpenVision Roadmap.
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-ov-muted absolute left-3.5 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchSnippets()}
            placeholder="Search firmware templates..."
            className="ov-input !pl-10"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {HARDWARE_FILTERS.map((hw) => (
            <button
              key={hw}
              onClick={() => setHardware(hw)}
              className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                hardware === hw
                  ? 'bg-[#83E1B1]/15 border-[#83E1B1] text-[#83E1B1]'
                  : 'bg-ov-surface border-ov-border text-ov-muted hover:text-ov-text'
              }`}
            >
              {hw}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {snippets.map((s) => (
          <div key={s.id || s._id} className="ov-card p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#83E1B1]/15 text-[#83E1B1]">{s.hardware}</span>
                  <span className="text-ov-muted">{s.category}</span>
                  <span className="text-ov-muted">• by @{s.author}</span>
                </div>
                <h2 className="font-display font-bold text-xl text-ov-text mt-1">{s.title}</h2>
                <p className="text-sm text-ov-muted mt-1">{s.description}</p>
              </div>
              {s.githubUrl && (
                <a href={s.githubUrl} target="_blank" rel="noreferrer" className="ov-btn-secondary !py-1.5 !px-3 text-xs">
                  GitHub <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <CodeBlock code={s.code} language={s.language} title={`${s.title} (${s.language})`} />
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="ov-card max-w-lg w-full p-6 space-y-4 relative">
            <button type="button" onClick={() => setShowAdd(false)} className="absolute top-4 right-4 text-ov-muted">
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-display font-bold text-xl text-ov-text">Submit Code Snippet</h2>
            <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="ov-input" />
            <div className="grid grid-cols-2 gap-3">
              <select value={form.hardware} onChange={(e) => setForm({ ...form, hardware: e.target.value })} className="ov-input">
                {HARDWARE_FILTERS.filter((h) => h !== 'All').map((h) => <option key={h}>{h}</option>)}
              </select>
              <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} className="ov-input">
                <option value="cpp">cpp</option>
                <option value="python">python</option>
                <option value="javascript">javascript</option>
              </select>
            </div>
            <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="ov-input" />
            <textarea required rows={6} placeholder="Paste code here..." value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="ov-input font-mono text-xs" />
            <button type="submit" className="ov-btn-primary w-full">Publish Snippet</button>
          </form>
        </div>
      )}
    </div>
  );
}
