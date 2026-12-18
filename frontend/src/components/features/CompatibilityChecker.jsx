import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Cpu } from 'lucide-react';

const BOARDS = ['AI-Thinker ESP32-CAM', 'ESP32-S3-EYE / XIAO Sense', 'ESP32-C3 Mini'];
const SENSORS = ['OV2640 Camera', '0.96" SSD1306 OLED', 'INMP441 I2S Mic', 'MAX98357A Speaker', 'MPU6050 IMU'];

function evaluateCompatibility(board, sensor) {
  if (board === 'ESP32-C3 Mini' && sensor === 'OV2640 Camera') {
    return { ok: false, msg: 'ESP32-C3 lacks parallel DVP camera pins & PSRAM for OV2640. Use ESP32-CAM or ESP32-S3.' };
  }
  if (board === 'AI-Thinker ESP32-CAM' && (sensor === 'INMP441 I2S Mic' || sensor === 'MAX98357A Speaker')) {
    return { ok: false, msg: 'AI-Thinker ESP32-CAM has too few free GPIOs for full I2S audio alongside camera. Use ESP32-S3.' };
  }
  if (board === 'AI-Thinker ESP32-CAM' && sensor === '0.96" SSD1306 OLED') {
    return { ok: true, msg: 'Compatible via GPIO 14 (SDA) & GPIO 15 (SCL) when microSD slot is disabled in firmware.' };
  }
  return { ok: true, msg: `${board} is fully compatible with ${sensor}.` };
}

export default function CompatibilityChecker() {
  const [board, setBoard] = useState(BOARDS[0]);
  const [sensor, setSensor] = useState(SENSORS[0]);
  const result = evaluateCompatibility(board, sensor);

  return (
    <div className="ov-card p-6 space-y-4">
      <div className="flex items-center gap-2.5">
        <Cpu className="w-5 h-5 text-[#83E1B1]" />
        <h3 className="font-display font-bold text-lg text-ov-text">Hardware Compatibility Checker</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-ov-muted mb-1.5">Microcontroller Board</label>
          <select value={board} onChange={(e) => setBoard(e.target.value)} className="ov-input">
            {BOARDS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-ov-muted mb-1.5">Peripheral / Module</label>
          <select value={sensor} onChange={(e) => setSensor(e.target.value)} className="ov-input">
            {SENSORS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div
        className={`p-4 rounded-lg border flex items-start gap-3 ${
          result.ok
            ? 'bg-[#83E1B1]/10 border-[#83E1B1]/40 text-ov-text'
            : 'bg-amber-500/10 border-amber-500/40 text-amber-200'
        }`}
      >
        {result.ok ? (
          <CheckCircle2 className="w-5 h-5 text-[#83E1B1] shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        )}
        <p className="text-sm">{result.msg}</p>
      </div>
    </div>
  );
}
