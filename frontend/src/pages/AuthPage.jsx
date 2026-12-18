import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Glasses, Github, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

export default function AuthPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [githubUsername, setGithubUsername] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [oauthStatus, setOauthStatus] = useState({ githubConfigured: false });

  const { login, register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/auth/oauth/status').then(setOauthStatus).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(email, password);
        addToast('Welcome back to OpenVision!', 'success');
      } else {
        await register({ name, username, email, password, githubUsername });
        addToast('Account created! Welcome to OpenVision.', 'success');
      }
      navigate('/profile');
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-14 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-xl bg-[#83E1B1]/15 border border-[#83E1B1]/40 flex items-center justify-center mx-auto">
          <Glasses className="w-6 h-6 text-[#83E1B1]" />
        </div>
        <h1 className="font-display font-bold text-2xl text-ov-text">
          {mode === 'login' ? 'Sign in to OpenVision' : 'Join the OpenVision Community'}
        </h1>
        <p className="text-xs text-ov-muted">Submit projects, save ESP32-CAM devices, and collaborate.</p>
      </div>

      <div className="ov-card p-6 space-y-5">
        <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-ov-surface border border-ov-border">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-2 rounded-md text-xs font-medium transition-colors ${
              mode === 'login' ? 'bg-[#83E1B1] text-[#080D0C]' : 'text-ov-muted'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`py-2 rounded-md text-xs font-medium transition-colors ${
              mode === 'register' ? 'bg-[#83E1B1] text-[#080D0C]' : 'text-ov-muted'
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <>
              <input required placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="ov-input" />
              <input required placeholder="Username (e.g. maker_alex)" value={username} onChange={(e) => setUsername(e.target.value)} className="ov-input" />
            </>
          )}
          <input
            required
            placeholder={mode === 'login' ? 'Email or Username' : 'Email Address'}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="ov-input"
          />
          <input
            required
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="ov-input"
          />
          {mode === 'register' && (
            <input placeholder="GitHub Username (optional)" value={githubUsername} onChange={(e) => setGithubUsername(e.target.value)} className="ov-input" />
          )}

          <button type="submit" disabled={submitting} className="ov-btn-primary w-full">
            {submitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="pt-3 border-t border-ov-border space-y-2">
          <div className="flex items-center justify-between text-xs text-ov-muted">
            <span className="inline-flex items-center gap-1.5"><Github className="w-4 h-4" /> GitHub OAuth</span>
            <span className="font-mono">{oauthStatus.githubConfigured ? 'Configured' : 'Not Configured'}</span>
          </div>
          {!oauthStatus.githubConfigured && (
            <p className="text-[11px] text-ov-muted flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 text-[#83E1B1] shrink-0 mt-0.5" />
              Set <code className="text-[#83E1B1]">GITHUB_CLIENT_ID</code> & <code className="text-[#83E1B1]">GITHUB_CLIENT_SECRET</code> in <code className="text-[#83E1B1]">backend/.env</code> to enable GitHub OAuth.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
