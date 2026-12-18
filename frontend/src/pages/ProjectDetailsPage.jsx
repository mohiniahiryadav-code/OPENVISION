import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Star, GitFork, Github, BookOpen, Cpu, Users } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { addToast } = useToast();

  useEffect(() => {
    setLoading(true);
    api
      .get(`/projects/${slug}`)
      .then((res) => setProject(res.project))
      .catch((err) => addToast(err.message, 'error'))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleFork = async () => {
    if (!user) return addToast('Please sign in to fork this project.', 'info');
    try {
      const res = await api.post(`/projects/${project.id || project._id}/fork`, {});
      setProject(res.project);
      addToast('Project forked!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  if (loading) return <div className="max-w-5xl mx-auto px-4 py-16 text-ov-muted">Loading project details...</div>;
  if (!project) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 space-y-4">
        <p className="text-ov-text font-display text-xl">Project not found.</p>
        <Link to="/projects" className="ov-btn-secondary">Back to Explore</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-ov-muted hover:text-[#83E1B1]">
        <ArrowLeft className="w-4 h-4" /> Back to Explore Projects
      </Link>

      <div className="ov-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#83E1B1]/15 text-[#83E1B1]">
                {project.category}
              </span>
              <span className="text-xs font-mono text-ov-muted">{project.difficulty}</span>
              <span className="text-xs font-mono text-ov-muted">• {project.license}</span>
            </div>
            <h1 className="font-display font-bold text-3xl text-ov-text">{project.name}</h1>
            <p className="text-sm text-ov-muted">Maintained by <span className="text-ov-text font-medium">{project.author}</span></p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="ov-btn-primary">
              <Github className="w-4 h-4" /> View Repo
            </a>
            <button onClick={handleFork} className="ov-btn-secondary">
              <GitFork className="w-4 h-4" /> Fork ({project.forks})
            </button>
            <Link to={project.docsUrl || '/docs'} className="ov-btn-secondary">
              <BookOpen className="w-4 h-4" /> Docs
            </Link>
          </div>
        </div>

        <p className="text-ov-text leading-relaxed">{project.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-ov-border">
          <div className="p-4 rounded-xl bg-ov-surface border border-ov-border space-y-2">
            <div className="text-xs font-mono text-ov-muted uppercase flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#83E1B1]" /> Hardware BOM (~${project.estimatedCostUsd})
            </div>
            <ul className="text-sm text-ov-text space-y-1">
              {(project.hardware || []).map((h) => <li key={h}>• {h}</li>)}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-ov-surface border border-ov-border space-y-2">
            <div className="text-xs font-mono text-ov-muted uppercase">Technology Stack</div>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((t) => (
                <span key={t} className="text-xs font-mono px-2 py-0.5 rounded bg-ov-card border border-ov-border text-[#83E1B1]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-ov-surface border border-ov-border space-y-2">
            <div className="text-xs font-mono text-ov-muted uppercase flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#83E1B1]" /> Contributors & Stats
            </div>
            <div className="text-sm text-ov-text flex items-center gap-4">
              <span className="inline-flex items-center gap-1"><Star className="w-4 h-4 text-[#83E1B1]" /> {project.stars} stars</span>
              <span className="inline-flex items-center gap-1"><GitFork className="w-4 h-4" /> {project.forks} forks</span>
            </div>
            <div className="text-xs text-ov-muted">
              Contributors: {(project.contributors || []).join(', ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
