# SpaceX Explorer

A cinematic, production-grade SpaceX info web application built for the Stratforge Code Challenge.

## Tech Stack

| Tool | Reason |
|---|---|
| React 19 + Vite | Fast DX, instant HMR, optimized production builds |
| TypeScript (strict) | Full type safety across API responses, components, and hooks |
| Tailwind CSS v4 | Utility-first with custom design tokens via `@theme` |
| Framer Motion | Purposeful animations — route transitions, reveals, tab indicators |
| React Router v7 | Client-side routing with lazy-loaded pages |

No UI component libraries. Every component is custom-built.

## Architecture

```
src/
├── components/
│   ├── home/          # Home page section components
│   ├── layout/        # Navbar, Footer, PageLayout
│   └── ui/            # Reusable primitives (Badge, StatCard, SearchBar, etc.)
├── hooks/             # useFetch, useCountUp, useInView
├── pages/             # Route-level page components (lazy loaded)
├── routes/            # Centralized routing with Suspense
├── services/          # Typed API layer with in-memory caching
├── types/             # Full TypeScript interfaces for all API models
└── utils/             # Formatting helpers (dates, currency, countdown)
```

## UI/UX Design Decisions

**Dark cinematic aesthetic** — Pure black background (#000) with subtle radial gradients and a star field to evoke the feeling of space. Inspired by SpaceX.com, Apple product pages, and Awwwards-level work.

**Typography hierarchy** — Inter at multiple weights. Eyebrow labels use extreme letter-spacing (0.4em) in uppercase. Headlines are bold and tight. Body copy is muted (white/40–50) to create depth without noise.

**Glassmorphism — used sparingly** — Only on cards and overlays where it adds depth. Not applied globally to avoid the "generic SaaS" look.

**Motion with purpose** — Section reveals use IntersectionObserver (not scroll listeners) for performance. Framer Motion handles tab indicator transitions and page fades. Hover states use subtle Y-axis lifts.

**Animated stat counters** — Numbers count up from 0 when they enter the viewport using a custom `useCountUp` hook with cubic ease-out.

**Countdown timer** — Live second-by-second countdown to the next SpaceX launch, fetched from the API.

**Lazy loading** — All pages are code-split via `React.lazy`. The initial bundle is ~234KB (gzipped: 75KB).

**API caching** — A simple in-memory cache with 5-minute TTL prevents redundant network requests when navigating between pages.

## Pages

- **Home** — Hero with animated word cycling, live countdown, latest launch highlight, company stats, featured rocket, timeline preview, explore categories
- **Rockets** — Searchable, filterable, sortable grid with success rate bars
- **Rocket Detail** — Tabbed layout: Overview, Specifications, Engines, Gallery
- **Launches** — Paginated grid (18 per page) with search, status filter, sort
- **Launch Detail** — Tabbed: Overview (with failure reports), Mission Data, Media (YouTube embed + Flickr gallery)
- **History** — Animated vertical timeline with search

## Performance

- Route-level code splitting (lazy + Suspense)
- API response caching (5 min TTL)
- IntersectionObserver for scroll animations (no scroll event listeners)
- Images use `object-cover` with graceful fallbacks for missing assets
- CSS animations use `transform` and `opacity` only (GPU-composited)

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Future Improvements

- Add Starlink satellite tracker with a live map
- Crew member detail pages with mission history
- Launchpad detail pages with map integration
- Persistent filter state via URL search params
- Service Worker for offline support
- Dark/light theme toggle
- Compare rockets side-by-side
