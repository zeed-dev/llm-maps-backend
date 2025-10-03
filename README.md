# llm-maps-backend

Backend API for location and directions search using **Google Maps API** and **OpenWebUI (LLM + Ollama)**.  
Packaged with **Docker Compose** for easy setup and deployment.

---

## 🚀 Features
- Find places nearby (e.g., mosque, restaurant)
- Get directions between two locations
- LLM router for natural language queries
- Security: API Key authentication, rate limiting, CORS
- Logging & clean architecture (controllers, usecases, interfaces, entities)
- Fully containerized with Docker Compose

---

## 📦 Setup

### 1. Clone the repo
```bash
git clone <repo-url>
cd llm-maps-backend
```

### 2. Configure `.env`
Create a `.env` file based on `.env.example`:

```env
PORT=8080

# Open WebUI
OPENWEBUI_BASE_URL=http://open-webui:8080
OPENWEBUI_API_KEY=your-openwebui-api-key
OPENWEBUI_MODEL=llama3.1:latest

# Ollama (internal service name in docker-compose)
OLLAMA_API_BASE=http://ollama:11434

# Google Maps
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Backend API Key
MY_API_KEY=sk-1234567890abcdef
```

> 🔑 **Notes:**  
> - `OPENWEBUI_API_KEY` → generate it from OpenWebUI Settings → API Keys  
> - `GOOGLE_MAPS_API_KEY` → generate from Google Cloud Console, enable **Places API, Directions API, Maps Embed API**  
> - `MY_API_KEY` → custom value, used as `x-api-key` for backend authentication  

### 3. Run with Docker Compose
**Production:**
```bash
docker compose up --build -d
```

**Development (hot reload):**
```bash
docker compose -f docker-compose.dev.yml up --build
```

### 4. Access Services
- Backend API → [http://localhost:8080](http://localhost:8080)  
- Open WebUI → [http://localhost:8081](http://localhost:8081)  
- Ollama API → [http://localhost:11434](http://localhost:11434)  

---

## 🔑 API Usage

### Health Check
Authorized:
```bash
curl -H "x-api-key: sk-1234567890abcdef" http://localhost:8080/health
```
Response:
```json
{ "ok": true }
```

Unauthorized:
```bash
curl http://localhost:8080/health
```

---

### Chat (Find Places)

Valid request:
```bash
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -H "x-api-key: sk-1234567890abcdef" \
  -d '{"message":"Where is the nearest mosque?","location":{"lat":-8.597081,"lng":116.100487}}'
```

Example response:
```json
{
  "results": [
    {
      "name": "Masjid Raya Hubbul Wathan",
      "address": "Jl. Pejanggik, Mataram, NTB",
      "rating": 4.8,
      "place_id": "ChIJxxxx",
      "link": "https://www.google.com/maps/search/?api=1&query=Masjid&query_place_id=ChIJxxxx",
      "embed_url": "/embed?place_id=ChIJxxxx"
    }
  ]
}
```

Invalid Message:
```bash
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -H "x-api-key: sk-1234567890abcdef" \
  -d '{"message":""}'
```

Invalid Location:
```bash
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -H "x-api-key: sk-1234567890abcdef" \
  -d '{"message":"test","location":{"lat":"not-a-number","lng":116.100487}}'
```

Unauthorized:
```bash
curl -X POST http://localhost:8080/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Where is the nearest mosque?","location":{"lat":-8.597081,"lng":116.100487}}'
```

---

### Embed Google Maps

By `place_id`:
```bash
curl -H "x-api-key: sk-1234567890abcdef" \
  "http://localhost:8080/embed?place_id=ChIJN1t_tDeuEmsRUsoyG83frY4"
```

By `query`:
```bash
curl -H "x-api-key: sk-1234567890abcdef" \
  "http://localhost:8080/embed?q=mosque"
```

Unauthorized:
```bash
curl "http://localhost:8080/embed?q=mosque"
```

---

## 📂 Project Structure
```
src/
 ├─ controllers/   → Express route handlers
 ├─ usecases/      → Business logic
 ├─ interfaces/    → External service adapters
 ├─ entities/      → Schemas and models
 └─ config/env.ts  → Environment variables
```

---

## ⚙️ Rate Limiting
- Default: **60 requests per minute per IP**  
- Configurable in `src/index.ts`

---

## 🐳 Docker Services
- **backend** → Express + Node.js (port `8080`)  
- **open-webui** → LLM UI & API (port `8081`)  
- **ollama** → Model server (port `11434`)  

Ollama models (e.g. `llama3.1`) are stored in the `ollama-models` volume.  
If the model is not available, pull it manually:
```bash
docker exec -it ollama-dev ollama pull llama3.1
```

---

## ✅ Development
- Install dependencies (optional if not using Docker):
  ```bash
  npm install
  ```
- Start server locally:
  ```bash
  npm run dev
  ```
- Run tests (requires Jest):
  ```bash
  npm test
  ```

---

✍️ **Author:** Muhammad Ziad Alfian  
📌 Demo project: AI + Backend + Google Maps integration  
