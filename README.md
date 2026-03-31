# React Website Cloner

Clone any website with one command using AI coding agents. React + Vite edition.

> Recommended agent: **Claude Code** with Chrome MCP enabled (`claude --chrome`)

## Quick Start

```bash
# 1. Clone this template
git clone https://github.com/your-username/react-website-cloner.git my-clone
cd my-clone

# 2. Install dependencies
npm install

# 3. Edit TARGET.md — set the URL and fidelity level
# 4. Start your AI agent
claude --chrome

# 5. Run the skill
/clone-website https://example.com
```

## How It Works

The `/clone-website` skill runs a 6-phase pipeline:

1. **Reconnaissance** — screenshots, design token extraction, interaction sweep (scroll, hover, responsive)
2. **Foundation** — sets up fonts, colors, CSS custom properties, downloads all assets
3. **Component Specs** — writes a detailed spec file per section with exact computed CSS values, states, and content
4. **Parallel Build** — dispatches builder agents in git worktrees, one per section
5. **Assembly** — merges worktrees, imports all components into `App.tsx`
6. **QA** — visual diff against original, fix discrepancies, confirm clean build

## Stack

| | |
|---|---|
| Framework | React 19 + Vite |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| UI Primitives | shadcn/ui (Radix) |
| Icons | Lucide React + extracted SVGs |
| Routing | React Router v7 |

## Project Structure

```
src/
  components/
    ui/               # shadcn/ui primitives
    icons.tsx         # Extracted SVG icons
  hooks/              # useScrollPosition, useIntersectionObserver, useMediaQuery
  lib/utils.ts        # cn() utility
  types/              # TypeScript interfaces
  App.tsx             # Assembled page
  main.tsx            # Entry point
  index.css           # CSS custom properties + Tailwind
public/
  images/             # Downloaded images
  videos/             # Downloaded videos
  seo/                # Favicons, OG images
docs/
  research/components/ # Spec files — one .md per section
  design-references/   # Screenshots from recon
TARGET.md             # Clone target configuration
AGENTS.md             # Agent instructions (single source of truth)
CLAUDE.md             # Claude Code config
```

## Commands

```bash
npm run dev        # Dev server (localhost:5173)
npm run build      # Production build
npm run preview    # Preview production build
npm run lint       # ESLint
npm run typecheck  # TypeScript check
npm run check      # lint + typecheck + build
```

## Supported Agents

| Agent | Status |
|-------|--------|
| Claude Code | Recommended |
| Cursor | Supported |
| Windsurf | Supported |
| Cline | Supported |
| GitHub Copilot | Supported |

## Prerequisites

- Node.js 20+
- Claude Code with Chrome MCP (`claude --chrome`)

## vs Next.js version

This is a pure React + Vite version of the website cloner concept. Use this when:
- You want a lightweight SPA without server-side rendering
- You are building a portfolio clone, prototype, or reference build
- You want simpler deployment (static hosting, GitHub Pages, Netlify, Vercel)

Use the Next.js version when you need SSR, server components, or API routes.

## License

MIT
