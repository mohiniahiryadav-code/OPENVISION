export const seedData = {
  users: [
    {
      id: 'usr_core_1',
      name: 'Elena Vance',
      username: 'evance',
      email: 'elena@openvision.dev',
      passwordHash: '$2a$10$dummyhashnotforlogin12345678901234567890123456789012',
      role: 'Core Maintainer',
      bio: 'Hardware architect & embedded vision engineer building ultra-light ESP32-S3 wearable frames.',
      githubUsername: 'evance-iot',
      skills: ['ESP32-CAM', 'FreeRTOS', 'OpenCV', 'KiCad'],
      contributions: 148,
      badges: ['Core Architect', 'Hardware Mentor', '100+ Commits'],
      preferences: { theme: 'dark', defaultAiUrl: 'http://127.0.0.1:8000', privacyAutoStopStream: true },
    },
    {
      id: 'usr_core_2',
      name: 'Marcus Chen',
      username: 'mchen',
      email: 'marcus@openvision.dev',
      passwordHash: '$2a$10$dummyhashnotforlogin12345678901234567890123456789012',
      role: 'AI Vision Lead',
      bio: 'Working on low-latency edge object detection and real-time OCR pipelines for assistive glasses.',
      githubUsername: 'mchen-vision',
      skills: ['FastAPI', 'YOLOv8', 'ONNX', 'Python'],
      contributions: 112,
      badges: ['AI Pioneer', 'Top Reviewer'],
      preferences: { theme: 'dark', defaultAiUrl: 'http://127.0.0.1:8000', privacyAutoStopStream: true },
    },
    {
      id: 'usr_core_3',
      name: 'Aisha Patel',
      username: 'apatel',
      email: 'aisha@openvision.dev',
      passwordHash: '$2a$10$dummyhashnotforlogin12345678901234567890123456789012',
      role: 'Accessibility Lead',
      bio: 'Designing audio-first navigation and Braille-to-speech smart glasses for visually impaired makers.',
      githubUsername: 'aisha-a11y',
      skills: ['I2S Audio', 'Tesseract OCR', 'BLE', 'React'],
      contributions: 94,
      badges: ['Accessibility Champion', 'Community Hero'],
      preferences: { theme: 'dark', defaultAiUrl: 'http://127.0.0.1:8000', privacyAutoStopStream: true },
    },
  ],
  projects: [
    {
      id: 'prj_1',
      slug: 'openvision-lite-esp32',
      name: 'OpenVision Lite v2',
      summary: 'Sub-45g 3D-printed smart glasses powered by AI-Thinker ESP32-CAM with Wi-Fi MJPEG streaming.',
      description: 'Our flagship reference smart glasses design. Features an ultra-lightweight PETG frame, 500mAh LiPo battery with TP4056 USB-C charging, OV2640 wide-angle camera, and low-latency MJPEG streaming over local Wi-Fi.',
      category: 'ESP32-CAM Projects',
      difficulty: 'Beginner',
      techStack: ['ESP32-CAM', 'Arduino C++', 'MJPEG', 'TP4056'],
      hardware: ['ESP32-CAM', 'OV2640 Camera', 'TP4056 Charger', 'LiPo 500mAh'],
      githubUrl: 'https://github.com/openvision-org/openvision-lite-v2',
      docsUrl: '/esp32-setup',
      stars: 1240,
      forks: 284,
      contributors: ['evance', 'mchen', 'apatel'],
      author: 'OpenVision Core',
      license: 'MIT',
      estimatedCostUsd: 28,
      featured: true,
    },
    {
      id: 'prj_2',
      slug: 'sightassist-ocr-glasses',
      name: 'SightAssist Audio OCR',
      summary: 'Real-time text-to-speech smart glasses for reading menus, street signs, and medicine labels.',
      description: 'Built for accessibility, SightAssist captures high-contrast frames on button press, sends them over local Wi-Fi to a FastAPI OCR service, and streams spoken audio back to an I2S bone-conduction transducer.',
      category: 'Accessibility Technology',
      difficulty: 'Intermediate',
      techStack: ['ESP32-S3', 'FastAPI', 'Tesseract OCR', 'I2S Audio'],
      hardware: ['ESP32-S3-EYE', 'MAX98357A Amplifier', 'Bone Conduction Speaker', 'LiPo 600mAh'],
      githubUrl: 'https://github.com/openvision-org/sightassist-ocr',
      docsUrl: '/docs',
      stars: 890,
      forks: 162,
      contributors: ['apatel', 'mchen'],
      author: 'Aisha Patel',
      license: 'Apache-2.0',
      estimatedCostUsd: 46,
      featured: true,
    },
    {
      id: 'prj_3',
      slug: 'edgeyolo-hud-hud',
      name: 'EdgeYOLO HUD',
      summary: 'Monocular 0.96" OLED heads-up display showing live object detection bounding labels.',
      description: 'Combines an ESP32-CAM with a 128x64 I2C OLED mounted near a prism reflector. Offloads inference to a local FastAPI YOLO node and renders detected object classes and distances on the micro-display.',
      category: 'Object Detection',
      difficulty: 'Advanced',
      techStack: ['ESP32-CAM', 'Python', 'OpenCV', 'SSD1306 OLED'],
      hardware: ['ESP32-CAM', '0.96" I2C OLED', 'Optical Prism', 'LiPo 800mAh'],
      githubUrl: 'https://github.com/openvision-org/edgeyolo-hud',
      docsUrl: '/ai-lab',
      stars: 745,
      forks: 139,
      contributors: ['mchen', 'evance'],
      author: 'Marcus Chen',
      license: 'MIT',
      estimatedCostUsd: 54,
      featured: true,
    },
    {
      id: 'prj_4',
      slug: 'whisperglass-voice-ui',
      name: 'WhisperGlass Voice',
      summary: 'Hands-free voice-controlled smart glasses using INMP441 MEMS mic and wake-word detection.',
      description: 'Uses an I2S digital microphone on the temple arm to detect local wake words, capture a snapshot, and answer visual questions via a modular VLM endpoint.',
      category: 'Voice-Controlled Glasses',
      difficulty: 'Intermediate',
      techStack: ['ESP32-S3', 'I2S MEMS', 'FastAPI', 'WebSockets'],
      hardware: ['ESP32-S3', 'INMP441 Microphone', 'OV2640 Camera', 'LiPo 500mAh'],
      githubUrl: 'https://github.com/openvision-org/whisperglass',
      docsUrl: '/docs',
      stars: 612,
      forks: 98,
      contributors: ['evance', 'apatel'],
      author: 'Elena Vance',
      license: 'MIT',
      estimatedCostUsd: 42,
      featured: false,
    },
    {
      id: 'prj_5',
      slug: 'navpulse-ar-turn',
      name: 'NavPulse AR Arrows',
      summary: 'BLE-connected cycling & walking navigation glasses with directional OLED turn prompts.',
      description: 'Pairs with a companion smartphone over Bluetooth Low Energy to display crisp turn-by-turn arrows and distance countdowns without looking down at a phone.',
      category: 'Navigation Systems',
      difficulty: 'Beginner',
      techStack: ['ESP32', 'BLE', 'SSD1306 OLED', 'Arduino'],
      hardware: ['ESP32-C3 Mini', '0.96" I2C OLED', 'LiPo 350mAh', 'TP4056 Charger'],
      githubUrl: 'https://github.com/openvision-org/navpulse-ar',
      docsUrl: '/hardware',
      stars: 530,
      forks: 87,
      contributors: ['evance'],
      author: 'Elena Vance',
      license: 'MIT',
      estimatedCostUsd: 24,
      featured: false,
    },
    {
      id: 'prj_6',
      slug: 'factoryspec-remote-assist',
      name: 'FactorySpec Remote Assist',
      summary: 'Industrial maintenance glasses streaming 60fps VGA video + thermal overlay to supervisors.',
      description: 'Designed for workshop and lab diagnostics. Streams low-latency MJPEG video alongside MLX90640 thermal sensor readings for hands-free circuit and machinery inspection.',
      category: 'Industrial Assistance',
      difficulty: 'Advanced',
      techStack: ['ESP32-S3', 'MJPEG', 'MLX90640', 'React'],
      hardware: ['ESP32-S3-EYE', 'MLX90640 Thermal', 'LiPo 1000mAh'],
      githubUrl: 'https://github.com/openvision-org/factoryspec',
      docsUrl: '/dashboard',
      stars: 418,
      forks: 64,
      contributors: ['mchen'],
      author: 'Marcus Chen',
      license: 'GPL-3.0',
      estimatedCostUsd: 95,
      featured: false,
    },
    {
      id: 'prj_7',
      slug: 'gesturesense-imu',
      name: 'GestureSense Temple IMU',
      summary: 'Control smart glasses menus with subtle head nods and temple taps using MPU6050.',
      description: 'Adds a 6-axis IMU on the right temple PCB to recognize double-taps, head tilts, and shake-to-capture gestures without physical buttons.',
      category: 'Gesture Recognition',
      difficulty: 'Beginner',
      techStack: ['ESP32-CAM', 'MPU6050', 'I2C', 'C++'],
      hardware: ['ESP32-CAM', 'MPU6050 IMU', 'LiPo 500mAh'],
      githubUrl: 'https://github.com/openvision-org/gesturesense-imu',
      docsUrl: '/playground',
      stars: 376,
      forks: 52,
      contributors: ['apatel'],
      author: 'Aisha Patel',
      license: 'MIT',
      estimatedCostUsd: 31,
      featured: false,
    },
    {
      id: 'prj_8',
      slug: 'prism-ar-sdk',
      name: 'PrismAR Open SDK',
      summary: 'Lightweight 2D/3D vector graphics compositor for waveguide and birdbath optical modules.',
      description: 'Provides anti-aliased HUD primitives, horizon indicators, and notification cards optimized for 320x240 SPI displays and optical combiners.',
      category: 'Augmented Reality',
      difficulty: 'Advanced',
      techStack: ['C++', 'TFT_eSPI', 'ESP32-S3', 'LVGL'],
      hardware: ['ESP32-S3', 'ST7789 Micro Display', 'Optical Combiner'],
      githubUrl: 'https://github.com/openvision-org/prism-ar-sdk',
      docsUrl: '/docs',
      stars: 689,
      forks: 114,
      contributors: ['evance', 'mchen'],
      author: 'OpenVision Core',
      license: 'MIT',
      estimatedCostUsd: 68,
      featured: false,
    },
    {
      id: 'prj_9',
      slug: 'cv-lane-walker',
      name: 'OpenCV Crosswalk Detector',
      summary: 'Computer vision pipeline detecting crosswalks and traffic signal states from wearable video.',
      description: 'Processes live ESP32-CAM frames with OpenCV Hough transforms and color segmentation to alert pedestrians of crosswalk alignment.',
      category: 'Computer Vision',
      difficulty: 'Intermediate',
      techStack: ['Python', 'OpenCV', 'FastAPI', 'ESP32-CAM'],
      hardware: ['ESP32-CAM', 'OV2640 Camera', 'Buzzer / Vibrator'],
      githubUrl: 'https://github.com/openvision-org/cv-crosswalk',
      docsUrl: '/ai-lab',
      stars: 462,
      forks: 73,
      contributors: ['mchen', 'apatel'],
      author: 'Marcus Chen',
      license: 'MIT',
      estimatedCostUsd: 33,
      featured: false,
    },
    {
      id: 'prj_10',
      slug: 'openvision-ai-companion',
      name: 'OpenVision AI Companion',
      summary: 'Full-stack AI smart glasses kit with snapshot memory, scene Q&A, and web dashboard.',
      description: 'Connects ESP32-CAM hardware directly to the OpenVision web dashboard and FastAPI AI service for interactive scene understanding.',
      category: 'AI Smart Glasses',
      difficulty: 'Intermediate',
      techStack: ['React', 'Node.js', 'FastAPI', 'ESP32-CAM'],
      hardware: ['ESP32-CAM', 'OV2640 Camera', 'LiPo 500mAh', 'TP4056 Charger'],
      githubUrl: 'https://github.com/openvision-org/openvision-ai-companion',
      docsUrl: '/docs',
      stars: 980,
      forks: 205,
      contributors: ['evance', 'mchen', 'apatel'],
      author: 'OpenVision Core',
      license: 'MIT',
      estimatedCostUsd: 35,
      featured: true,
    },
  ],
  devices: [
    {
      id: 'dev_demo_1',
      ownerId: 'usr_core_1',
      name: 'OpenVision Lab Unit #01',
      boardType: 'AI-Thinker ESP32-CAM',
      ipAddress: '192.168.1.45',
      streamUrl: 'http://192.168.1.45:81/stream',
      snapshotUrl: 'http://192.168.1.45/capture',
      statusUrl: 'http://192.168.1.45/status',
      resolution: 'VGA (640x480)',
      lastConnectedAt: null,
      activityHistory: [
        { event: 'Device Registered', timestamp: '2026-12-18T10:00:00Z', details: 'Configured AI-Thinker ESP32-CAM endpoint' },
      ],
    },
  ],
  discussions: [
    {
      id: 'disc_1',
      type: 'Discussion',
      title: 'Best 3D-printed hinge tolerances for PETG smart glasses temples?',
      body: 'We noticed 0.2mm clearance works well on Bambu/Prusa printers, while 0.25mm prevents binding on Ender-3. What tolerances are working for your builds?',
      author: 'evance',
      tags: ['hardware', '3d-printing', 'frame'],
      upvotes: 24,
      createdAt: '2026-12-15T14:20:00Z',
      replies: [
        { author: 'apatel', body: '0.25mm with M1.4 brass heat-set inserts has been rock solid across 12 prototypes.', createdAt: '2026-12-15T16:05:00Z' },
      ],
    },
    {
      id: 'disc_2',
      type: 'Q&A',
      title: 'ESP32-CAM brownout detector triggered when Wi-Fi + OV2640 initialize together',
      body: 'Whenever my ESP32-CAM connects to Wi-Fi right after esp_camera_init, it reboots with "Brownout detector was triggered". Using a 500mAh LiPo.',
      author: 'mchen',
      tags: ['esp32-cam', 'power', 'troubleshooting'],
      upvotes: 19,
      createdAt: '2026-12-16T09:10:00Z',
      replies: [
        { author: 'evance', body: 'Add a 470uF electrolytic capacitor across 5V and GND, and ensure your LiPo boost converter can deliver at least 1A peak.', createdAt: '2026-12-16T10:02:00Z' },
      ],
    },
    {
      id: 'disc_3',
      type: 'Feature Request',
      title: 'Add WebRTC / low-latency WebSocket frame mode alongside MJPEG',
      body: 'MJPEG over HTTP works great on local LAN, but WebSocket binary JPEG frames would make frame-by-frame AI inference synchronization much cleaner.',
      author: 'mchen',
      tags: ['streaming', 'dashboard', 'roadmap'],
      upvotes: 37,
      createdAt: '2026-12-17T11:45:00Z',
      replies: [],
    },
    {
      id: 'disc_4',
      type: 'Bug Report',
      title: 'OV2640 image appears upside down in v2.1 temple mount',
      body: 'When mounting the ribbon cable on the left temple, the frame needs vertical + horizontal flip in sensor_t.',
      author: 'apatel',
      tags: ['firmware', 'ov2640'],
      upvotes: 11,
      createdAt: '2026-12-17T18:30:00Z',
      replies: [
        { author: 'evance', body: 'Call s->set_vflip(s, 1); and s->set_hmirror(s, 1); right after esp_camera_sensor_get().', createdAt: '2026-12-17T19:00:00Z' },
      ],
    },
  ],
  snippets: [
    {
      id: 'snip_1',
      title: 'ESP32-CAM Camera Initialization (OV2640)',
      category: 'Camera Init',
      hardware: 'ESP32-CAM',
      language: 'cpp',
      description: 'Minimal, reliable OV2640 pin mapping and PSRAM-aware frame buffer setup for AI-Thinker ESP32-CAM.',
      githubUrl: 'https://github.com/openvision-org/openvision-lite-v2',
      author: 'evance',
      code: `#include "esp_camera.h"

#define PWDN_GPIO_NUM  32
#define RESET_GPIO_NUM -1
#define XCLK_GPIO_NUM   0
#define SIOD_GPIO_NUM  26
#define SIOC_GPIO_NUM  27
#define Y9_GPIO_NUM    35
#define Y8_GPIO_NUM    34
#define Y7_GPIO_NUM    39
#define Y6_GPIO_NUM    36
#define Y5_GPIO_NUM    21
#define Y4_GPIO_NUM    19
#define Y3_GPIO_NUM    18
#define Y2_GPIO_NUM     5
#define VSYNC_GPIO_NUM 25
#define HREF_GPIO_NUM  23
#define PCLK_GPIO_NUM  22

bool initOpenVisionCamera() {
  camera_config_t config;
  config.ledc_channel = LEDC_CHANNEL_0;
  config.ledc_timer   = LEDC_TIMER_0;
  config.pin_d0 = Y2_GPIO_NUM; config.pin_d1 = Y3_GPIO_NUM;
  config.pin_d2 = Y4_GPIO_NUM; config.pin_d3 = Y5_GPIO_NUM;
  config.pin_d4 = Y6_GPIO_NUM; config.pin_d5 = Y7_GPIO_NUM;
  config.pin_d6 = Y8_GPIO_NUM; config.pin_d7 = Y9_GPIO_NUM;
  config.pin_xclk = XCLK_GPIO_NUM; config.pin_pclk = PCLK_GPIO_NUM;
  config.pin_vsync = VSYNC_GPIO_NUM; config.pin_href = HREF_GPIO_NUM;
  config.pin_sccb_sda = SIOD_GPIO_NUM; config.pin_sccb_scl = SIOC_GPIO_NUM;
  config.pin_pwdn = PWDN_GPIO_NUM; config.pin_reset = RESET_GPIO_NUM;
  config.xclk_freq_hz = 20000000;
  config.pixel_format = PIXFORMAT_JPEG;
  config.frame_size = psramFound() ? FRAMESIZE_VGA : FRAMESIZE_QVGA;
  config.jpeg_quality = 12;
  config.fb_count = psramFound() ? 2 : 1;
  return esp_camera_init(&config) == ESP_OK;
}`,
    },
    {
      id: 'snip_2',
      title: 'CORS-Enabled MJPEG Stream Handler',
      category: 'Wi-Fi Streaming',
      hardware: 'ESP32-CAM',
      language: 'cpp',
      description: 'Streams multipart/x-mixed-replace JPEG frames on port 81 with Access-Control-Allow-Origin headers.',
      githubUrl: 'https://github.com/openvision-org/openvision-lite-v2',
      author: 'evance',
      code: `static esp_err_t stream_handler(httpd_req_t *req) {
  camera_fb_t * fb = NULL;
  esp_err_t res = ESP_OK;
  char part_buf[64];

  httpd_resp_set_type(req, "multipart/x-mixed-replace;boundary=frame");
  httpd_resp_set_hdr(req, "Access-Control-Allow-Origin", "*");

  while (true) {
    fb = esp_camera_fb_get();
    if (!fb) return ESP_FAIL;
    size_t hlen = snprintf(part_buf, 64,
      "Content-Type: image/jpeg\\r\\nContent-Length: %u\\r\\n\\r\\n", fb->len);
    res = httpd_resp_send_chunk(req, "\\r\\n--frame\\r\\n", 11);
    if (res == ESP_OK) res = httpd_resp_send_chunk(req, part_buf, hlen);
    if (res == ESP_OK) res = httpd_resp_send_chunk(req, (const char *)fb->buf, fb->len);
    esp_camera_fb_return(fb);
    if (res != ESP_OK) break;
  }
  return res;
}`,
    },
    {
      id: 'snip_3',
      title: 'SSD1306 0.96" OLED HUD Status Overlay',
      category: 'Sensors & Displays',
      hardware: 'OLED Display',
      language: 'cpp',
      description: 'Displays Wi-Fi RSSI, battery voltage, and AI status on a 128x64 I2C OLED.',
      githubUrl: 'https://github.com/openvision-org/edgeyolo-hud',
      author: 'mchen',
      code: `#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 display(128, 64, &Wire, -1);

void renderHudStatus(const char* label, int rssi, float battV) {
  display.clearDisplay();
  display.setTextSize(1);
  display.setTextColor(SSD1306_WHITE);
  display.setCursor(0, 0);
  display.printf("OPENVISION HUD\\n");
  display.printf("WiFi: %d dBm\\n", rssi);
  display.printf("Batt: %.2f V\\n", battV);
  display.setCursor(0, 40);
  display.setTextSize(2);
  display.println(label);
  display.display();
}`,
    },
    {
      id: 'snip_4',
      title: 'FastAPI + OpenCV Frame Analysis Client (Python)',
      category: 'AI Integration',
      hardware: 'FastAPI Backend',
      language: 'python',
      description: 'Pulls a single JPEG snapshot from ESP32-CAM and runs OpenCV edge & contour analysis.',
      githubUrl: 'https://github.com/openvision-org/openvision-ai-companion',
      author: 'mchen',
      code: `import requests
import cv2
import numpy as np

ESP32_CAPTURE_URL = "http://192.168.1.45/capture"
resp = requests.get(ESP32_CAPTURE_URL, timeout=5)
img_arr = np.frombuffer(resp.content, np.uint8)
frame = cv2.imdecode(img_arr, cv2.IMREAD_COLOR)

gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
edges = cv2.Canny(gray, 80, 180)
print(f"Captured {frame.shape[1]}x{frame.shape[0]}, edge pixels: {np.count_nonzero(edges)}")`,
    },
  ],
  roadmap: [
    { id: 'rm_1', title: 'ESP32-S3 Sense Native Support', status: 'In Progress', quarter: 'Q1 2027', votes: 84, description: 'First-class pinout and USB-C CDC flashing docs for Seeed XIAO ESP32S3 Sense.' },
    { id: 'rm_2', title: 'WebSerial Firmware Flasher', status: 'Planned', quarter: 'Q2 2027', votes: 112, description: 'Flash OpenVision firmware directly from Chromium browsers using WebSerial.' },
    { id: 'rm_3', title: 'Modular Sensor Plugin SDK', status: 'In Progress', quarter: 'Q1 2027', votes: 67, description: 'Drop-in JSON + C++ manifest for I2C IMUs, ToF distance sensors, and thermal arrays.' },
    { id: 'rm_4', title: 'Offline TinyML Wake-Word', status: 'Research', quarter: 'Q3 2027', votes: 53, description: 'On-device keyword spotting without cloud dependencies.' },
  ],
};
