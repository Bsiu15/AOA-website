# Codex Project Context

## Project

AOA Strength MVP marketing site

Local path:

`/Users/bensiu/aoa-strength-mvp`

## Purpose

This project is a polished MVP website for AOA Strength. It is meant to demonstrate what a premium, conversion-oriented coaching brand site could look like before a full production build.

The site should feel:

- editorial
- image-led
- calm
- premium
- functional

It should not feel:

- like a dark 2026 SaaS landing page
- like a startup dashboard
- like a busy blog

## Current Product Decisions

- Frontend stack is React + Vite
- Styling is plain CSS in `src/index.css`
- Routing and page structure are in `src/App.jsx`
- Testimonials are managed locally with browser `localStorage`
- `/admin` is a local testimonial editor, not a secure production admin panel
- Media files live in `public/media`

## Main Routes

- `/`
- `/about`
- `/coaching`
- `/contact`
- `/admin`

## Brand Positioning

AOA stands for `Ability Over Aesthetics`.

The message to preserve:

- high-level performance training for everyday life
- the weight room is preparation, not the end goal
- training should support skiing, running, swimming, playing with grandkids, recreation, travel, and long-term physical expression

## Important UX Notes

- Homepage hero uses rotating UGC sets
- Hero media fit is sensitive and often needs iteration when assets change
- If hero media is replaced, prioritize full-view usability and clean composition over forcing all sets into the same geometry
- The user cares a lot about the logo crop and header presentation
- The user prefers real UGC over AI-generated visuals

## Files To Check First

- `src/App.jsx`
- `src/index.css`
- `public/media/`
- `README.md`

## Working Rules For Future Sessions

- Preserve the current editorial direction unless the user explicitly changes it
- Avoid introducing dark SaaS-style treatments
- When changing hero media behavior, verify viewport fit and mobile behavior
- Keep the site client-demo friendly and visually polished
- Prefer small, targeted edits over broad redesigns unless requested

## Verification Workflow

After edits, usually run:

```bash
npm run lint
npm run build
curl -I -L http://127.0.0.1:4321/
```

## Open Practical Constraints

- No real backend yet
- No real scheduling integration yet
- No authenticated production admin
- Testimonial editing is local to the browser
- Hero media replacement depends on actual usable local files, not Instagram page saves
