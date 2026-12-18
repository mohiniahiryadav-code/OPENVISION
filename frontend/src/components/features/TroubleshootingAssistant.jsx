import { useState } from 'react';
import { Wrench, ChevronRight } from 'lucide-react';

const ISSUES = [
  {
    id: 'brownout',
    symptom: 'ESP32-CAM keeps rebooting ("Brownout detector was triggered")',
    cause: 'Insufficient current during Wi-Fi + camera initialization spikes (>600mA).',
    fix: 'Power with a 5V 2A adapter or add a 470uF electrolytic capacitor across 5V and GND pins. Avoid powering from weak 3.3V FTDI regulators.',
  },
  {
    id: 'upload_fail',
    symptom: 'Arduino IDE: "Failed to connect to ESP32: Timed out waiting for packet header"',
    cause: 'ESP32-CAM is not in UART bootloader mode.',
    fix: 'Connect GPIO 0 directly to GND, press the onboard RST button once, click Upload, and remove the GPIO 0 jumper after flashing completes.',
  },
  {
    id: 'unreachable',
    symptom: 'Live Dashboard shows "Device Unreachable" or blank MJPEG stream',
    cause: 'Subnet mismatch, incorrect port (:81/stream), or missing CORS headers.',
    fix: 'Verify both your computer and ESP32-CAM are on the same 2.4GHz Wi-Fi network. Confirm Serial Monitor prints the IP and use http://<IP>:81/stream.',
  },
  {
    id: 'camera_init',
    symptom: 'Serial Monitor prints "Camera init failed with error 0x20001"',
    cause: 'Loose 24-pin OV2640 FPC ribbon cable or wrong board pinout.',
    fix: 'Reseat the OV2640 ribbon cable firmly, verify "AI Thinker ESP32-CAM" is selected, and ensure PSRAM is enabled in Tools.',
  },
];

export default function TroubleshootingAssistant() {
  const [selectedId, setSelectedId] = useState(ISSUES[0].id);
  const active = ISSUES.find((i) => i.id === selectedId);

  return (
    <div className="ov-card p-6 space-y-4">
      <div className="flex items-center gap-2.5">
        <Wrench className="w-5 h-5 text-[#83E1B1]" />
        <h3 className="font-display font-bold text-lg text-ov-text">ESP32-CAM Troubleshooting Assistant</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          {ISSUES.map((issue) => (
            <button
              key={issue.id}
              onClick={() => setSelectedId(issue.id)}
              className={`w-full p-3 rounded-lg border text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                selectedId === issue.id
                  ? 'bg-[#83E1B1]/15 border-[#83E1B1] text-ov-text'
                  : 'bg-ov-surface border-ov-border text-ov-muted hover:text-ov-text'
              }`}
            >
              <span>{issue.symptom}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          ))}
        </div>

        {active && (
          <div className="p-4 rounded-xl bg-ov-surface border border-ov-border space-y-3">
            <div>
              <span className="text-[11px] font-mono uppercase text-amber-400">Likely Root Cause</span>
              <p className="text-sm text-ov-text mt-1">{active.cause}</p>
            </div>
            <div className="pt-2 border-t border-ov-border">
              <span className="text-[11px] font-mono uppercase text-[#83E1B1]">Recommended Fix</span>
              <p className="text-sm text-ov-muted mt-1 leading-relaxed">{active.fix}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
