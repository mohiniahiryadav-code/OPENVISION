import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, ExternalLink, GraduationCap } from 'lucide-react';
import { LEARNING_MODULES } from '../data/learningData';
import CodeBlock from '../components/common/CodeBlock';

export default function LearningHubPage() {
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ov_learning_progress') || '[]');
    } catch {
      return [];
    }
  });
  const [activeId, setActiveId] = useState(LEARNING_MODULES[0].id);

  useEffect(() => {
    localStorage.setItem('ov_learning_progress', JSON.stringify(completed));
  }, [completed]);

  const toggleComplete = (id) => {
    setCompleted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const active = LEARNING_MODULES.find((m) => m.id === activeId) || LEARNING_MODULES[0];
  const progressPct = Math.round((completed.length / LEARNING_MODULES.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Educational Curriculum</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">Learning Hub</h1>
          <p className="text-sm text-ov-muted mt-1">
            Structured 8-module path from wearable hardware basics to edge computer vision.
          </p>
        </div>

        <div className="ov-card px-4 py-3 min-w-[240px] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-ov-muted">Progress</span>
            <span className="text-[#83E1B1]">{completed.length}/{LEARNING_MODULES.length} ({progressPct}%)</span>
          </div>
          <div className="w-full h-2 rounded-full bg-ov-surface overflow-hidden">
            <div className="h-full bg-[#83E1B1] transition-all duration-300" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-2">
          {LEARNING_MODULES.map((m) => {
            const isDone = completed.includes(m.id);
            const isActive = active.id === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveId(m.id)}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                  isActive
                    ? 'bg-[#83E1B1]/15 border-[#83E1B1] text-ov-text'
                    : 'bg-ov-card border-ov-border text-ov-muted hover:text-ov-text'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#83E1B1]">Module {m.number} • {m.level}</div>
                  <div className="text-sm font-display font-semibold truncate">{m.title}</div>
                </div>
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-[#83E1B1] shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-ov-muted shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 ov-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-ov-border">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#83E1B1]">
                <GraduationCap className="w-4 h-4" /> Module {active.number} • {active.duration} • {active.level}
              </div>
              <h2 className="font-display font-bold text-2xl text-ov-text mt-1">{active.title}</h2>
            </div>

            <button
              onClick={() => toggleComplete(active.id)}
              className={completed.includes(active.id) ? 'ov-btn-primary !py-2 !px-4 text-xs' : 'ov-btn-secondary !py-2 !px-4 text-xs'}
            >
              {completed.includes(active.id) ? 'Completed ✓' : 'Mark as Complete'}
            </button>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase text-ov-muted mb-2">Learning Objectives</h3>
            <ul className="space-y-1.5 text-sm text-ov-text">
              {active.objectives.map((obj) => <li key={obj}>• {obj}</li>)}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase text-ov-muted">Written Tutorial</h3>
            <p className="text-sm text-ov-muted leading-relaxed">{active.tutorial}</p>
          </div>

          <div className="p-4 rounded-xl bg-ov-surface border border-ov-border space-y-1">
            <div className="text-xs font-mono uppercase text-[#83E1B1]">Practical Exercise</div>
            <p className="text-sm text-ov-text">{active.exercise}</p>
          </div>

          <CodeBlock code={active.code} language="cpp" title={`Module ${active.number} Example`} />

          <a
            href={active.videoResource}
            target="_blank"
            rel="noreferrer"
            className="ov-btn-secondary inline-flex"
          >
            Watch Video Tutorials <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
