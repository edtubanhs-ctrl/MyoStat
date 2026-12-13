# MyoStat – Remaining Muscle Development Projection

A React + Vite frontend and Node.js + Express + MongoDB backend based on the supplied MyoStat HTML/CSS/JS prototype.

## Features
- Current body composition: FFM, fat mass, FFMI and waist-to-height ratio.
- Conservative, middle and high adjustable FFMI scenarios.
- **Custom Projection**: choose a projection label, target FFMI and target body-fat percentage.
- Training history and frame measurements are recorded as context, not converted into a genetic score.
- Register/login with JWT, password hashing, protected projection CRUD and saved history.
- Frontend-only local demo mode is available when the API is not running. Demo data stays in the browser's localStorage.

## Requirements
- Node.js 20+
- MongoDB local installation or MongoDB Atlas (needed for accounts and server-side saved history)
- VS Code

## Install
1. Open this folder in VS Code.
2. In a terminal:
   ```bash
   cd server
   npm install
   cp .env.example .env
   ```
3. Edit `server/.env` and set `MONGO_URI` and a long random `JWT_SECRET`.
4. Start backend:
   ```bash
   npm run dev
   ```
5. Open a second terminal:
   ```bash
   cd client
   npm install
   cp .env.example .env
   npm run dev
   ```
6. Open the Vite URL shown in the terminal (normally http://localhost:5173).

## Demo mode
The calculator works without MongoDB or the backend. The app automatically uses browser localStorage for saved demo projections when the API cannot be reached. Authentication and cross-device persistence require the backend and MongoDB.

## API
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`
- POST `/api/projections`
- GET `/api/projections`
- GET `/api/projections/:id`
- PUT `/api/projections/:id`
- DELETE `/api/projections/:id`
- POST `/api/calculator/calculate`

## Deployment
Deploy the `client` folder to Vercel and the `server` folder to Render. Set `VITE_API_URL` in the frontend deployment to the deployed API origin plus `/api`. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, and `NODE_ENV=production` on the backend. Never commit `.env`.

## Calculation notes
FFM = weight × (1 − body-fat fraction). FFMI = FFM / height² (height in metres). Scenario target FFM = target FFMI × height². Custom target weight = target FFM / (1 − target body-fat fraction). Difference is a difference in fat-free mass, not a pure skeletal-muscle estimate. None of these calculations determines genetic potential or a biological maximum.
