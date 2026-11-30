# Access India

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

## Voice-first input

Tap the big microphone on Home or Find and speak, for example "wheelchair clinic in Adyar" or Tamil words like "உதவித்தொகை". The app sets the category, area and accessibility filters and reads out the number of results. Service pages have a **Listen** button that reads key details aloud. Uses the browser's built-in speech tools (Chrome or Edge recommended, microphone permission required). No API key is needed. If voice is unsupported, the typed search still works.

## Languages and accessibility

- All 22 scheduled languages plus English are in the language list. 13 have translated core screens (Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia, Urdu, Assamese, Nepali). The other 9 (marked *) show Hindi, Urdu, Marathi or English text until translated. Urdu switches the layout to right-to-left. Voice input and spoken replies use the matching language code (for example `hi-IN`).
- Voice commands on every page: "my plan", "go home", "add to my plan", "read it".
- Every response is shown as a caption and spoken aloud (can be switched off) for blind, deaf and low-vision users.
- Accessibility settings: text size, high contrast, spoken responses. Screen-reader labels and keyboard focus are supported.
- India map: a schematic tile map of all 28 states and 8 union territories. Every region has sample services (Chennai has the most detailed set). Add real data by editing `src/data/services.json`.
- Support page: emergency and helpline numbers, disability support information and easy-use settings.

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
