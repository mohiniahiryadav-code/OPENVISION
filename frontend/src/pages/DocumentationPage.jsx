import { useState } from 'react';
import { Search, BookOpen } from 'lucide-react';
import { DOC_SECTIONS } from '../data/docsData';
import CodeBlock from '../components/common/CodeBlock';

export default function DocumentationPage() {
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState(DOC_SECTIONS[0].id);

  const filtered = DOC_SECTIONS.filter((s) =>
    `${s.title} ${s.summary} ${s.content}`.toLowerCase().includes(search.toLowerCase().trim())
  );
  const active = filtered.find((s) => s.id === activeId) || filtered[0] || DOC_SECTIONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Developer Portal</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">Documentation</h1>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-ov-muted absolute left-3.5 top-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documentation..."
            className="ov-input !pl-10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-3 space-y-1">
          {filtered.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveId(sec.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                active.id === sec.id
                  ? 'bg-[#83E1B1]/15 text-[#83E1B1] border border-[#83E1B1]/30'
                  : 'text-ov-muted hover:text-ov-text hover:bg-ov-surface'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{sec.title}</span>
            </button>
          ))}
        </aside>

        <main className="lg:col-span-9 ov-card p-6 sm:p-8 space-y-6">
          <div className="space-y-2 pb-4 border-b border-ov-border">
            <h2 className="font-display font-bold text-2xl text-ov-text">{active.title}</h2>
            <p className="text-sm text-ov-muted">{active.summary}</p>
          </div>
          <div className="text-sm sm:text-base text-ov-text leading-relaxed whitespace-pre-line">
            {active.content}
          </div>
          {active.code && <CodeBlock code={active.code} language={active.language || 'text'} title={active.title} />}
        </main>
      </div>
    </div>
  );
}
