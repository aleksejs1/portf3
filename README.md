# kovalovs.lv

> **Site of Aleksejs Kovaļovs: custom software that companies own.** English, Latvian and Russian.  
> Built with **Astro 7**, **Tailwind CSS**, and **TypeScript**.

[![Astro](https://img.shields.io/badge/Astro-7.x-BC52EE.svg?style=flat&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-100%2F100-success.svg?style=flat&logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/)

---

## 🧭 Overview

The site speaks to business owners: which problems custom software solves, what has been built, how the work goes, and who owns the result. `/` is English, `/lv/` Latvian, `/ru/` Russian; `/cv` is the CV in English.

---

## 🛠️ Tech Stack

- **Framework:** [Astro 7](https://astro.build) (Zero-JS static generation by default)
- **Styling:** [Tailwind CSS](https://tailwindcss.com)
- **Language:** [TypeScript](https://www.typescriptlang.org) (Strict mode)
- **Icons:** [Lucide Astro](https://lucide.dev)
- **Image Optimization:** Built-in Astro Assets powered by [Sharp](https://sharp.pixelplumbing.com/) (auto WebP conversion)

---

## 🚀 Quick Start (Development & Build)

### Prerequisites
- **Node.js:** v22.23.4+ (required by Astro 7)
- **Package Manager:** `npm` (or `pnpm` / `bun`)

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone git@github.com:aleksejs1/portf3.git
cd portf3
npm install
```

### 2. Local Development Server
Start the local hot-reloading dev server:
```bash
npm run dev
```
Open **[http://localhost:4321](http://localhost:4321)** in your browser.

### 3. Type Checking & Diagnostics
Validate TypeScript types and Astro template integrity:
```bash
npm run check
# or: npx astro check
```

### 4. Production Build
Compile static HTML, CSS, client scripts, and optimized images into the `dist/` directory:
```bash
npm run build
```

### 5. Preview Production Build
Test the compiled production output locally:
```bash
npm run preview
```
Visit **[http://localhost:4321](http://localhost:4321)** to verify production performance.

### 6. Docker & Production Deployment
The repository includes a production-ready, multi-stage Docker setup. It compiles the project inside `node:22-alpine` and serves the static output via an ultra-lightweight `nginx:alpine` image (~25MB), configured with Gzip, aggressive cache headers for immutable assets, security headers, and health checks.

```bash
# 1. Copy environment template (default PORT=8210)
cp .env.example .env

# 2. Build and run container in detached mode
docker compose up -d --build

# 3. Check health and status
docker compose ps
curl http://localhost:8210/healthz

# 4. View container logs
docker compose logs -f
```

The container automatically restarts on failure or reboot (`restart: unless-stopped`). Expose port `8210` to your reverse proxy (Nginx, Traefik, Caddy, Cloudflare Tunnel).

---

## 📂 Project Structure

```text
portf3/
├── public/                       # Static public assets
│   ├── favicon.svg               # Sleek monogram favicon
│   └── profile.jpg               # Fallback profile portrait
├── src/
│   ├── assets/                   # Portrait and product screenshots (optimized by Sharp)
│   ├── components/home/          # Sections of the home page
│   ├── data/
│   │   ├── content/              # All copy: en.ts, lv.ts, ru.ts, shape in types.ts
│   │   ├── site.ts               # Contacts, locales, project links and tech
│   │   └── cv.ts                 # CV content
│   ├── layouts/Layout.astro      # HTML shell, SEO, hreflang, fonts
│   ├── styles/global.css
│   └── pages/                    # index, lv/, ru/, cv
├── astro.config.mjs              # Astro configuration
├── tailwind.config.mjs           # Tailwind theme configuration
├── postcss.config.mjs            # Runs Tailwind and Autoprefixer
├── tsconfig.json                 # TypeScript strict configuration
├── AGENTS.md                     # Agentic AI guidelines & codebase rules
├── CLAUDE.md                     # Claude Code CLI context & instructions
└── package.json
```

---

## 📝 How to Update Content

1. **Copy:** edit `src/data/content/en.ts`, `lv.ts` and `ru.ts` together. The shared type makes a missing field a build error.
2. **Links, tech, dates, contacts:** `src/data/site.ts`.
3. **CV:** `src/data/cv.ts`.
4. **Images:** `src/assets/`.

---

## 🌐 Deployment Options

Since this project outputs clean, static HTML/CSS/JS (`output: "static"`), it can be deployed anywhere with zero server runtime costs:

- **Cloudflare Pages:** Connect Git repo, framework preset: `Astro`, build command: `npm run build`, output directory: `dist`.
- **Vercel:** Connect Git repo, preset: `Astro`, output directory: `dist`.
- **GitHub Pages:** Add an Astro GitHub Actions workflow deploying the `dist` directory.
- **Static Nginx / Caddy VPS:** Run `npm run build` and point your web server root to `/path/to/dist`.

---

## 📄 License

Personal portfolio content &copy; 2026 Aleksejs Kovaļovs. Source code available under the [MIT License](LICENSE).
