# Devashish Dalai — Portfolio

Personal portfolio site, built with Next.js (App Router) and TypeScript. Converted from a static HTML/CSS design into a component-based Next.js app.

## Tech stack

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Plain CSS — no framework, all styles live in `app/globals.css`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Project structure

```
app/
  layout.tsx      # Root layout: fonts, page metadata
  page.tsx        # Composes the page from the components below
  globals.css      # All styling for the site
components/
  Nav.tsx
  Hero.tsx
  Projects.tsx
  Skills.tsx
  About.tsx
  Contact.tsx
  Footer.tsx
lib/
  data.ts          # Projects, skills, stats, and contact details as data
```

## Customizing

- **Projects, skills, stats, contact links** — edit `lib/data.ts`. Everything on the page is generated from these arrays, so adding a project is just adding an object to the `projects` array.
- **Bio paragraphs** — edit `components/About.tsx`.
- **Colors, spacing, fonts** — edit the CSS variables at the top of `app/globals.css`.

## Deploy

Push this repo to GitHub, then import it at [vercel.com/new](https://vercel.com/new). No environment variables are required — it deploys as-is.

## Build for production

```bash
npm run build
npm run start
```
