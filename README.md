# St. Camillus de Lellis Catholic Church — Web Portal

[![Parish Website](https://img.shields.io/badge/Status-Production%20Ready-emerald?style=for-the-badge)](https://github.com/Kennysaruni/st-camillus)
[![Build Status](https://img.shields.io/badge/Build-Passing-blue?style=for-the-badge)](https://github.com/Kennysaruni/st-camillus)
[![Archdiocese](https://img.shields.io/badge/Archdiocese-Nairobi-amber?style=for-the-badge)](https://www.archdioceseofnairobi.org)

A responsive web portal built for **St. Camillus de Lellis Catholic Church, Karuguru** (Outstation of St. Peter's Parish, Kwihota under the pastoral care of the Camillian Fathers). Located in Ruiru, Kenya, this application serves a congregation of over 600 members, 200 families, and 11 Small Christian Communities (Jumuiyas).

---

## Key Features

### 1. Dynamic Liturgical Theme Engine
`src/lib/liturgy.ts` and `src/context/LiturgicalContext.tsx` calculate the active Roman Rite liturgical season from the current date and update CSS theme variables automatically:
* **Ordinary Time** -> **Forest Green** (`#1E5E2F`) — Growth, hope, and life.
* **Lent & Advent** -> **Royal Violet** (`#5A1A8F`) — Penance, expectation, and preparation.
* **Easter & Christmas** -> **Vatican Gold** (`#B88E10`) — Light, resurrection, and joy.
* **Feast Days & Martyr Memorials** -> **Crimson Red** (`#B71C1C`) — Fire of charity, blood, and martyrdom.

### 2. Daily Readings Portal (`/readings`)
* **Live Lectionary Feed**: Fetches daily Roman Rite readings (within ±30 days of today) from the Evangelizo feed (`feed.evangelizo.org`).
* **Local & Seasonal Fallbacks**: Falls back to curated local entries in `src/data/readings.ts` and seasonal templates when offline or outside the 30-day window.
* **Swahili Translation**: On-demand paragraph-by-paragraph English-to-Swahili translation via the MyMemory API with session caching.
* **Homily Reflections**: Displays local parish reflections paired with the daily scripture.

### 3. Matangazo Bulletin (`/matangazo`)
* Category filtering (`Liturgy`, `Development`, `Jumuiya`, `Groups`, `General`), keyword search, and past weekly bulletin archives.

### 4. Parish Leadership & Ministries (`/leadership`, `/ministries`)
* Welcome message from Rev. Fr. Reuben Njagi (MI), Executive Committee profiles, interactive ministry showcase, and the 11 active Jumuiyas.

### 5. Stewardship & Strategic Plan (`/giving`, `/strategic`)
* 2026–2031 Key Result Areas (KRAs), priority project tracker, designated funds, and copy-to-clipboard M-PESA Paybill (`522522`) and bank wire details.

---

## Tech Stack

* **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
* **Animations**: [Motion](https://motion.dev/) (`motion/react`)
* **Icons**: [Lucide React](https://lucide.dev/)

---

## Project Structure

```text
st-camillus/
├── public/                    # Favicon, hero carousel images
├── src/
│   ├── assets/                # Parish photography and logos
│   ├── components/            # Shared UI primitives (Navbar, Footer, Hero, GlassCard, SectionHeader)
│   ├── context/               # LiturgicalContext provider & theme hook
│   ├── data/                  # Static parish data (announcements, ministries, readings, parish info)
│   ├── hooks/                 # Client-side History API routing hook
│   ├── lib/                   # Liturgical calendar math & Evangelizo/MyMemory API helpers
│   ├── pages/                 # Route-level page components
│   ├── App.tsx                # Application shell & route map
│   ├── index.css              # Tailwind v4 theme & glassmorphism utilities
│   └── main.tsx               # App entrypoint
├── index.html                 # Metadata & Open Graph tags
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Getting Started

Ensure you have **Node.js** (v18+) and **npm** installed.

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server at http://localhost:3000/
npm run lint     # Type-check with tsc --noEmit
npm run build    # Build production bundle into dist/
```

---

## Transparency & Legal Status
All land parcels utilized by the church (**Ruiru Kiu Block 2/4512 & 2/4513**) are fully registered and secured. The church operates under the direct ecclesiastical care of the Archdiocese of Nairobi.
