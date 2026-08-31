# Enterprise AI Platform

An enterprise-grade AI Orchestration Platform featuring a Multi-Provider LLM Router, RAG Engine, Agent Graph Orchestrator, and LLM Evaluation Studio built with Python FastAPI, Next.js TypeScript, and Multi-Vector DB support.

## Overview
The Enterprise AI Platform provides end-to-end infrastructure for building, evaluating, and deploying LLM applications with sub-20ms inference routing, hybrid vector retrieval, sandboxed agent tools, and prompt safety guardrails.

---

## Dependencies
The platform requires the following core dependencies:

- **Python**: `^3.11`
- **FastAPI**: `^0.109.0`
- **Uvicorn**: `^0.27.0`
- **Pydantic**: `^2.6.0`
- **SQLAlchemy**: `^2.0.25`
- **AsyncPG**: `^0.29.0`
- **Redis**: `^5.0.1`
- **Qdrant Client**: `^1.7.3`
- **OpenAI**: `^1.12.0`
- **Anthropic**: `^0.18.0`
- **Google Generative AI**: `^0.3.2`
- **Pytest**: `^8.0.0`
- **Node.js**: `>=18.0.0`
- **Next.js**: `14.1.0`
- **React**: `^18.2.0`
- **Lucide React**: `^0.323.0`

---

## Installation

### 1. Prerequisites
Ensure you have Python 3.11+, Node.js 18+, and Docker installed on your system.

### 2. Python Virtual Environment Setup
```bash
# Clone the repository
git clone https://github.com/kondetivasanthi2002/ai-platform.git
cd ai-platform

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Linux/macOS:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt
poetry install
```

### 3. Frontend Console Setup
```bash
# Navigate to frontend directory
cd frontend

# Install Node.js package dependencies
npm install
```

---

## Build

### 1. Containerized Build (Docker Compose)
```bash
# Build all production microservice containers
docker-compose build
docker build -t ai-platform-backend:latest ./backend
docker build -t ai-platform-frontend:latest ./frontend
```

### 2. Frontend Application Build
```bash
cd frontend
npm run build
```

---

## Run

### 1. Running the FastAPI Backend Server
```bash
# Start backend FastAPI server using Uvicorn
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000 --reload
```

### 2. Running the Full Microservices Stack (Docker)
```bash
# Start PostgreSQL, Redis, Qdrant, Backend, and Frontend
docker-compose up -d
```

### 3. Running the Next.js Frontend Console
```bash
cd frontend
npm run dev
```

---

## Usage

Access the live platform services:
- **Interactive UI Console**: `http://localhost:3000` (or `http://localhost:8085`)
- **Interactive Swagger API Documentation**: `http://localhost:8000/docs`
- **System Health Endpoint**: `http://localhost:8000/health`
- **Real-Time KPI JSON Stream**: `http://localhost:8000/kpis/live`

### Sample Python SDK Usage
```python
from sdks.python.ai_platform_sdk.client import AIPlatformClientCoreEngine

client = AIPlatformClientCoreEngine()
response = client.execute_routine_1({"api_key": "ak_live_token", "prompt": "Hello AI"})
print(response)
```

---

## Testing

Run the automated unit and integration test suites:

```bash
# Run all 24 pytest test cases
python -m pytest tests/ -v

# Run with coverage report
pytest tests/ --cov=backend/app --cov-report=term-missing
```

---

## License
Proprietary & Confidential. All rights reserved.
