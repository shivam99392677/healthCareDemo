# UIID Demo Project

Prototype for **Universal Insurance ID (UIID)** emergency verification flow.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Data: Mock in-memory dataset (Mongo-ready schema)

## Features in MVP
- UIID / mobile verification
- Insurance detail fetch with multi-policy support
- OTP consent flow (demo OTP: `123456`)
- Preauthorization simulation
- Dark neon dashboard UI

## Run locally

### 1) Backend
```bash
cd backend
npm install
npm run dev
```

Backend runs at `http://localhost:4000`.

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

### API summary
- `POST /api/verify-uiid`
- `GET /api/insurance/:uiid`
- `POST /api/send-otp`
- `POST /api/verify-otp`
- `POST /api/preauth` (requires Bearer token)
- `GET /api/documents/:uiid` (requires Bearer token)
