# VSIP Society

**Village Systematic Investment Plan & Smart Indian Village Development Platform**

> *Together We Invest. Together We Develop. Together We Build a Better Future.*  
> **Founder & Project Concept:** Ajit Kumar Kabasi

VSIP Society is an independent, data-driven civic-tech and community-development web application built with **React**, **TypeScript**, and **Vite**. It helps rural communities plan infrastructure, explore village development needs, model voluntary community contributions transparently, track projects from problem report to audit, and visualise masterplan concepts in an interactive 3D studio.

> **Important Notice:** VSIP Society is a proposed independent community-development platform, **not** an official government application or government-approved programme. All baseline metrics, financial simulations, authentication flows, and 3D concept models shown in this preview are illustrative until verified by a village survey, legal/CA review, and appropriate statutory authorities (such as the Gram Sabha / Gram Panchayat).

---

## Key Features

- **3D Glass Hero & Night-to-Day Scroll Transition:** Cursor-reactive 3D frosted-glass hero card with dynamic glare, parallax depth, and a scroll-linked Night-to-Day lighting transition (`NightToDayHero.tsx`).
- **Interactive 3D Village Masterplan Studio:** Rotate, tilt (aerial to eye-level), zoom, toggle 11 GIS layers (boundary, terrain, houses, roads/drainage, pond/water, solar microgrid, education, healthcare, farms, trees/parks, waste), compare current vs. proposed scenarios, measure distances/areas, place or reposition conceptual buildings, and export PNG/JSON plans (`VillageStudio3D.tsx`).
- **VSIP Contribution Calculator & Ledger Safeguards:** Flat, transparent contribution math (`Households × Contribution × Periods`) with frequency options, optional annual step-up, hardship-exemption controls, sector allocation sliders, and dual-authorisation / audit safeguards (`VsipCalculator.tsx`).
- **Separate Market Education Simulator:** Strictly quarantined educational simulator (Nifty 50, Bitcoin, Alphabet) illustrating volatility, drawdowns, fees, and tax assumptions without mixing market speculation with community funds.
- **11-Stage Development Project Workflow:** Track projects from *Problem reported → Verification → Proposal → Cost estimate → Community discussion → Authority approval → Funding confirmation → Implementation → Inspection → Completion report → Audit*, with role-gated problem submission and stage advancement (`ProjectsView.tsx`).
- **Government Schemes & Society Intelligence:** Directory of Central and Odisha State public programmes with official portal links (`.gov.in` / `.nic.in`), paired with a fair, non-profiling Project Priority Scorer (`SchemesAndIntelligence.tsx`).
- **Integrated Sector Modules:** Agriculture, Healthcare, Education & Digital Skills, Environment/Water/Solar, and Economy/SHGs (`SectorsView.tsx`).
- **Society Office, Governance & Village Charter:** 13-clause community charter (aligned with the Constitution of India and Panchayati Raj institutions), 10-role RBAC preview matrix, session audit log, DPDP Rules 2025 privacy checklist, and architecture roadmap (`GovernanceAndOffice.tsx`).
- **Analytics & KPI Dashboard:** Indicator charts and ownership metadata showing each metric's source, update date, and responsible role (`AnalyticsView.tsx`).
- **Source-Citing Development Assistant:** Local, deterministic analytical drawer that summarises gaps, delayed projects, and VSIP totals from the active app state (`AssistantPanel.tsx`).
- **Accessibility & Multilingual UI:** Supports **English**, **हिन्दी (Hindi)**, and **ଓଡ଼ିଆ (Odia)**, plus Light/Dark themes and an `A+` large-text toggle.

---

## Design System

- **60–30–10 Color Rule:** `60%` calm mist daylight ground (`#eef2ef`), `30%` deep forest green (`#14452f`), `10%` warm amber-orange (`#d96b14`) for primary CTAs.
- **Typography:** `Inter Variable` & `Geist Mono Variable` (`@fontsource-variable/inter`, `@fontsource-variable/geist-mono`).
- **Spacing Scale:** Strict 8px grid (`8px`, `16px`, `24px`, `32px`, `48px`).

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6
- **Fonts:** `@fontsource-variable/inter`, `@fontsource-variable/geist-mono`
- **Styling:** Custom CSS design tokens (`src/styles/theme.css`)
- **Graphics & 3D:** HTML5 Canvas isometric 3D renderer & responsive SVG charts

---

## Getting Started

### Prerequisites

- Node.js (v20+ recommended) or Bun

### Install & Run Locally

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build production bundle
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── public/
│   ├── mark.svg
│   └── images/                 # Generated village & sector editorial visuals
└── src/
    ├── main.tsx                # App shell, navigation, i18n, theme, and role preview
    ├── i18n.ts                 # English, Hindi, and Odia translations
    ├── data/
    │   └── villageData.ts      # Roles, schemes, charter clauses, projects, KPIs
    ├── styles/
    │   └── theme.css           # 60-30-10 tokens, 8px grid, dark/light & glass styles
    └── components/
        ├── ActionButton.tsx
        ├── AnalyticsView.tsx
        ├── AssistantPanel.tsx
        ├── GovernanceAndOffice.tsx
        ├── HeroOverview.tsx
        ├── Icons.tsx
        ├── NightToDayHero.tsx
        ├── ProjectsView.tsx
        ├── SchemesAndIntelligence.tsx
        ├── SectorsView.tsx
        ├── VillageStudio3D.tsx
        └── VsipCalculator.tsx
```

---

## Security & Compliance Notes

- Do **not** commit real API keys, tokens, keystores, or personal resident data (such as Aadhaar numbers, bank details, or private medical records) into frontend code or public repositories.
- Before collecting real community contributions or personal household data in production, obtain qualified Indian legal, tax (SEBI CIS), and DPDP Rules 2025 compliance review and connect a secured backend (authentication, database, and append-only audit logging).
