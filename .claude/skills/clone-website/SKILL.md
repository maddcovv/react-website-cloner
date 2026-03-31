# /clone-website

Clone any website into this React + Vite + Tailwind CSS project.

## Usage

```
/clone-website <url>
```

---

## Pipeline

Execute all phases in order. Do not skip phases. Do not ask for confirmation between phases.

---

### Phase 1: Reconnaissance

Use Chrome MCP to inspect the target site thoroughly before writing a single line of code.

1. Navigate to the URL
2. Take a full-page screenshot — save to `docs/design-references/full-page.png`
3. Extract all computed CSS design tokens:
   - All font families, sizes, weights, line heights
   - All colors (background, text, border, accent, brand) — capture exact hex/rgb/hsl values
   - All spacing values in use (padding, margin, gap)
   - Border radius values
   - Box shadow values
   - Transition/animation durations and easings
4. Run interaction sweep:
   - Scroll the page — note sticky headers, parallax, scroll-triggered animations
   - Hover all interactive elements — note state changes
   - Click menus, modals, dropdowns — note behaviors
   - Resize to 375px, 768px, 1280px, 1920px — note layout shifts
5. Inventory all sections top to bottom — assign each a slug (e.g. `hero`, `nav`, `features`, `pricing`, `footer`)
6. For each section, take a focused screenshot — save to `docs/design-references/<section-slug>.png`
7. Note all external assets: images, videos, fonts, SVG icons

---

### Phase 2: Foundation

Set up the base project styles before building components.

1. Update `src/index.css`:
   - Define all CSS custom properties (design tokens) under `:root`
   - Set base font imports (Google Fonts `@import` or `@font-face`)
   - Set body defaults (font-family, background-color, color, line-height)
2. Update `tailwind.config.js`:
   - Extend theme with extracted colors, fonts, spacing, border-radius, box-shadow values
   - Map to the CSS custom properties defined in index.css
3. Download all assets:
   - Images to `public/images/`
   - Videos to `public/videos/`
   - Favicons/OG images to `public/seo/`
   - SVG icons inline into `src/components/icons.tsx`

---

### Phase 3: Component Specs

Before building, write a detailed spec file for every section.

For each section slug from Phase 1, create `docs/research/components/<section-slug>.md` containing:

```markdown
# <Section Name>

## Layout
Describe the exact layout: grid/flex, columns, alignment, gaps, responsive behavior at each breakpoint.

## Computed CSS (exact values from getComputedStyle)
List every relevant CSS property with its exact computed value.

## Content
All text content, image alt text, link destinations, button labels.

## States
Every interactive state: default, hover, focus, active, disabled, open, closed.

## Responsive
Describe layout changes at 375px, 768px, 1280px, 1920px.

## Assets
List every image, video, icon, and font used in this section with its public path.

## Notes
Any animation, transition, scroll behavior, or unusual implementation detail.
```

Do not proceed to Phase 4 until every section has a spec file.

---

### Phase 4: Parallel Build

Dispatch one builder agent per section using git worktrees.

For each section:

1. Create a git worktree:
   ```bash
   git worktree add ../clone-build-<section-slug> -b build/<section-slug>
   ```

2. In the worktree, build `src/components/<SectionName>.tsx`:
   - Read the spec file for this section
   - Use exact computed values from the spec — no guessing, no approximation
   - Use Tailwind utility classes mapped to the design tokens
   - Use shadcn/ui primitives where appropriate (Button, Card, Dialog, etc.)
   - Use icons from `src/components/icons.tsx`
   - Export a single default React component
   - Include TypeScript props interface
   - Handle all states documented in the spec
   - Be fully responsive per the spec

3. Commit in the worktree:
   ```bash
   git add . && git commit -m "build: <section-slug> component"
   ```

Run all worktree builds in parallel where possible.

---

### Phase 5: Assembly

Merge all worktrees and wire up the page.

1. Merge all build branches:
   ```bash
   for branch in $(git branch | grep 'build/'); do
     git merge $branch --no-edit
   done
   ```

2. Remove worktrees:
   ```bash
   git worktree prune
   ```

3. Update `src/App.tsx`:
   - Import all section components in page order
   - Render them in sequence
   - Add any scroll or intersection-based behavior

4. Update `src/main.tsx` if needed

---

### Phase 6: QA

Verify the clone against the original.

1. Run `npm run dev` and take a screenshot of the running clone
2. Compare against `docs/design-references/full-page.png`
3. Note every visible discrepancy
4. Fix discrepancies — iterate until the clone matches the original at all three breakpoints (375, 768, 1280)
5. Run `npm run lint` and fix all errors
6. Run `npm run build` — confirm it succeeds with zero errors

---

## Builder Agent Rules

Each builder agent (worktree) operates independently. These rules apply in every worktree:

- **Read your spec first.** Every decision must be grounded in the spec file for your section.
- **Use exact values.** If the spec says `font-size: 14px`, use `text-[14px]`. Do not round or substitute.
- **No layout guessing.** If you are unsure of a layout detail, look it up via Chrome MCP before writing code.
- **Tailwind first.** Use Tailwind utilities. Use arbitrary values `[value]` for exact matches not in the theme.
- **shadcn/ui for interactive primitives.** Use Button, Dialog, DropdownMenu, etc. from `src/components/ui/`.
- **No inline styles** unless a value is truly dynamic (e.g. computed from JS).
- **No placeholder content.** Use the exact content from the spec.
- **TypeScript strict.** No `any`. Define props interfaces. Export the interface if it may be reused.
- **One component per file.** Sub-components used only in this section live in the same file.

---

## File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Section component | PascalCase `.tsx` | `HeroSection.tsx` |
| UI primitive | PascalCase `.tsx` | `Button.tsx` |
| Hook | camelCase with `use` prefix | `useScrollPosition.ts` |
| Type file | camelCase | `navigation.ts` |
| Spec file | kebab-case `.md` | `hero-section.md` |
| Screenshot | kebab-case `.png` | `hero-section.png` |

---

## Notes

- If a page has more than 12 sections, group related sections (e.g. `features-grid` covers all feature cards) to keep worktree count manageable.
- If Chrome MCP cannot access a URL (auth wall, bot detection), note it and build from screenshots only.
- Do not clone content you do not have rights to reproduce — focus on structure, layout, and visual design.
