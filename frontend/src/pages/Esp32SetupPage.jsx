import { Link } from 'react-router-dom';
import { CheckCircle2, Radio } from 'lucide-react';
import CodeBlock from '../components/common/CodeBlock';
import TroubleshootingAssistant from '../components/features/TroubleshootingAssistant';

const STEPS = [
  {
    num: 1,
    title: 'Hardware Requirements',
    desc: 'Gather an AI-Thinker ESP32-CAM with OV2640 camera, an FT232RL USB-to-TTL programmer (set to 5V/3.3V), female-to-female jumper wires, and a stable 5V USB power source.',
  },
  {
    num: 2,
    title: 'Circuit Connections (Flash Mode)',
    desc: 'Wire FTDI TX -> ESP32 U0R, FTDI RX -> U0T, FTDI 5V -> 5V, FTDI GND -> GND. Connect a jumper between GPIO 0 and GND to put the ESP32 into bootloader mode.',
  },
  {
    num: 3,
    title: 'Arduino IDE Installation',
    desc: 'Install Arduino IDE 2.x. Open File -> Preferences and add the Espressif ESP32 Board Manager URL, then install "esp32 by Espressif Systems" via Boards Manager.',
  },
  {
    num: 4,
    title: 'Board Configuration',
    desc: 'Under Tools -> Board select "AI Thinker ESP32-CAM". Set Partition Scheme to "Huge APP (3MB No OTA/1MB SPIFFS)" and ensure PSRAM is Enabled.',
  },
  {
    num: 5,
    title: 'Wi-Fi Configuration',
    desc: 'Open firmware/openvision_esp32_cam/openvision_esp32_cam.ino and set your 2.4GHz Wi-Fi SSID and password (ESP32 does not support 5GHz Wi-Fi).',
  },
  {
    num: 6,
    title: 'Firmware Upload',
    desc: 'Select your FTDI COM port, click Upload, press the ESP32-CAM RST button when "Connecting..." appears, and wait for 100% flash completion.',
  },
  {
    num: 7,
    title: 'Camera Initialization',
    desc: 'Remove the GPIO 0 to GND jumper, open Serial Monitor at 115200 baud, and press RST. Confirm OV2640 initializes without 0x20001 errors.',
  },
  {
    num: 8,
    title: 'Local Wi-Fi Video Streaming',
    desc: 'Copy the IP address printed in Serial Monitor (e.g., 192.168.1.45). Your MJPEG stream is live at http://<IP>:81/stream and snapshot at http://<IP>/capture.',
  },
  {
    num: 9,
    title: 'Connect to OpenVision Dashboard',
    desc: 'Open the Live Dashboard, register your device with its local IP, and click Start Stream to view live video and capture frames for the AI Vision Lab.',
  },
];

export default function Esp32SetupPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#83E1B1]">Step-by-Step Guide</span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-ov-text mt-1">ESP32-CAM Setup Guide</h1>
          <p className="text-sm text-ov-muted mt-1">
            Go from bare ESP32-CAM board to live Wi-Fi smart glasses streaming in 9 steps.
          </p>
        </div>
        <Link to="/dashboard" className="ov-btn-primary shrink-0">
          <Radio className="w-4 h-4" /> Open Live Dashboard
        </Link>
      </div>

      <div className="space-y-4">
        {STEPS.map((s) => (
          <div key={s.num} className="ov-card p-5 flex items-start gap-4">
            <div className="w-8 h-8 rounded-lg bg-[#83E1B1]/15 border border-[#83E1B1]/40 text-[#83E1B1] font-mono font-bold text-sm flex items-center justify-center shrink-0">
              {s.num}
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg text-ov-text flex items-center gap-2">
                {s.title} <CheckCircle2 className="w-4 h-4 text-[#83E1B1]/60" />
              </h3>
              <p className="text-sm text-ov-muted leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <h2 className="font-display font-bold text-xl text-ov-text">Board Manager URL & Quick Wi-Fi Config</h2>
        <CodeBlock
          title="arduino-esp32-config.ino"
          language="cpp"
          code={`// Boards Manager URL:
// https://espressif.github.io/arduino-esp32/package_esp32_index.json

const char* ssid = "YOUR_2_4GHZ_WIFI";
const char* password = "YOUR_WIFI_PASSWORD";
// Full sketch available at: firmware/openvision_esp32_cam/openvision_esp32_cam.ino`}
        />
      </div>

      <TroubleshootingAssistant />
    </div>
  );
}
