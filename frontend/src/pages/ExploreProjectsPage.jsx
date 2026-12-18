import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, GitFork, ExternalLink, Plus, X, Scale, Users } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const CATEGORIES = [
  'All',
  'AI Smart Glasses',
  'Computer Vision',
  'ESP32-CAM Projects',
  'Object Detection',
  'Accessibility Technology',
  'Industrial Assistance',
  'Navigation Systems',
  'Voice-Controlled Glasses',
  'Augmented Reality',
  'Gesture Recognition',
];

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function ExploreProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [tech, setTech] = useState('');
  const [compareIds, setCompareIds] = useState([]);
  const [showSubmit, setShowSubmit] = useState(false);

  const [form, setForm] = useState({
    name: '',
    summary: '',
    description: '',
    category: 'ESP32-CAM Projects',
    difficulty: 'Beginner',
    techStack: 'ESP32-CAM, Arduino C++, MJPEG',
    hardware: 'ESP32-CAM, OV2640, LiPo 500mAh',
    githubUrl: '',
    estimatedCostUsd: 35,
  });

  const { user } = useAuth();
  const { addToast } = useToast();

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (category !== 'All') params.set('category', category);
      if (difficulty !== 'All') params.set('difficulty', difficulty);
      if (tech) params.set('tech', tech);
      const res = await api.get(`/projects?${params.toString()}`);
      setProjects(res.projects || []);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [category, difficulty]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProjects();
  };

  const handleFork = async (proj) => {
    if (!user) {
      addToast('Please sign in to fork projects.', 'info');
      return;
    }
    try {
      const res = await api.post(`/projects/${proj.id || proj._id}/fork`, {});
      setProjects((prev) => prev.map((p) => ((p.id || p._id) === (proj.id || proj._id) ? res.project : p)));
      addToast(`Forked ${proj.name}!`, 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleStar = async (proj) => {
    try {
      const res = await api.post(`/projects/${proj.id || proj._id}/star`, {});
      setProjects((prev) => prev.map((p) => ((p.id || p._id) === (proj.id || proj._id) ? res.project : p)));
      addToast(`Starred ${proj.name}`, 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!user) {
      addToast('Sign in required to submit a project.', 'error');
      return;
    }
    try {
      const res = await api.post('/projects', form);
      setProjects((prev) => [res.project, ...prev]);
      setShowSubmit(false);
      addToast('Project published to OpenVision!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const comparedProjects = projects.filter((p) => compareIds.includes(p.id || p._id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Open-Source Directory</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">Explore Smart Glasses Projects</h1>
          <p className="text-sm text-ov-muted mt-1">
            Discover, fork, and compare open-source wearable hardware and AI vision builds.
          </p>
        </div>
        <button onClick={() => setShowSubmit(true)} className="ov-btn-primary shrink-0">
          <Plus className="w-4 h-4" /> Submit Project
        </button>
      </div>

      {/* Filters */}
      <form onSubmit={handleSearchSubmit} className="ov-card p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-ov-muted absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects, authors, or hardware..."
            className="ov-input !pl-10"
          />
        </div>
        <div className="md:col-span-3">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="ov-input">
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="ov-input">
            {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <input
            type="text"
            value={tech}
            onChange={(e) => setTech(e.target.value)}
            placeholder="Tech (e.g. OpenCV)"
            className="ov-input"
          />
        </div>
        <button type="submit" className="ov-btn-primary md:col-span-1">Go</button>
      </form>

      {/* Comparison Bar */}
      {comparedProjects.length > 0 && (
        <div className="ov-card p-5 space-y-4 border-[#83E1B1]/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-display font-bold text-ov-text">
              <Scale className="w-4 h-4 text-[#83E1B1]" /> Project Comparison ({comparedProjects.length}/3)
            </div>
            <button onClick={() => setCompareIds([])} className="text-xs text-ov-muted hover:text-ov-text">
              Clear Comparison
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {comparedProjects.map((cp) => (
              <div key={cp.id || cp._id} className="p-3 rounded-lg bg-ov-surface border border-ov-border text-xs space-y-1.5">
                <div className="font-display font-bold text-sm text-ov-text">{cp.name}</div>
                <div className="text-ov-muted">Difficulty: <span className="text-ov-text">{cp.difficulty}</span></div>
                <div className="text-ov-muted">Est. BOM: <span className="text-[#83E1B1]">${cp.estimatedCostUsd}</span></div>
                <div className="text-ov-muted">Stack: <span className="text-ov-text">{cp.techStack.join(', ')}</span></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="ov-card p-6 h-64 animate-pulse bg-ov-surface/60" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="ov-card p-12 text-center space-y-2">
          <p className="font-display font-semibold text-ov-text">No matching projects found</p>
          <p className="text-sm text-ov-muted">Try adjusting your category or search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => {
            const pid = proj.id || proj._id;
            const isCompared = compareIds.includes(pid);
            return (
              <div key={pid} className="ov-card-hover p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#83E1B1]/15 text-[#83E1B1]">
                      {proj.category}
                    </span>
                    <span className="text-xs font-mono text-ov-muted">{proj.difficulty}</span>
                  </div>

                  <Link to={`/projects/${proj.slug}`} className="block group">
                    <h3 className="font-display font-bold text-xl text-ov-text group-hover:text-[#83E1B1] transition-colors">
                      {proj.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-ov-muted line-clamp-3">{proj.summary}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.techStack.map((t) => (
                      <span key={t} className="text-[11px] font-mono px-2 py-0.5 rounded bg-ov-surface border border-ov-border text-ov-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-ov-border">
                  <div className="flex items-center justify-between text-xs text-ov-muted">
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" /> {proj.contributors?.length || 1} contributors
                    </span>
                    <span className="font-mono">~${proj.estimatedCostUsd} BOM</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleStar(proj)}
                        className="px-2.5 py-1 rounded-md border border-ov-border bg-ov-surface hover:border-[#83E1B1] text-xs font-mono inline-flex items-center gap-1 text-ov-text"
                      >
                        <Star className="w-3.5 h-3.5 text-[#83E1B1]" /> {proj.stars}
                      </button>
                      <button
                        onClick={() => handleFork(proj)}
                        className="px-2.5 py-1 rounded-md border border-ov-border bg-ov-surface hover:border-[#83E1B1] text-xs font-mono inline-flex items-center gap-1 text-ov-text"
                      >
                        <GitFork className="w-3.5 h-3.5" /> Fork ({proj.forks})
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleCompare(pid)}
                        className={`px-2.5 py-1 rounded-md border text-xs ${
                          isCompared ? 'border-[#83E1B1] bg-[#83E1B1]/15 text-[#83E1B1]' : 'border-ov-border text-ov-muted'
                        }`}
                      >
                        {isCompared ? 'Comparing' : 'Compare'}
                      </button>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-md border border-ov-border text-ov-muted hover:text-[#83E1B1]"
                        title="GitHub Repository"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Submit Modal */}
      {showSubmit && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={handleCreateProject} className="ov-card max-w-lg w-full p-6 space-y-4 relative my-8">
            <button type="button" onClick={() => setShowSubmit(false)} className="absolute top-4 right-4 text-ov-muted hover:text-ov-text">
              <X className="w-5 h-5" />
            </button>
            <h2 className="font-display font-bold text-xl text-ov-text">Submit Open-Source Project</h2>
            <input
              required
              placeholder="Project Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="ov-input"
            />
            <input
              required
              placeholder="Short Summary"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="ov-input"
            />
            <textarea
              rows={3}
              placeholder="Detailed Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="ov-input"
            />
            <div className="grid grid-cols-2 gap-3">
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="ov-input">
                {CATEGORIES.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} className="ov-input">
                {DIFFICULTIES.filter((d) => d !== 'All').map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <input
              required
              placeholder="GitHub Repository URL (https://github.com/...)"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="ov-input"
            />
            <input
              placeholder="Tech Stack (comma separated)"
              value={form.techStack}
              onChange={(e) => setForm({ ...form, techStack: e.target.value })}
              className="ov-input"
            />
            <button type="submit" className="ov-btn-primary w-full">Publish Project</button>
          </form>
        </div>
      )}
    </div>
  );
}
