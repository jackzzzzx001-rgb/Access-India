<div align="center">

# 🇮🇳 Access India

### Find essential help near you

Healthcare, education, civic services, livelihood opportunities, and accessible routes, all in one place.
Voice-first, multilingual, and built for people with disabilities.

[![Live demo](https://img.shields.io/badge/Live%20demo-access--india--eight.vercel.app-0B2E6B?style=for-the-badge)](https://access-india-eight.vercel.app)
![React](https://img.shields.io/badge/React-18-0F766E?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-5-C2410C?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-3-0B2E6B?style=flat-square)
![Docker](https://img.shields.io/badge/Docker-ready-0F766E?style=flat-square)
![No API key](https://img.shields.io/badge/API%20key-not%20required-C2410C?style=flat-square)

**[🌐 Live demo](https://access-india-eight.vercel.app)** · **[🐳 Run with Docker](#-run-with-docker)** · **[💻 Run locally](#-run-locally)**

</div>

> ⚠️ **Prototype notice:** Sample data for prototype. Information may change. Always confirm with the official source before you visit.

---

## 💡 The problem

Many people in India do not know where to get a free clinic, a scholarship, a ration shop or skill training nearby, or whether the place is wheelchair accessible. Information is scattered, mostly in English, and hard to use for people with low digital literacy or disabilities. A wasted trip can cost a day's wages.

## ✅ The solution

**Access India** turns a person's need into a simple, personalised action plan:

1. **Speak or search** for what you need, in your own language.
2. **Check** documents, eligibility, accessibility and the nearest bus stop.
3. **Follow** your plan with a checklist and progress bar.

---

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 🎙️ | **Voice-first input** | Tap the microphone and speak, for example "wheelchair clinic in Mumbai". The app sets the state, category, area and accessibility filters. |
| 🗺️ | **India map** | A schematic map of all 28 states and 8 union territories. Tap a state or pick it from a list. |
| 🌐 | **22 languages + English** | All 22 scheduled languages are in the language menu. 13 have translated screens, and the rest show Hindi, Urdu, Marathi or English until translated. Urdu switches to right-to-left. |
| ♿ | **Built for disabled users** | Large text, high-contrast mode, spoken replies, captions for every response, screen-reader labels and keyboard focus. |
| 🔎 | **Find Services** | Search, category filter, area filter and 5 accessibility filters (wheelchair, step-free, sign language, female staff, evening hours). |
| 📄 | **Service details** | Documents required, eligibility check, accessibility info, nearest bus stop and routes, contact details and an official-source disclaimer. |
| ✅ | **My Plan** | Personal checklist, documents to carry, next step and a progress bar. Saved in your browser. |
| 🚩 | **Report an Issue** | Report closed places, wrong timings, no wheelchair access or wrong contacts. Saved in your browser. |
| 🆘 | **Support page** | One-tap emergency and helpline numbers, disability support information (UDID, travel concession) and easy-use settings. |
| 🌙 | **Dark mode** | Comfortable reading in low light. |
| 🤖 | **AI assistant (optional)** | Natural-language help and plain-language explanations. Without a key it shows "AI assistant unavailable: API key not set." and uses an on-device matcher. |

### 🎙️ Voice commands

Say these on any page, in any of the supported languages:

- "clinic in Adyar", "scholarship help", "ration shop in Jaipur"
- "my plan" opens your plan
- "go home" returns to the home page
- "add to my plan" adds the service you are viewing
- "read it" reads the service details aloud

### ♿ Accessibility

- **Voice in, voice out:** speak your request and hear the answer.
- **Captions:** every response also appears as text, for deaf and hard-of-hearing users.
- **Settings:** text size (normal, large, extra large), high contrast and spoken replies.
- **Large targets:** buttons are at least 44 px tall, with strong colour contrast.
- **Screen readers and keyboard:** labelled controls, visible focus rings, and a list alternative to the map.
- **Accessibility filters:** find wheelchair-accessible, step-free, sign-language and female-staffed services.

---

## 🧰 Tech stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** for styling, with a 3D glassmorphic design (frosted glass, extruded map tiles, pointer tilt)
- **Framer Motion** for animation
- **Lucide React** for icons
- **Web Speech API** (built into Chrome and Edge) for voice input and spoken replies
- **Local JSON data**: no backend, database, login, payment or API key
- **Docker** + **nginx** for one-command start

---

## 🐳 Run with Docker

Requires [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
git clone https://github.com/jackzzzzx001-rgb/Access-chennai.git
cd Access-chennai
docker compose up --build
```

Open **http://localhost:3000**. No `.env` file or secret keys are needed.

Stop with `Ctrl+C`, or run `docker compose down`.

## 💻 Run locally

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build in dist/
```

> 🎤 For voice features use **Chrome or Edge** and allow microphone access. Microphone access works on `localhost` and on https sites.

## 🤖 AI features (optional)

- **Ask Access AI:** describe a need in your own words and get a short answer plus matching services.
- **Explain in simple words:** on every service page, in the user's language.
- The AI runs in a **server function** (`api/assist.js`) so the key is never in the browser. Set `ANTHROPIC_API_KEY` (and optionally `AI_MODEL`) in your Vercel project settings, then redeploy.
- **No key? Nothing breaks.** The app shows "AI assistant unavailable: API key not set." and falls back to an on-device matcher. Docker and local runs work this way.

See `.env.example`. Never commit a real key.

---

## 🗂️ Project structure

```
├── public/                 favicon
├── src/
│   ├── components/         VoiceButton, IndiaMap, A11yPanel, shared cards
│   ├── pages/              Home, Find, Details, Plan, Support, Report
│   ├── data/
│   │   ├── services.json   307 sample services
│   │   └── regions.js      28 states + 8 union territories (map layout)
│   ├── i18n.js             languages and translations
│   ├── voice.js            voice parsing, commands, speech helpers
│   ├── store.jsx           app state (language, region, plan, settings)
│   └── App.jsx             layout, navigation, captions
├── Dockerfile              multi-stage build (Node, then nginx)
├── docker-compose.yml      maps port 3000:3000
├── nginx.conf              serves the app on port 3000
└── .env.example            placeholder values only
```

---

## 📊 Data and language status

- **Services:** 307 sample entries. Chennai (Adyar, T. Nagar, Velachery, Perambur) has the most detailed set of 27. Every other state and union territory has 8 generated samples in its capital city.
- **Translated screens (13):** Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Odia, Urdu, Assamese and Nepali. These cover the core screens and need review by native speakers.
- **Listed, translation pending (9):** Konkani, Maithili, Dogri, Bodo, Sanskrit, Sindhi, Kashmiri, Manipuri and Santali.
- **Voice quality** depends on the browser, device and language.
- Service names and descriptions are in English only.
- Distances, timings, phone numbers and bus routes are illustrative.

## 📥 Using real data

The app ships with sample data, and it can load **official open data** (for example the National Health Portal hospital directory on data.gov.in / AIKosh) with one command:

```bash
node scripts/import-data.mjs --file data-sources/hospitals.csv --cat health --type Hospital \
  --source "Hospital Directory, National Health Portal (NIHFW)" --license "GODL-India" --asof 2015-07 --max 20
```

Real listings show an **Official dataset** tag with the source, licence and data date, and replace the sample listings for that state and category. Full steps and dataset sources are in [`data-sources/README.md`](data-sources/README.md). Timings, cost and accessibility are usually missing from official datasets, so the app tells users to call before they go.

## 🛣️ Roadmap

- Replace sample data with verified government and NGO data, city by city
- Translate every screen into all 22 scheduled languages, reviewed by native speakers
- "Near me" distance with the browser's location
- Better Tamil and regional accent accuracy, and richer voice replies
- Reviewer dashboard for community reports
- Offline support and SMS for low-connectivity areas

---

## 🤝 Contributing

Ideas and corrections are welcome. To add a city, edit `src/data/services.json`. To add or fix a language, edit `src/i18n.js`.

---

<div align="center">

Made with care for India. 🇮🇳

*Sample data for prototype. Information may change.*

</div>
