# Ayush Bansal — Portfolio

A minimalist, motion-driven personal portfolio. Vite + React, animated with GSAP
(`@gsap/react`'s `useGSAP` hook, `ScrollTrigger` for scroll reveals, timelines for
sequencing).

## Stack

- **Vite + React** (JavaScript, not TypeScript)
- **GSAP** + `@gsap/react` — `useGSAP`, `ScrollTrigger`, timelines
- Plain CSS with a small token system (no CSS framework) — see `src/styles/index.css`
- Fonts: Space Grotesk (display), Inter (body), IBM Plex Mono (labels/data)

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Structure

```
src/
  data/resume.js         # all copy lives here — name, summary, experience, skills, projects
  lib/gsap.js             # registers ScrollTrigger once
  styles/index.css         # design tokens (colors, type, spacing) + base/reset
  components/
    Nav.jsx / .css         # fixed nav, scroll-progress bar, mobile menu
    Hero.jsx / .css         # intro, animated title reveal, live stats
    About.jsx / .css        # summary + education, scroll reveal
    Experience.jsx / .css   # pinned HORIZONTAL scroll timeline (desktop),
                             # native horizontal scroll-snap (mobile)
    Projects.jsx / .css     # placeholder project cards — swap in real projects
    Skills.jsx / .css       # grouped skill tags
    Contact.jsx / .css      # contact links
    Footer.jsx / .css
```

## Editing content

Everything text-based — name, title, summary, work experience, education, skills,
and the placeholder projects — lives in **`src/data/resume.js`**. Edit that file only
and every section updates automatically.

### Swapping in real projects

Edit the `projects` array in `src/data/resume.js`:

```js
{
  id: "unique-id",
  title: "Project Name",
  description: "One to three sentences on problem, approach, outcome.",
  tags: ["Tech", "Stack", "Here"],
}
```

## How the horizontal-scroll Experience section works

On desktop (>= 861px), `Experience.jsx` pins the section with `ScrollTrigger` and
tweens the card track's `x` position as the user scrolls vertically, so vertical
scroll drives horizontal motion (`gsap.matchMedia` handles the breakpoint). A
progress bar and index counter update in the same `onUpdate` callback. On mobile
(<= 860px) it falls back to native horizontal scroll-snap — pinning the whole
viewport for a hijacked scroll feels heavy-handed on touch devices, so cards just
swipe naturally instead.

`prefers-reduced-motion: reduce` is respected globally (see `src/styles/index.css`).

## Design direction

Light, minimalist, grid-based. Off-white background, near-black ink, one signal-blue
accent used sparingly. Space Grotesk for headings, Inter for body copy, IBM Plex Mono
for eyebrows/labels/metrics — a nod to the performance-metrics-driven nature of the
work (throughput %, latency ms) without leaning on a dark terminal aesthetic.
