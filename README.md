# Candidate Profile Playground

Goal: store a real candidate profile in MongoDB and expose it via a small API with a minimal React UI for queries.

## Architecture
- **API**: Node.js + Express + MongoDB (Mongoose)
- **Frontend**: React (Vite)
- **Docs**: `docs/schema.md`

## Live URLs
- Frontend (Vercel): `REPLACE_WITH_FRONTEND_URL`
- Backend (Vercel): `REPLACE_WITH_BACKEND_URL`
- Repo: `REPLACE_WITH_REPO_URL`

Resume: https://drive.google.com/file/d/1GxChVmYMiC0-TCa9Bwefjv6vbkb_XBZ0/view

## API Endpoints
- `GET /health`
- `GET /profile`
- `POST /profile`
- `PUT /profile`
- `GET /projects?skill=python`
- `GET /skills/top`
- `GET /search?q=next`

## Local Setup
### Prerequisites
- Node.js 18+
- MongoDB Atlas connection string

### Backend
```bash
cd api
cp .env.example .env
npm install
npm run seed
npm run dev
```

### Frontend
```bash
cd web
cp .env.example .env
npm install
npm run dev
```

## Production (Vercel)
### Backend
1. Create a new Vercel project pointing to the `api` folder.
2. Set `MONGODB_URI` and `FRONTEND_URL` environment variables in Vercel.
3. Deploy. Vercel uses `api/vercel.json` to route to `server.js`.

### Frontend
1. Create a new Vercel project pointing to the `web` folder.
2. Set `VITE_API_BASE` to your deployed backend URL.
3. Deploy.

## Sample cURL
```bash
curl -s https://YOUR_BACKEND_URL/health
curl -s https://YOUR_BACKEND_URL/profile
curl -s "https://YOUR_BACKEND_URL/projects?skill=Next.js"
curl -s "https://YOUR_BACKEND_URL/search?q=resume"
```

## Postman
Import `docs/postman_collection.json` and set `baseUrl` to your API URL.

## Schema
See `docs/schema.md` for collection details and indexes.

## Known Limitations
- Single profile document (by design for this assignment).
- No authentication on write endpoints.
- Basic query matching only (no full-text search index).

## Acceptance Criteria Mapping
- `GET /health` returns 200.
- Query endpoints return filtered results; seed data visible in UI.
- README is complete, URLs load without errors.
