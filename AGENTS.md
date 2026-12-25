# AGENTS.md — AI Developer & Agent Guidelines

> **Target Audience:** AI Coding Assistants (Antigravity, Cursor, Claude Code, GitHub Copilot, Windsurf) and human contributors.  
> **Project:** Site of **Aleksejs Kovaļovs**, who builds custom software that companies own.  
> **Repository:** `kovalovs2`

---

## 1. Core Positioning

The reader is a business owner or manager, not a recruiter. The site answers: which problem can he solve, and why trust him?

1. **Promise:** custom software built around the company and owned by it, so it does not depend on vendors.
2. **Model:** a short, intense build with an agreed scope and price, then inexpensive support (security updates, monitoring, small fixes).
3. **Ownership includes independence from the author:** the client holds the code, data and access; documentation and tests allow handover.
4. **Honesty:** say when building is the wrong choice. No "any software" promises, no numbers that cannot be checked.
5. **Discretion:** no job-seeking wording, and no statement about whether he works as an employee or through a company. Private projects are described only in general terms.
6. **Languages:** English, Latvian and Russian carry the same content. Change all three together.

---

## 2. Technical Stack & Architectural Constraints

- **Astro 7 (`output: "static"`):**
  - Keep the site **Zero-JS by default**. Only use client scripts for essential progressive enhancements (mobile menu, theme switch, email copy).
  - Do not introduce heavy client frameworks (React, Vue) unless explicitly requested.

- **Content & Data Separation:**
  - **Never hardcode portfolio content** directly into `.astro` UI components.
  - `src/data/content/{en,lv,ru}.ts` — all copy, one shape defined in `types.ts`.
  - `src/data/site.ts` — contacts, locales, project links, tech and dates.
  - `src/data/cv.ts` — the CV (`/cv`, English).

- **Styling:**
  - Use the colour tokens from `src/styles/global.css` (`paper`, `wash`, `ink`, `muted`, `line`, `accent`), never raw palette colours, so both themes work.
  - White by default; dark theme through the switch in the header, remembered in `localStorage`.
  - The look is a business document: rules and tables, square corners, large product screenshots, one green accent. No rounded card grids, gradients, glows, badges or stat tiles.
  - Self-hosted fonts: Sofia Sans for text, Sofia Sans Condensed for headings. No Google Fonts requests on the home pages.
  - `/cv` keeps its own print styles.

- **Strict TypeScript:**
  - Strict mode enabled (`extends: "astro/tsconfigs/strict"`).
  - All data structures must have explicit TypeScript interfaces.
  - Zero TypeScript errors (`npx astro check` must report 0 errors).

- **Image Assets:**
  - Use Astro's built-in `<Image />` component from `astro:assets` for local images.
  - The image pipeline utilizes `sharp` for automatic WebP conversion and responsive scaling.

---

## 3. Essential Commands Cheat Sheet

| Task | Command |
| :--- | :--- |
| **Dev Server** | `npm run dev` |
| **Type Check** | `npx astro check` |
| **Build** | `$env:ASTRO_TELEMETRY_DISABLED="1"; npx astro build` |
| **Preview Build** | `npx astro preview` |

> [!IMPORTANT]
> In automated/non-interactive terminal environments on Windows, always prepend `$env:ASTRO_TELEMETRY_DISABLED="1"` to avoid interactive telemetry prompts.

---

## 4. Verification Workflow for Agents

Before completing any task or claiming work is done, an AI agent **must run and verify**:

1. `npx astro check` — Ensure 0 errors and 0 warnings.
2. `npx astro build` — Ensure the static production build compiles cleanly without errors.
3. Review git changes to make sure no unwanted files (e.g. `.astro/`, `dist/`, logs) are staged or modified.
