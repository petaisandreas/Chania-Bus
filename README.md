# Chania Bus — live arrivals

A modern replacement for the Chania urban-bus telematics ("τηλεματική") page:
live arrivals per stop on a clean map, built on the existing Citybus data API.

**Stack:** React + Vite + Leaflet (OpenStreetMap — no Google Maps key needed).

## Setup

```bash
npm install
cp .env.example .env.local   # then set VITE_CITYBUS_TOKEN
npm run dev
```

Open http://localhost:5173.

## You need an API token

The app talks to `rest.citybus.gr` (agency code `120`) and every call needs a
Bearer token. **Get your own** — see [`docs/operator-email.md`](docs/operator-email.md)
for a ready-to-send request to the operator / vendor. Do **not** reuse the token
embedded in the official site: it isn't ours and it rotates/expires.

Set it in `.env.local`:

```
VITE_CITYBUS_TOKEN=your-token-here
```

## Structure

- `src/api/citybus.js` — thin client for the 6 API endpoints
- `src/hooks/useLiveArrivals.js` — polling hook for live arrivals
- `src/components/` — `StopSearch`, `LiveArrivals`, `MapView`
- `docs/API.md` — reverse-engineered API reference
- `docs/operator-email.md` — token request (EL + EN)

## Status

Scaffold complete and building. Live data is wired but **untested against the
real API** until a token is in place — field names in `docs/API.md` were read
from the official page's JS and should be confirmed against live responses.
