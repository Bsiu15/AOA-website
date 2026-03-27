# AOA Strength MVP

AOA Strength MVP is a locally hosted React + Vite marketing site built as a polished client demo for a performance-focused strength coaching brand. The site is positioned around `Ability Over Aesthetics` and is designed to feel editorial, calm, premium, and conversion-oriented rather than SaaS-like.

## What This Project Includes

- Multi-page React site with route-based navigation
- Homepage hero carousel with UGC video slots
- About page with founder story and founder image
- Coaching page focused on process, philosophy, and functional strength
- Contact page with local consultation intake and mock booking flow
- Homepage testimonials section
- Local-only `/admin` page for managing testimonials through browser `localStorage`

## Tech Stack

- React 19
- Vite 8
- React Router DOM 7
- Plain CSS
- ESLint 9

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

By default this project has previously been run at:

```text
http://127.0.0.1:4321/
```

Build for production:

```bash
npm run build
```

Run linting:

```bash
npm run lint
```

## Site Structure

Routes currently included:

- `/` Home
- `/about` About
- `/coaching` Coaching
- `/contact` Contact
- `/admin` Local admin page for testimonials

Primary source files:

- `src/App.jsx` application structure, routing, homepage sections, local admin logic
- `src/index.css` full visual system and layout styling
- `public/media/` founder image, UGC hero videos, and supporting graphics

## Testimonial Admin

Testimonials are stored in browser `localStorage`, not in a backend or database.

Use:

```text
/admin
```

From the admin page you can:

- add a testimonial
- delete a testimonial
- reset to the default testimonial set

Important:

- changes are local to the browser and device you used
- clearing browser storage will remove custom testimonial edits
- this is intended for MVP/demo use, not long-term production CMS workflows

## Media Notes

Hero UGC files currently live in `public/media/`.

If you replace carousel media:

1. copy new files into `public/media/`
2. update `heroSlides` in `src/App.jsx`
3. test the homepage fit and crop behavior

The carousel currently groups media into rotating sets so the videos fit within the viewport more cleanly.

## Brand Direction

This MVP was intentionally built to avoid:

- dark tech startup aesthetics
- flashy SaaS-style UI
- overly busy blog-like layouts

The intended brand feel is:

- editorial
- professional
- premium
- functional
- performance-driven for real life

## Current Positioning

AOA is framed as high-level performance training for everyday life. The point of training is not to get better at being in the gym. The point is to build the body for skiing, running, swimming, travel, family life, recreation, longevity, and physical expression.

## Deployment Notes

This project is currently a frontend-heavy MVP with local-only interactive behavior.

Productionizing it would likely involve:

- real form submission handling
- actual scheduling integration
- analytics
- optional CMS or admin backend for testimonials and media
- optimized media delivery

## Repository Handoff

For a technical handoff:

1. clone the repo
2. run `npm install`
3. run `npm run dev`

For a non-technical client handoff, a live demo, video walkthrough, or static deployment is the better format than raw source code.
