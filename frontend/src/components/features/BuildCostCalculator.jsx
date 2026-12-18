import { useState } from 'react';
import { Calculator, DollarSign, Scale, Battery } from 'lucide-react';
import { HARDWARE_COMPONENTS } from '../../data/hardwareData';

export default function BuildCostCalculator() {
  const [selectedIds, setSelectedIds] = useState(['esp32-cam', 'ov2640-cam', 'lipo-500', 'tp4056']);

  const toggle = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selected = HARDWARE_COMPONENTS.filter((c) => selectedIds.includes(c.id));
  const totalCost = selected.reduce((sum, c) => sum + c.priceUsd, 0);
  const totalWeight = selected.reduce((sum, c) => sum + c.weightGrams, 0) + 16; // +16g 3D-printed frame
  const totalDrawMa = selected.reduce((sum, c) => sum + c.powerMa, 0);
  const hasBattery = selectedIds.includes('lipo-500');
  const estHours = hasBattery && totalDrawMa > 0 ? (500 / totalDrawMa).toFixed(1) : '—';

  return (
    <div className="ov-card p-6 space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <Calculator className="w-5 h-5 text-[#83E1B1]" />
          <h3 className="font-display font-bold text-lg text-ov-text">Beginner Build-Cost & Weight Calculator</h3>
        </div>
        <span className="text-xs font-mono text-ov-muted">Includes 16g PETG 3D-printed frame</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {HARDWARE_COMPONENTS.map((comp) => {
          const active = selectedIds.includes(comp.id);
          return (
            <button
              key={comp.id}
              onClick={() => toggle(comp.id)}
              className={`p-3 rounded-lg border text-left transition-all flex items-center justify-between gap-2 ${
                active
                  ? 'bg-[#83E1B1]/15 border-[#83E1B1] text-ov-text'
                  : 'bg-ov-surface border-ov-border text-ov-muted hover:border-ov-accent/40'
              }`}
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">{comp.name}</div>
                <div className="text-[11px] text-ov-muted">{comp.weightGrams}g • {comp.powerMa}mA</div>
              </div>
              <span className="text-xs font-mono font-semibold text-[#83E1B1] shrink-0">
                ${comp.priceUsd.toFixed(2)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-ov-border">
        <div className="p-4 rounded-lg bg-ov-surface border border-ov-border flex items-center gap-3">
          <DollarSign className="w-5 h-5 text-[#83E1B1]" />
          <div>
            <div className="text-xs text-ov-muted">Estimated BOM Cost</div>
            <div className="text-xl font-display font-bold text-ov-text">${totalCost.toFixed(2)}</div>
          </div>
        </div>
        <div className="p-4 rounded-lg bg-ov-surface border border-ov-border flex items-center gap-3">
          <Scale className="w-5 h-5 text-[#83E1B1]" />
          <div>
            <div className="text-xs text-ov-muted">Total Wearable Weight</div>
            <div className="text-xl font-display font-bold text-ov-text">{totalWeight} g</div>
          </div>
        </div>
        <div className="p-4 rounded-lg bg-ov-surface border border-ov-border flex items-center gap-3">
          <Battery className="w-5 h-5 text-[#83E1B1]" />
          <div>
            <div className="text-xs text-ov-muted">Est. Stream Runtime</div>
            <div className="text-xl font-display font-bold text-ov-text">{estHours} hrs</div>
          </div>
        </div>
      </div>
    </div>
  );
}
