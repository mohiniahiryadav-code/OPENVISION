import { useEffect, useState } from 'react';
import { Settings, Sun, Moon, Server, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { addToast } = useToast();
  const [aiUrl, setAiUrl] = useState(() => localStorage.getItem('ov_ai_url') || 'http://127.0.0.1:8000');
  const [health, setHealth] = useState(null);

  useEffect(() => {
    api.get('/health').then(setHealth).catch(() => {});
  }, []);

  const saveSettings = (e) => {
    e.preventDefault();
    localStorage.setItem('ov_ai_url', aiUrl);
    addToast('Preferences saved locally.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Configuration</span>
        <h1 className="font-display font-bold text-3xl text-ov-text mt-1 flex items-center gap-2.5">
          <Settings className="w-7 h-7 text-[#83E1B1]" /> Platform Settings
        </h1>
      </div>

      {/* Appearance */}
      <div className="ov-card p-6 space-y-4">
        <h2 className="font-display font-bold text-lg text-ov-text">Appearance</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setTheme('dark')}
            className={`px-4 py-2.5 rounded-lg border text-sm inline-flex items-center gap-2 ${
              theme === 'dark' ? 'border-[#83E1B1] bg-[#83E1B1]/15 text-[#83E1B1]' : 'border-ov-border text-ov-muted'
            }`}
          >
            <Moon className="w-4 h-4" /> Dark Theme
          </button>
          <button
            onClick={() => setTheme('light')}
            className={`px-4 py-2.5 rounded-lg border text-sm inline-flex items-center gap-2 ${
              theme === 'light' ? 'border-[#83E1B1] bg-[#83E1B1]/15 text-[#83E1B1]' : 'border-ov-border text-ov-muted'
            }`}
          >
            <Sun className="w-4 h-4" /> Light Theme
          </button>
        </div>
      </div>

      {/* Service Endpoints */}
      <form onSubmit={saveSettings} className="ov-card p-6 space-y-4">
        <h2 className="font-display font-bold text-lg text-ov-text flex items-center gap-2">
          <Server className="w-5 h-5 text-[#83E1B1]" /> AI & Backend Integration
        </h2>
        <div>
          <label className="block text-xs text-ov-muted mb-1">FastAPI AI Vision Service URL</label>
          <input value={aiUrl} onChange={(e) => setAiUrl(e.target.value)} className="ov-input font-mono" />
        </div>
        <button type="submit" className="ov-btn-primary">Save Preferences</button>
      </form>

      {/* Environment Status */}
      <div className="ov-card p-6 space-y-3">
        <h2 className="font-display font-bold text-lg text-ov-text flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#83E1B1]" /> Backend & Environment Status
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3 rounded-lg bg-ov-surface border border-ov-border">
            <span className="text-ov-muted block">API Status</span>
            <span className="text-[#83E1B1]">{health ? 'Online' : 'Checking...'}</span>
          </div>
          <div className="p-3 rounded-lg bg-ov-surface border border-ov-border">
            <span className="text-ov-muted block">Database Mode</span>
            <span className="text-ov-text">{health?.databaseMode || '—'}</span>
          </div>
        </div>
        <p className="text-xs text-ov-muted">
          Required backend environment variables: <code className="text-[#83E1B1]">MONGODB_URI</code>, <code className="text-[#83E1B1]">JWT_SECRET</code>, <code className="text-[#83E1B1]">AI_SERVICE_URL</code>, and optional <code className="text-[#83E1B1]">GITHUB_CLIENT_ID</code> / <code className="text-[#83E1B1]">GITHUB_CLIENT_SECRET</code>.
        </p>
      </div>
    </div>
  );
}
