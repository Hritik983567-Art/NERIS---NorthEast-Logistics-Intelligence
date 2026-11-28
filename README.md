# NERIS — North-East Regional Emergency Transit System

**Real-Time Smart Logistics, GIS Hazard Intelligence & Emergency Corridor Platform for North-Eastern India**

*Covering all 8 North-Eastern states: Assam, Arunachal Pradesh, Meghalaya, Nagaland, Manipur, Mizoram, Tripura, and Sikkim.*

---

## Core Capabilities

1. **Interactive North-East GIS Map (`Terrain` & `Satellite`):**
   - Focused on the 8 North-Eastern states with precise GeoJSON borders, clean state labels, and live counters.
   - Real-time overlays for **Active Hazards** (`/api/v1/live/incidents`), **Highway Corridors** (`/api/v1/network/*` + live Open-Meteo weather), **Emergency Shelters & Hospitals** (`/api/v1/emergency-resources/resources`), and **Officer Convoys** (`/api/v1/telemetry/simulation`).
2. **Real-Time Weather & Composite AI Hazard Index:**
   - Live Open-Meteo weather telemetry (`/api/v1/live/weather`) across 12 regional hubs (temperature, precipitation, wind speed, monsoon status) synced every 30 seconds.
   - Dynamic 8-state status summary, nearest safe shelter lookup, and real-time corridor passability (`CLEAR` / `CAUTION` / `BLOCKED`).
3. **Authentic NER Regional News & Disaster Feed:**
   - Live regional RSS intelligence (`/api/v1/news`) strictly filtered to the 8 North-Eastern states, sorted newest-first, with automatic per-article publisher image extraction (`og:image` / `twitter:image` / RSS media) and 60-second auto-refresh.
4. **Deterministic Risk Routing & AI Route Planner:**
   - Calculates terrain-penalized shortest paths and alternate detour corridors using NetworkX and live hazard data.
5. **Vehicle Telemetry, Proximity Alerts & Offline Field Reporting:**
   - Real-time convoy tracking with Haversine proximity alerts and offline-first field incident reporting with IndexedDB queueing and idempotent batch sync.

---

## Architecture Overview

- **Frontend:** React 18, Vite, React-Leaflet, Lucide Icons
- **Backend:** FastAPI (Python 3.10+), NetworkX, Open-Meteo REST API, Regional RSS Crawlers
- **Cloud / Persistence Adapters:** Local JSON/cache fallback with optional AWS DynamoDB, S3, Cognito, and Bedrock integration

---

## Local Development

### Prerequisites
- Python 3.10+
- Node.js 18+

### Start Both Servers
Run `start-dev.bat` or start each service manually:

```powershell
# 1. Backend (FastAPI on http://localhost:8000)
cd backend
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

# 2. Frontend (Vite on http://localhost:5173)
npm --prefix frontend run dev
```

- **Web App:** http://localhost:5173/
- **API Docs (Swagger):** http://localhost:8000/docs

---

## Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — System & data flow architecture
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Build and deployment instructions
- [docs/API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md) — REST API reference
- [docs/SECURITY.md](./docs/SECURITY.md) — Authentication & security controls
