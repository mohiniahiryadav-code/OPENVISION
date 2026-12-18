# OpenVision AI Vision Service

Modular FastAPI + OpenCV microservice for the OpenVision AI Vision Lab.

## Setup

```bash
cd ai-service
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

## Optional Model Integrations
- `YOLO_WEIGHTS_PATH`: Path to YOLOv8/ONNX weights for semantic object detection
- `TESSERACT_CMD`: Path to Tesseract OCR binary for text extraction
- `VLM_API_URL`: External Vision-Language Model endpoint for scene description & VQA
