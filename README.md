
# JS Gym Portal — Healthcheck App
A tiny Next.js app that verifies deploy + DB connection.

## Run locally
npm install
# create a .env file next to package.json with:
# DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/postgres
npm run dev

## Deploy to Vercel
- New Project → import zip
- Add env var DATABASE_URL (same as local)
- Add domain portal.jsgymnastics.co.uk when Vercel is verified
- If home page shows ✅ you're good
