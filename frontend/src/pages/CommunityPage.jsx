import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ThumbsUp, Award, Map, Plus, X, Send, Megaphone } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const TYPES = ['All', 'Discussion', 'Q&A', 'Feature Request', 'Bug Report'];

export default function CommunityPage() {
  const [discussions, setDiscussions] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [roadmap, setRoadmap] = useState([]);
  const [filterType, setFilterType] = useState('All');
  const [showNew, setShowNew] = useState(false);
  const [replyText, setReplyText] = useState({});
  const [form, setForm] = useState({ type: 'Discussion', title: '', body: '', tags: '' });

  const { user } = useAuth();
  const { addToast } = useToast();

  const loadAll = async () => {
    try {
      const [dRes, lRes, rRes] = await Promise.all([
        api.get(`/community/discussions?type=${encodeURIComponent(filterType)}`),
        api.get('/community/leaderboard'),
        api.get('/community/roadmap'),
      ]);
      setDiscussions(dRes.discussions || []);
      setLeaderboard(lRes.contributors || []);
      setRoadmap(rRes.roadmap || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadAll();
  }, [filterType]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!user) return addToast('Please sign in to post.', 'info');
    try {
      const res = await api.post('/community/discussions', form);
      setDiscussions((prev) => [res.discussion, ...prev]);
      setShowNew(false);
      setForm({ type: 'Discussion', title: '', body: '', tags: '' });
      addToast('Posted to community!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleUpvote = async (id) => {
    try {
      const res = await api.post(`/community/discussions/${id}/upvote`, {});
      setDiscussions((prev) => prev.map((d) => ((d.id || d._id) === id ? res.discussion : d)));
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleReply = async (id) => {
    if (!user) return addToast('Sign in to reply.', 'info');
    const body = replyText[id];
    if (!body?.trim()) return;
    try {
      const res = await api.post(`/community/discussions/${id}/replies`, { body });
      setDiscussions((prev) => prev.map((d) => ((d.id || d._id) === id ? res.discussion : d)));
      setReplyText((prev) => ({ ...prev, [id]: '' }));
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleVoteRoadmap = async (id) => {
    try {
      const res = await api.post(`/community/roadmap/${id}/vote`, {});
      setRoadmap((prev) => prev.map((r) => (r.id === id ? res.item : r)));
      addToast('Vote recorded!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Global Maker Network</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">Community & Roadmap</h1>
        </div>
        <div className="flex gap-3">
          <Link to="/contribute" className="ov-btn-secondary">Contribute Guide</Link>
          <button onClick={() => setShowNew(true)} className="ov-btn-primary">
            <Plus className="w-4 h-4" /> New Post
          </button>
        </div>
      </div>

      {/* Announcement */}
      <div className="ov-card p-4 border-[#83E1B1]/40 flex items-center gap-3 text-sm">
        <Megaphone className="w-5 h-5 text-[#83E1B1] shrink-0" />
        <span className="text-ov-text">
          <strong>Community Release:</strong> OpenVision Lite v2 STL files & ESP32-CAM CORS firmware are now live!
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Discussions */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  filterType === t
                    ? 'bg-[#83E1B1]/15 border-[#83E1B1] text-[#83E1B1]'
                    : 'bg-ov-surface border-ov-border text-ov-muted hover:text-ov-text'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {discussions.map((d) => {
              const did = d.id || d._id;
              return (
                <div key={did} className="ov-card p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="px-2 py-0.5 rounded bg-[#83E1B1]/15 text-[#83E1B1]">{d.type}</span>
                        <span className="text-ov-muted">@{d.author}</span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-ov-text">{d.title}</h3>
                    </div>
                    <button
                      onClick={() => handleUpvote(did)}
                      className="px-2.5 py-1 rounded-lg border border-ov-border bg-ov-surface hover:border-[#83E1B1] text-xs font-mono inline-flex items-center gap-1.5 shrink-0"
                    >
                      <ThumbsUp className="w-3.5 h-3.5 text-[#83E1B1]" /> {d.upvotes}
                    </button>
                  </div>

                  <p className="text-sm text-ov-muted leading-relaxed">{d.body}</p>

                  {d.replies?.length > 0 && (
                    <div className="pl-4 border-l-2 border-ov-border space-y-2 pt-2">
                      {d.replies.map((r, i) => (
                        <div key={i} className="text-xs space-y-0.5">
                          <span className="font-mono text-[#83E1B1]">@{r.author}:</span>{' '}
                          <span className="text-ov-text">{r.body}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <input
                      value={replyText[did] || ''}
                      onChange={(e) => setReplyText((prev) => ({ ...prev, [did]: e.target.value }))}
                      placeholder="Write a reply..."
                      className="ov-input !py-1.5 text-xs"
                    />
                    <button onClick={() => handleReply(did)} className="ov-btn-secondary !py-1.5 !px-3 text-xs">
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar: Leaderboard & Roadmap Voting */}
        <div className="lg:col-span-4 space-y-6">
          <div className="ov-card p-5 space-y-4">
            <h3 className="font-display font-bold text-base text-ov-text flex items-center gap-2">
              <Award className="w-4 h-4 text-[#83E1B1]" /> Contribution Leaderboard
            </h3>
            <div className="space-y-2.5">
              {leaderboard.map((c, idx) => (
                <div key={c.id || c.username} className="p-3 rounded-lg bg-ov-surface border border-ov-border flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#83E1B1] font-bold">#{idx + 1}</span>
                    <div>
                      <div className="text-sm font-medium text-ov-text">{c.name}</div>
                      <div className="text-[11px] font-mono text-ov-muted">@{c.username} • {c.role}</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#83E1B1]">{c.contributions} pts</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ov-card p-5 space-y-4">
            <h3 className="font-display font-bold text-base text-ov-text flex items-center gap-2">
              <Map className="w-4 h-4 text-[#83E1B1]" /> Project Roadmap & Voting
            </h3>
            <div className="space-y-3">
              {roadmap.map((r) => (
                <div key={r.id} className="p-3 rounded-lg bg-ov-surface border border-ov-border space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#83E1B1]">{r.status}</span>
                    <span className="text-ov-muted">{r.quarter}</span>
                  </div>
                  <div className="text-sm font-semibold text-ov-text">{r.title}</div>
                  <p className="text-xs text-ov-muted">{r.description}</p>
                  <button
                    onClick={() => handleVoteRoadmap(r.id)}
                    className="w-full py-1.5 rounded border border-ov-border hover:border-[#83E1B1] text-xs font-mono text-ov-text flex items-center justify-center gap-1.5"
                  >
                    <ThumbsUp className="w-3 h-3 text-[#83E1B1]" /> Vote ({r.votes})
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="ov-card max-w-lg w-full p-6 space-y-4 relative">
            <button type="button" onClick={() => setShowNew(false)} className="absolute top-4 right-4 text-ov-muted">
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-display font-bold text-xl text-ov-text">Start a Discussion</h2>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="ov-input">
              {TYPES.filter((t) => t !== 'All').map((t) => <option key={t}>{t}</option>)}
            </select>
            <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="ov-input" />
            <textarea required rows={4} placeholder="Details..." value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} className="ov-input" />
            <button type="submit" className="ov-btn-primary w-full">Post</button>
          </form>
        </div>
      )}
    </div>
  );
}
