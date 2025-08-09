# Medical Sales Community - API (Render)

## Setup
1) Copy `.env.example` to `.env` and fill values.
2) `npm install`
3) Initialize DB:
   - Ensure MySQL reachable from server.
   - `node sql/seed_runner.js`
4) Run:
   - `npm start` (Render Start Command)

## Environment Variables
See `.env.example`

## Notes
- CORS: set `CORS_ORIGIN` to your Cafe24 domain.
- Image upload uses AWS S3 (optional). If not needed, remove `/upload` route.
