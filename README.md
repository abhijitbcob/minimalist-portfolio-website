# Minimalist portfolio website

A responsive portfolio built for the [Frontend Mentor Minimalist Portfolio Website challenge](https://www.frontendmentor.io/challenges/minimalist-portfolio-website-LMy-ZRyiE). It uses the challenge’s fictional content and supplied assets.

## Getting started

Use Node.js 20.9 or later and npm:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To run the optional browser smoke test, stop any server using port 3000 and run `npm run test:smoke`. If Chromium is not installed for Playwright, run `npx playwright install chromium` first.

## Project structure

- `app/` — Next.js App Router pages, shared components, and styles.
- `app/portfolio/projects.js` — content shared by the portfolio and project-detail pages.
- `public/images/` — images used by the site.
- `starter-code/` — original challenge content and assets.
- `tests/smoke/` — a basic browser smoke test.
- `WORKFLOW.md` — development and design-comparison guidance.

The site includes a homepage, portfolio index, four project-detail pages, and a contact page. It uses React, Next.js, CSS Modules, and responsive image assets.

## Current limitations

- The contact form validates input but does not send messages; it needs a delivery service or backend.
- Project website destinations have not been supplied, and the social links point to platform homepages. Replace them with real URLs before using the site as a personal portfolio.
- The responsive layouts have not all been fully compared against their corresponding Figma frames.

## Design files

This is a premium challenge. Keep the design files, private Figma references, and generated visual reports private; do not publish or commit them. The original starter files and preview are retained in the project.
