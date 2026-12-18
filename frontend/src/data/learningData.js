export const LEARNING_MODULES = [
  {
    id: 'mod_1',
    number: 1,
    title: 'Introduction to Smart Glasses',
    level: 'Beginner',
    duration: '20 min',
    objectives: [
      'Understand optical combiners, temple weight balance, and wearable ergonomics',
      'Compare camera-first vs HUD-first open-source architectures',
    ],
    tutorial: 'Smart glasses place a camera, microcontroller, and battery on a lightweight frame (<50g). Balancing the battery on the left temple and the ESP32-CAM on the right temple prevents nose-bridge fatigue.',
    exercise: 'Use the Hardware Lab Build-Cost Calculator to design a sub-45g glasses bill of materials under $35.',
    videoResource: 'https://www.youtube.com/results?search_query=esp32+cam+smart+glasses+build',
    code: `// Weight Budget Target (OpenVision Lite v2)
Frame (PETG 3D Print): 16g
ESP32-CAM + OV2640:    12g
3.7V 500mAh LiPo:      11g
TP4056 + Wiring:        5g
Total:                 44g`,
  },
  {
    id: 'mod_2',
    number: 2,
    title: 'Understanding ESP32 and ESP32-CAM',
    level: 'Beginner',
    duration: '30 min',
    objectives: [
      'Learn ESP32 dual-core architecture and 4MB PSRAM role in JPEG buffering',
      'Identify safe GPIOs that do not conflict with the OV2640 camera bus',
    ],
    tutorial: 'The AI-Thinker ESP32-CAM dedicates most GPIOs to the 8-bit parallel camera bus and microSD slot. GPIOs 12, 13, 14, 15, and 16 are commonly used for auxiliary I2C sensors when SD card is disabled.',
    exercise: 'Inspect the ESP32-CAM pinout in the Hardware Lab and identify which pin must be grounded to enter bootloader mode.',
    videoResource: 'https://www.youtube.com/results?search_query=esp32+cam+pinout+explained',
    code: `// Check if PSRAM is enabled before allocating VGA buffers
if (psramFound()) {
  config.frame_size = FRAMESIZE_VGA;
  config.fb_count = 2;
} else {
  config.frame_size = FRAMESIZE_QVGA;
  config.fb_count = 1;
}`,
  },
  {
    id: 'mod_3',
    number: 3,
    title: 'Camera Streaming Fundamentals',
    level: 'Beginner',
    duration: '35 min',
    objectives: [
      'Understand MJPEG multipart/x-mixed-replace HTTP streaming',
      'Configure CORS headers for browser-based dashboards',
    ],
    tutorial: 'MJPEG streams send a continuous sequence of JPEG frames over a single persistent HTTP connection. Because every frame is self-contained, packet loss recovers instantly without keyframe artifacts.',
    exercise: 'Open the Live Dashboard, enter your ESP32-CAM IP, and test the /status probe and /stream feed.',
    videoResource: 'https://www.youtube.com/results?search_query=esp32+cam+mjpeg+streaming',
    code: `httpd_resp_set_type(req, "multipart/x-mixed-replace;boundary=123456");
httpd_resp_set_hdr(req, "Access-Control-Allow-Origin", "*");`,
  },
  {
    id: 'mod_4',
    number: 4,
    title: 'Embedded Programming',
    level: 'Intermediate',
    duration: '45 min',
    objectives: [
      'Write non-blocking Wi-Fi reconnect loops and FreeRTOS tasks',
      'Manage power consumption with light-sleep and frame rate throttling',
    ],
    tutorial: 'Running Wi-Fi and camera DMA simultaneously draws ~180-250mA. Pinning the HTTP server to Core 0 and sensor polling to Core 1 prevents frame drops.',
    exercise: 'Modify the firmware template in Code Playground to toggle the flash LED on GPIO 4 via an HTTP endpoint.',
    videoResource: 'https://www.youtube.com/results?search_query=esp32+freertos+tasks+tutorial',
    code: `xTaskCreatePinnedToCore(
  sensorLoopTask, "SensorTask", 4096, NULL, 1, NULL, 1
);`,
  },
  {
    id: 'mod_5',
    number: 5,
    title: 'Computer Vision',
    level: 'Intermediate',
    duration: '40 min',
    objectives: [
      'Decode JPEG byte streams into OpenCV matrices',
      'Compute edge density, brightness, and bounding contours',
    ],
    tutorial: 'Offloading computer vision to a Python FastAPI node keeps the wearable light and cool while giving you full access to OpenCV, NumPy, and GPU acceleration.',
    exercise: 'Upload a sample image to the AI Vision Lab and inspect the OpenCV structural region output.',
    videoResource: 'https://www.youtube.com/results?search_query=opencv+python+fastapi+tutorial',
    code: `edges = cv2.Canny(gray, 80, 180)
contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)`,
  },
  {
    id: 'mod_6',
    number: 6,
    title: 'AI Integration',
    level: 'Intermediate',
    duration: '45 min',
    objectives: [
      'Integrate YOLOv8, Tesseract OCR, or Vision-Language Models',
      'Design modular inference pipelines with confidence thresholds',
    ],
    tutorial: 'OpenVision uses a modular REST interface (/analyze) so you can swap between lightweight OpenCV heuristics, local ONNX/YOLO weights, or cloud VLMs without changing your glasses firmware.',
    exercise: 'Configure AI_SERVICE_URL in Settings and test a live snapshot from your glasses.',
    videoResource: 'https://www.youtube.com/results?search_query=yolov8+fastapi+object+detection',
    code: `// Send captured frame to FastAPI AI Lab
const form = new FormData();
form.append('file', imageBlob, 'frame.jpg');
form.append('task', 'object_detection');
await fetch('http://127.0.0.1:8000/analyze', { method: 'POST', body: form });`,
  },
  {
    id: 'mod_7',
    number: 7,
    title: 'Building Your First Smart Glasses',
    level: 'Intermediate',
    duration: '60 min',
    objectives: [
      'Solder the TP4056, LiPo, and 5V boost circuit safely',
      'Assemble and calibrate the 3D-printed frame and camera angle',
    ],
    tutorial: 'Follow the step-by-step ESP32-CAM Setup Guide to flash firmware, verify the stream on your desk, and then route the 24-pin FPC cable into the temple channel.',
    exercise: 'Complete all 9 steps in the ESP32-CAM Setup Guide and log your first connection in the Live Dashboard.',
    videoResource: 'https://www.youtube.com/results?search_query=diy+open+source+smart+glasses',
    code: `// Pre-flight Checklist
[x] Continuity check on 5V and GND (no shorts)
[x] IO0 jumper removed after flashing
[x] Same 2.4GHz Wi-Fi SSID as laptop`,
  },
  {
    id: 'mod_8',
    number: 8,
    title: 'Advanced Wearable Technology',
    level: 'Advanced',
    duration: '50 min',
    objectives: [
      'Combine I2C OLED HUDs with IMU head-gesture controls',
      'Design custom KiCad rigid-flex temple PCBs',
    ],
    tutorial: 'Advanced builds replace jumper wires with a 2-layer temple PCB integrating ESP32-S3, battery management, I2S mic, and an I2C bus for OLED + MPU6050.',
    exercise: 'Explore the PrismAR Open SDK and GestureSense IMU projects in Explore Projects.',
    videoResource: 'https://www.youtube.com/results?search_query=wearable+pcb+design+kicad+esp32',
    code: `// Simultaneous I2C OLED (0x3C) + MPU6050 (0x68)
Wire.begin(I2C_SDA, I2C_SCL);
display.begin(SSD1306_SWITCHCAPVCC, 0x3C);
mpu.begin(0x68);`,
  },
];
