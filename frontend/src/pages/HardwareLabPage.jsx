import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, ArrowRight, Layers, Plug } from 'lucide-react';
import { HARDWARE_COMPONENTS } from '../data/hardwareData';
import CompatibilityChecker from '../components/features/CompatibilityChecker';
import BuildCostCalculator from '../components/features/BuildCostCalculator';

export default function HardwareLabPage() {
  const [selectedId, setSelectedId] = useState(HARDWARE_COMPONENTS[0].id);
  const active = HARDWARE_COMPONENTS.find((c) => c.id === selectedId) || HARDWARE_COMPONENTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Open Hardware Documentation</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">Hardware Lab</h1>
          <p className="text-sm text-ov-muted mt-1">
            Explore pinouts, wiring diagrams, compatible boards, and BOM cost estimates for smart glasses builds.
          </p>
        </div>
        <Link to="/esp32-setup" className="ov-btn-primary shrink-0">
          ESP32-CAM Setup Guide <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Component Selector + Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-2">
          {HARDWARE_COMPONENTS.map((comp) => (
            <button
              key={comp.id}
              onClick={() => setSelectedId(comp.id)}
              className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                selectedId === comp.id
                  ? 'bg-[#83E1B1]/15 border-[#83E1B1] text-ov-text'
                  : 'bg-ov-card border-ov-border text-ov-muted hover:border-ov-accent/40 hover:text-ov-text'
              }`}
            >
              <div className="min-w-0">
                <div className="text-sm font-display font-semibold truncate">{comp.name}</div>
                <div className="text-xs text-ov-muted">{comp.category}</div>
              </div>
              <span className="text-xs font-mono text-[#83E1B1] shrink-0">${comp.priceUsd.toFixed(2)}</span>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 ov-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-ov-border">
            <div>
              <span className="text-xs font-mono text-[#83E1B1] uppercase">{active.category}</span>
              <h2 className="font-display font-bold text-2xl text-ov-text mt-1">{active.name}</h2>
              <p className="text-sm text-ov-muted mt-1">{active.shortDesc}</p>
            </div>
            <div className="flex gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded bg-ov-surface border border-ov-border text-ov-text">{active.voltage}</span>
              <span className="px-2.5 py-1 rounded bg-ov-surface border border-ov-border text-ov-text">{active.weightGrams}g</span>
            </div>
          </div>

          {/* Specs */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-ov-muted mb-3 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#83E1B1]" /> Technical Specifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(active.specs).map(([k, v]) => (
                <div key={k} className="p-3 rounded-lg bg-ov-surface border border-ov-border">
                  <div className="text-[11px] font-mono text-ov-muted">{k}</div>
                  <div className="text-sm font-medium text-ov-text mt-0.5">{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Pinout */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-ov-muted mb-3 flex items-center gap-1.5">
              <Plug className="w-3.5 h-3.5 text-[#83E1B1]" /> Pin Configuration
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {active.pinout.map((p) => (
                <div key={p.pin} className="p-3 rounded-lg bg-ov-surface border border-ov-border flex items-center justify-between gap-2 text-xs">
                  <span className={`font-mono font-bold ${p.color}`}>{p.pin}</span>
                  <span className="text-ov-muted text-right">{p.role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Wiring Diagram / Instructions */}
          <div className="p-4 rounded-xl bg-[#070B0A] border border-ov-border space-y-1.5">
            <div className="text-xs font-mono text-[#83E1B1] uppercase flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> Interactive Wiring Reference
            </div>
            <p className="text-xs sm:text-sm font-mono text-[#F4F7F5] leading-relaxed">{active.wiring}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-ov-border text-xs">
            <div>
              <div className="font-mono text-ov-muted uppercase mb-1.5">Compatible With</div>
              <div className="flex flex-wrap gap-1">
                {active.compatibleBoards.map((b) => (
                  <span key={b} className="px-2 py-0.5 rounded bg-ov-surface border border-ov-border text-ov-text">{b}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="font-mono text-ov-muted uppercase mb-1.5">Required Libraries</div>
              <div className="flex flex-wrap gap-1">
                {active.libraries.length ? active.libraries.map((l) => (
                  <span key={l} className="px-2 py-0.5 rounded bg-ov-surface border border-ov-border font-mono text-[#83E1B1]">{l}</span>
                )) : <span className="text-ov-muted">None (passive/power)</span>}
              </div>
            </div>
            <div>
              <div className="font-mono text-ov-muted uppercase mb-1.5">Related Projects</div>
              <div className="flex flex-col gap-1">
                {active.relatedProjects.map((slug) => (
                  <Link key={slug} to={`/projects/${slug}`} className="text-[#83E1B1] hover:underline font-mono">
                    {slug} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Extra Innovative Tools */}
      <CompatibilityChecker />
      <BuildCostCalculator />
    </div>
  );
}
