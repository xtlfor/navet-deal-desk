# Navet Deal Desk

A polished React + Tauri desktop portfolio app for freelancers who manage Upwork-style opportunities, proposal drafts, client signals, and revenue analytics.

The project is designed to demonstrate product-grade frontend craft: dense dashboard UI, responsive layouts, local state interactions, desktop app packaging, TypeScript components, and clean visual systems.

![Navet Deal Desk desktop render](docs/design/navet-desktop-render.png)

## Highlights

- Opportunity pipeline with qualified, drafted, interview, and won stages
- Proposal Lab with fit score, reply odds, client signals, and proposal checklist
- Local interactive state for selecting opportunities and generating a tailored proposal opening
- Analytics strip with response trend, reply odds bars, won value, and next action
- Responsive mobile layout with no horizontal page overflow
- Tauri 2 desktop shell configured for a large app-style window

## Tech Stack

- React 19
- TypeScript
- Vite
- Tauri 2
- Rust
- Lucide React
- Playwright for visual QA screenshots

## Run Locally

```bash
npm install
npm run dev
```

## Run As A Desktop App

```bash
npm run tauri dev
```

## Build

```bash
npm run build
```

For the Rust/Tauri layer:

```bash
cd src-tauri
cargo check
```

## Design Artifacts

- Concept: `docs/design/navet-deal-desk-concept.png`
- Desktop render: `docs/design/navet-desktop-render.png`
- Mobile render: `docs/design/navet-mobile-render.png`
