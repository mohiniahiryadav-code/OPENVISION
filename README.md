# OpenVision — Open-Source Smart Glasses Ecosystem

> **"See Beyond. Build Together."**

OpenVision is a full-stack open-source platform for exploring, building, streaming, and experimenting with ESP32-CAM smart glasses and modular AI vision pipelines.

## Architecture

- **Frontend (`frontend/`)**: React 18, Vite, Tailwind CSS, Three.js (interactive 3D smart glasses with exploded view), Lucide Icons, QRCode.react.
- **Backend (`backend/`)**: Node.js, Express.js, Mongoose (with automatic local JSON persistence fallback if MongoDB is not running), JWT authentication, bcryptjs.
- **AI Vision Service (`ai-service/`)**: Python, FastAPI, OpenCV (`uvicorn main:app --port 8000`).
- **Firmware (`firmware/`)**: Arduino ESP32-CAM sketch (`openvision_esp32_cam.ino`) with CORS-enabled MJPEG `/stream`, `/capture`, and `/status` endpoints.

## Quick Start

### 1. Install Dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and customize:
- `PORT=5000`
- `MONGODB_URI=mongodb://127.0.0.1:27017/openvision` (optional; falls back to local JSON store if unavailable)
- `JWT_SECRET=your_secure_secret`
- `AI_SERVICE_URL=http://127.0.0.1:8000`
- `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` (optional for GitHub OAuth)

### 3. Run Backend & Frontend
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

### 4. Optional: Run AI Vision Service
```bash
cd ai-service
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
