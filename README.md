# Access Chennai

A prototype web app that helps Chennai residents find nearby healthcare, education, civic, livelihood and transport services, then turns their picks into a simple action plan.

**Stack:** React 18 · Vite · Tailwind CSS · Framer Motion · Lucide icons. No backend, login, payments or API keys. All data is local JSON (`src/data/services.json`).

> Sample data for prototype. Information may change.

## Run with Docker (recommended)

```bash
docker compose up --build
```

Open <http://localhost:3000>. No `.env` file or secret keys are needed.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build in dist/
```

## Features

- Home with hero search, category cards, how-it-works, featured services and an accessibility promise
- Find Services: search, category, area (Adyar, T. Nagar, Velachery, Perambur) and 5 accessibility filters
- Service details with documents, eligibility check, accessibility info, bus stop and route, contact
- My Plan: per-service checklist, documents to carry, next step and progress bar (saved in localStorage)
- Report an Issue: saved in localStorage (`ac_reports`)
- Tamil / English toggle and dark mode
- Mobile bottom navigation

## Optional AI assistant

Works with no key and shows "AI assistant unavailable: API key not set." To switch on the demo assistant, copy `.env.example` to `.env` and set `VITE_AI_API_KEY`. In this prototype the assistant only matches your words against local sample services; it makes no network calls.

## Notes

- Distances, timings, contacts and bus routes are illustrative sample values. Always confirm with the official source.
- Service names and descriptions are English only; the interface is bilingual.
