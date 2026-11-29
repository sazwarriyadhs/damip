# Digital Asset Market Intelligence Platform

A demonstration platform concept for digital asset market intelligence,
initially focused on CS2 marketplace data.

## Architecture

- Next.js: Web dashboard
- Go: API and backend services
- Python: Market analytics and intelligence
- PostgreSQL: Asset and price history
- Redis: Caching and short-lived market data

## Project status

Initial architecture scaffold. Marketplace connectors, analytics,
authentication and production integrations are not yet implemented.

## Quick start

1. Copy `.env.example` to `.env`.
2. Start infrastructure:

   docker compose up -d

3. Start Go API:

   cd services/api
   go run ./cmd/server

4. Start intelligence service:

   cd services/intelligence
   python -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload --port 8000

5. Start web application:

   cd apps/web
   npm install
   npm run dev

Web: http://localhost:3000
Go API: http://localhost:8080/health
Python: http://localhost:8000/docs

## Important

The initial demo is a proposed architecture, not a representation of
Skinscanner's internal systems. Use synthetic or authorised data only.
