# Project: React Website Cloner

A template for reverse-engineering any website into a clean React + Vite + Tailwind CSS codebase using AI coding agents.

## Stack

- **React 19** with TypeScript (strict mode)
- **Vite** — build tool and dev server
- **Tailwind CSS v4** — utility-first styling with custom design tokens
- **shadcn/ui** — Radix UI primitives (Button, Card, Dialog, etc.)
- **Lucide React** — default icons (supplemented by extracted SVGs during cloning)
- **React Router v7** — routing (if multi-page clone needed)

## Project Structure

```
src/
  components/
    ui/               # shadcn/ui primitives
    icons.tsx         # Extracted SVG icons from target site
  hooks/              # Custom React hooks
  lib/
    utils.ts          # cn() and shared utilities
  types/              # TypeScript interfaces
  App.tsx             # Root component — assembled page
  main.tsx            # Entry point
  index.css           # Global styles and CSS custom properties (design tokens)
public/
  images/             # Downloaded images from target
  videos/             # Downloaded videos from target
  seo/                # Favicons, OG images
docs/
  research/
    components/       # Spec files — one .md per section
  design-references/  # Screenshots from recon phase
TARGET.md             # Clone target configuration
AGENTS.md             # Agent instructions (this file — single source of truth)
CLAUDE.md             # Claude Code config
tailwind.config.js    # Tailwind theme extensions
```

## Code Style

- **TypeScript strict** — no `any`, all props typed, all interfaces exported if reusable
- **Functional components only** — no class components
- **Named exports** for components used in multiple places; default exports for page-level components
- **Tailwind utilities first** — avoid inline styles; use arbitrary values `[value]` for exact matches
- **No magic numbers** — use CSS custom properties or Tailwind theme tokens
- **Descriptive variable names** — no abbreviations except standard ones (`btn`, `img`, `e` for events)
- **Accessibility** — use semantic HTML, `aria-*` attributes, keyboard navigation for all interactive elements

## Cloning

Run the `/clone-website` skill to start a clone:

```
/clone-website <url>
```

The skill runs a 6-phase pipeline: Reconnaissance, Foundation, Component Specs, Parallel Build, Assembly, QA.

See `.claude/skills/clone-website/SKILL.md` for the full pipeline.

## Commands

```bash
npm run dev        # Start dev server (localhost:5173)
npm run build      # Production build
npm run preview    # Preview production build locally
npm run lint       # ESLint
npm run typecheck  # TypeScript check
npm run check      # lint + typecheck + build
```

## Sync

After editing `AGENTS.md`, run:

```bash
bash scripts/sync-agent-rules.sh
```

This regenerates platform-specific instruction files from AGENTS.md.
