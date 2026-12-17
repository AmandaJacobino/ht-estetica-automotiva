# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
```bash
npm run dev
```
Starts Vite dev server at `http://localhost:5173` with hot reload for `.tsx`, `.ts`, and `.css` changes.

### Build
```bash
npm run build
```
Runs TypeScript type-checking (`tsc -b`) then Vite build. Output in `dist/`.

### Preview Production Build
```bash
npm run preview
```
Local preview of the production build from `dist/`.

### Linting & Type Checking
- **Type check**: `npx tsc --noEmit` (strict mode enabled in tsconfig.json)
- **No dedicated linter configured** — rely on TypeScript strict mode

## Architecture

React 18 + TypeScript (strict) + Vite. Plain CSS in `src/styles/globals.css` (design tokens in `:root`; Tailwind only provides the base reset). Font: self-hosted Saira (`src/styles/fonts.css`).

- `src/App.tsx` — section order: Hero, Services, BeforeAfter, WorkSteps, About, Testimonials, Faq, Contact
- `src/components/sections/` — one file per section, with its content beside it
- `src/components/layout/SectionMenu.tsx` — floating menu (popover API); there is no top navbar
- `src/components/ui/ServiceArt.tsx` — animated line drawings on the service cards
- `src/hooks/useLacquerShader.ts` — WebGL hero background, with CSS fallback and reduced motion support
- `src/lib/whatsapp.ts`, `src/lib/contact.ts` — contact data

Rules: running text is justified (class `j`), brand color is red (`--red`), gold (`--gold`) is reserved for martelinho de ouro.

## Deployment Notes

- No environment variables in current setup
- Build output: `dist/` directory
- **Pending before launch**: replace `og-image.png`, `favicon.svg`, `favicon.ico` placeholders in `index.html` with real assets; update canonical URL if domain changes
- **Email**: `tedescohenrique@hotmail.com` in Contact.tsx/Footer.tsx should be replaced with a dedicated business address before launch

## Key Files to Understand First

1. **App.tsx** — Entry point; shows structure and scroll reveal hook
2. **src/styles/globals.css** — All global styles, design tokens, and CSS component classes
3. **tailwind.config.js** — Color and font definitions
4. **src/components/sections/** — Where content/markup lives; follow ServiceItem data pattern
5. **src/components/ui/SectionHeader.tsx** — Shared section header pattern
