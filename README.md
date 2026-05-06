# Docfliq Campaigns

Two responsive pages built with Next.js 14 (App Router):

- `/` — campaign catalog
- `/campaigns/[id]` — campaign detail (banner, info, follow, events, courses, faculty, posts)

The desktop and mobile designs from the prototype are both shipped per page; a CSS media query at 900px swaps which one is visible. Click any card on the catalog to open the matching detail page.

## Local dev

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

Vercel auto-detects Next.js — no config needed.

**Option 1 — GitHub:**
1. `git init && git add . && git commit -m "init"` and push to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, click Deploy.

**Option 2 — Vercel CLI:**
```sh
npm i -g vercel
vercel
```

## Project layout

```
app/
  layout.jsx              # root layout, fonts, globals.css
  globals.css             # responsive desktop/mobile CSS swap
  page.jsx                # catalog route
  campaigns/[id]/page.jsx # detail route
components/
  lib.jsx                 # tokens (C), icons, Pill, Btn, HeroBanner
  data.js                 # CAMPAIGNS + Lp(a) events/courses/faculty/posts
  shells.jsx              # DfTopBar, DfSideNav, DfLogo
  catalog-desktop.jsx
  catalog-mobile.jsx
  detail-desktop.jsx
  detail-mobile.jsx
```
