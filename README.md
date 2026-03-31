# UIID Demo Project

Prototype for **Universal Insurance ID (UIID)** emergency verification flow.

## Stack
- Frontend: Plain HTML + CSS + JavaScript
- Backend: Node.js + Express
- Data: Mock in-memory dataset (Mongo-ready schema)

## Features in MVP
- UIID / mobile verification
- Insurance detail fetch with multi-policy support
- OTP consent flow (demo OTP: `123456`)
- Preauthorization simulation
- Dark neon dashboard UI

## Run locally

### 1) Start backend API
```bash
cd backend
npm install
npm run dev
```

Backend runs at `http://localhost:4000`.

### 2) Start frontend static site
In a new terminal:
```bash
cd frontend
python3 -m http.server 5500
```

Frontend runs at `http://localhost:5500`.

## How to verify it's working
1. Open `http://localhost:5500`.
2. Enter `UI123456` (or `9876543210`) and click **Verify**.
3. Click **Send OTP**, then keep OTP as `123456` and click **Verify OTP**.
4. Click **Run Preauthorization** and check the result card.

### API summary
- `POST /api/verify-uiid`
- `GET /api/insurance/:uiid`
- `POST /api/send-otp`
- `POST /api/verify-otp`
- `POST /api/preauth` (requires Bearer token)
- `GET /api/documents/:uiid` (requires Bearer token)
