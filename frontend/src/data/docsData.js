export const DOC_SECTIONS = [
  {
    id: 'introduction',
    title: 'Introduction',
    summary: 'Architecture of the OpenVision open-source smart glasses ecosystem.',
    content: `OpenVision is a modular, open-source platform for building, streaming, and experimenting with wearable smart glasses. It connects affordable ESP32-CAM / ESP32-S3 hardware over local Wi-Fi to a React web dashboard and a Python FastAPI + OpenCV AI Vision Lab.`,
    code: `// OpenVision Data Flow
[OV2640 Camera] -> [ESP32-CAM MJPEG :81/stream] -> [OpenVision Web Dashboard]
                                                  -> [FastAPI + OpenCV :8000/analyze]`,
    language: 'text',
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    summary: 'Run the full OpenVision stack locally in under 5 minutes.',
    content: `Clone the repository, install backend and frontend dependencies, and start the development servers. Optionally configure MongoDB and the Python FastAPI AI Vision service.`,
    code: `# 1. Backend API (Node.js + Express)
cd backend && npm install && npm run dev

# 2. Frontend Web App (React + Vite)
cd frontend && npm install && npm run dev

# 3. Optional AI Vision Service (FastAPI + OpenCV)
cd ai-service && pip install -r requirements.txt && uvicorn main:app --port 8000`,
    language: 'bash',
  },
  {
    id: 'hardware-setup',
    title: 'Hardware Setup',
    summary: 'Power budget, 3D-printed frame mounting, and FTDI wiring.',
    content: `Always power the ESP32-CAM with a clean 5V source capable of 1A peak current during Wi-Fi transmission. Use a 470uF capacitor across 5V and GND if you experience brownout resets on battery power.`,
    code: `FTDI Programmer   -->   ESP32-CAM
5V                -->   5V
GND               -->   GND
TX                -->   U0R (GPIO 3)
RX                -->   U0T (GPIO 1)
Jumper Wire       -->   IO0 to GND (Flash Mode Only)`,
    language: 'text',
  },
  {
    id: 'software-installation',
    title: 'Software Installation',
    summary: 'Installing Arduino IDE, ESP32 Board Package, and required libraries.',
    content: `Install Arduino IDE 2.x, add the Espressif ESP32 board manager URL in Preferences, and select "AI Thinker ESP32-CAM" under Tools > Board.`,
    code: `// Arduino IDE Additional Boards Manager URL:
https://espressif.github.io/arduino-esp32/package_esp32_index.json`,
    language: 'text',
  },
  {
    id: 'esp32-config',
    title: 'ESP32-CAM Configuration',
    summary: 'Configuring Wi-Fi SSID, PSRAM, frame size, and CORS headers.',
    content: `To allow the OpenVision Dashboard to fetch /status and /capture directly over your local network, our firmware includes Access-Control-Allow-Origin: * headers on every HTTP response.`,
    code: `httpd_resp_set_type(req, "application/json");
httpd_resp_set_hdr(req, "Access-Control-Allow-Origin", "*");
return httpd_resp_send(req, json, strlen(json));`,
    language: 'cpp',
  },
  {
    id: 'firmware-dev',
    title: 'Firmware Development',
    summary: 'Customizing sensor_t settings, orientation, and frame buffers.',
    content: `Use esp_camera_sensor_get() after initialization to flip orientation for left/right temple mounting, adjust JPEG quality (10-15 recommended), or tune brightness.`,
    code: `sensor_t * s = esp_camera_sensor_get();
s->set_vflip(s, 1);      // Flip vertically for inverted temple mount
s->set_hmirror(s, 1);    // Mirror horizontally
s->set_quality(s, 12);   // Lower = higher quality (10-63)`,
    language: 'cpp',
  },
  {
    id: 'api-docs',
    title: 'API Documentation',
    summary: 'REST endpoints for Projects, Devices, Auth, Snippets, and AI.',
    content: `The Express backend exposes RESTful JSON endpoints under /api. Protected routes accept Authorization: Bearer <JWT>.`,
    code: `GET  /api/health              # API & Database mode status
GET  /api/projects            # Filterable open-source projects
POST /api/devices/probe       # Real reachability check for ESP32-CAM
GET  /api/ai/status           # FastAPI AI Vision service health`,
    language: 'text',
  },
  {
    id: 'camera-streaming',
    title: 'Camera Streaming',
    summary: 'How MJPEG multipart/x-mixed-replace streaming works in browsers.',
    content: `ESP32-CAM serves MJPEG on port 81 (/stream) and single JPEG snapshots on port 80 (/capture). Browsers natively render MJPEG streams in <img> tags with zero WebRTC signaling overhead.`,
    code: `// OpenVision Live Dashboard Stream URL Format:
Stream:   http://<ESP32_IP>:81/stream
Snapshot: http://<ESP32_IP>/capture
Status:   http://<ESP32_IP>/status`,
    language: 'text',
  },
  {
    id: 'ai-integration',
    title: 'AI Integration',
    summary: 'Connecting snapshots or uploads to the FastAPI + OpenCV pipeline.',
    content: `The AI Vision Lab sends image frames as multipart/form-data to POST /analyze on the FastAPI service. Plug in YOLOv8, Tesseract OCR, or a VLM by setting environment variables in ai-service.`,
    code: `curl -X POST http://127.0.0.1:8000/analyze \\
  -F "file=@snapshot.jpg" \\
  -F "task=object_detection"`,
    language: 'bash',
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    summary: 'Fixing Brownout Detector, Failed to Connect, and Blank Streams.',
    content: `1. "Failed to connect to ESP32": Verify GPIO 0 is shorted to GND and press the RST button before clicking Upload.
2. "Brownout detector was triggered": Use a stronger 5V 2A power supply or add a 470uF capacitor.
3. "Stream unreachable in browser": Ensure your PC and ESP32-CAM are on the exact same 2.4GHz Wi-Fi subnet.`,
    language: 'text',
  },
  {
    id: 'faq',
    title: 'Frequently Asked Questions',
    summary: 'Common questions about hardware cost, privacy, and licensing.',
    content: `Q: Can I flash firmware directly from the browser?
A: Not yet — use Arduino IDE or PlatformIO over FTDI/USB-C. WebSerial flashing is on our community roadmap.

Q: Does OpenVision upload my camera feed to the cloud?
A: Never. Live video stays strictly on your local Wi-Fi network between your glasses and your browser.`,
    language: 'text',
  },
];
