# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server
npm run build        # Type-check (vue-tsc) then build for production
npm run preview      # Preview production build locally
npm run type-check   # Run TypeScript type checking only
```

No test runner is configured.

## Architecture

**MontFit** is a Vue 3 + TypeScript SPA (Vite) for fitness training content. It is purely client-side with no backend or API calls — all data is static.

### Key directories

- `src/data/` — Static exercise database; the single source of truth for all training content
- `src/types/` — TypeScript interfaces (`Exercise`, `MuscleGroup`)
- `src/views/` — One view per training module (upper body, back, lower body, nutrition, recovery)
- `src/components/layout/` — `AppSidebar.vue` (navigation shell)
- `src/components/ui/` — `ExerciseRow.vue` (accordion card), `StatRail.vue`
- `src/components/illustrations/` — Custom SVG illustration components per module
- `src/assets/styles/tokens.css` — All design tokens (colors, spacing, radii, transitions)
- `src/assets/styles/global.css` — Resets and global styles
- `src/router/index.ts` — Hash-based routing (`createWebHashHistory`)

### Routing

| Path | View |
|---|---|
| `/` | HomeView |
| `/tren-superior` | UpperBodyView |
| `/parte-posterior` | BackView |
| `/tren-inferior` | LowerBodyView |
| `/nutricion` | NutritionView |
| `/descanso` | RecoveryView |

### Styling conventions

- Dark theme using CSS custom properties defined in `tokens.css`; always use tokens, never hardcode color/spacing values
- Brand accent: `--accent: #f97316` (orange)
- Spacing on a 4px base unit (`--sp-1` through `--sp-16`)
- Fonts: Space Grotesk (display), Inter (body) — loaded via Google Fonts in `index.html`
- Component styles use `<style scoped>`

### Component patterns

- All components use `<script setup>` with Composition API
- Path alias `@` resolves to `src/`
- No state management library (Vuex/Pinia) — data is imported directly from `src/data/exercises.ts`
- Transitions use Vue's `<Transition>` component with CSS classes
