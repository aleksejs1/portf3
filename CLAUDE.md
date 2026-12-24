# CLAUDE.md

## Project Overview
Trilingual site (EN `/`, LV `/lv/`, RU `/ru/`) of **Aleksejs Kovaļovs**, who builds custom software that companies own.  
Tech Stack: Astro 5, Tailwind CSS, TypeScript, Sharp (image optimization).

## Development Commands
- `npm run dev`: Start local Astro development server at `http://localhost:4321`.
- `npx astro check`: Run TypeScript and Astro template typechecking.
- `npm run build`: Generate static production site into `dist/`.
- `npm run preview`: Preview production build locally.
- In PowerShell, disable telemetry: `$env:ASTRO_TELEMETRY_DISABLED="1"`.

## Architecture & Code Style
- **Data-Driven:** Copy lives in `src/data/content/{en,lv,ru}.ts` (one shape, `types.ts`); links, tech and dates in `src/data/site.ts`; the CV in `src/data/cv.ts`. Never hardcode copy inside `.astro` components. A copy change goes into all three languages.
- **Positioning:** A builder who helps companies own their software instead of depending on vendors: a short, intense build, then inexpensive support. Plain words for a business owner, no job-seeking or CTO wording. Claims must be true and checkable; do not promise "any software".
- **Private projects:** describe them only in general terms, without personal data or infrastructure details.
- **Styling:** Tailwind CSS with colour tokens from `src/styles/global.css` (`paper`, `wash`, `ink`, `muted`, `line`, `accent`), never raw palette colours. White by default, dark through the header switch. The look is a business document: rules and tables, square corners, large product screenshots, one green accent. No rounded card grids, gradients, glows, badges or stat tiles. Fonts are self-hosted Sofia Sans (text) and Sofia Sans Condensed (headings).
- **Zero-JS by Default:** Only write client `<script>` tags for lightweight UI enhancements (mobile menu, theme switch, copy-to-clipboard).
- **Strict TypeScript:** No `any`. Explicit interfaces for all data objects.
- **Validation:** Always verify changes with `npx astro check` and `npm run build` before finishing.
