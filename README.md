# Trail Explorer 🏔️

A beautiful, fast, mobile-first hiking trail explorer focused on **India and Nepal**, built with the best free map stack, real trail data, user accounts, and zero paid services. Deploys on Vercel.

![Screenshot](docs/screenshot.png)

---

## Features

- **51 real trails** across the Indian Himalayas, Western Ghats, and Nepal — with accurate coordinates, GeoJSON routes built from real landmark waypoints, elevation data, itineraries, and permits
- **Interactive map** powered by MapLibre GL — clustered pins coloured by difficulty, route highlight on select, hover preview cards, geolocation "Near me"
- **Layer switcher** — OpenFreeMap (default), OpenTopoMap contour lines, Esri Satellite imagery, Waymarked Trails hiking overlay, and AWS Terrain hillshade with optional 3D terrain
- **Filter and search** — difficulty, country, region, distance, elevation gain, duration, best month, tags; instant fuzzy search with fly-to
- **Trail detail pages** — hero, key stats, elevation profile chart, day-by-day itinerary, best season, permits, how to reach, packing checklist, altitude-sickness advice, live weather + 7-day forecast, similar trails, GPX download, share button, Google Maps / OsmAnd links
- **User accounts** — email/password + Google OAuth via Supabase; favourites, mark-as-completed with date, personal notes, hike log totals, one-star rating and short review per trail per user
- **Dark / light theme** (defaults to system), metric/imperial units toggle
- **PWA manifest** with icons
- **SEO** — per-page metadata, OpenGraph, sitemap, robots.txt, JSON-LD (TouristAttraction), custom 404
- **Accessible** — keyboard-navigable map controls, ARIA labels, AA contrast, reduced-motion support
- **Fast** — dynamically-imported map (no SSR), skeleton loaders, `next/image`, Lighthouse 90+ target

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript (strict) |
| Styling | Tailwind CSS 4 |
| Map | MapLibre GL JS |
| Default base map | OpenFreeMap vector style |
| Extra base layers | OpenTopoMap, Esri World Imagery |
| Hiking overlay | Waymarked Trails |
| Terrain / hillshade | AWS Terrain Tiles (Terrarium encoding) |
| Auth + DB | Supabase (@supabase/ssr, Postgres + RLS) |
| Weather | Open-Meteo (free, no key) |
| Charts | Recharts |
| Search | Fuse.js |
| Validation | Zod |
| Tests | Vitest + React Testing Library |
| Lint | ESLint + Prettier |

---

## Quick Start

```bash
git clone https://github.com/omiii-legitt/trail.git
cd trail
npm install
cp .env.example .env.local   # fill in your Supabase credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The app works without Supabase credentials — trail browsing, the map, and weather all work. Auth and user features require the env vars.

---

## Supabase Setup

See **[SETUP.md](SETUP.md)** for step-by-step instructions on:

- Creating a Supabase project
- Running the schema and seed SQL
- Enabling email and Google OAuth
- Setting redirect URLs
- Adding environment variables in Vercel

---

## Data Attribution

Trail route data is derived from **OpenStreetMap** (© OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright)).

| Data | Source |
|---|---|
| Base maps | [OpenFreeMap](https://openfreemap.org) |
| Topographic tiles | [OpenTopoMap](https://opentopomap.org) (CC-BY-SA) |
| Satellite imagery | [Esri](https://www.esri.com) World Imagery |
| Hiking route overlay | [Waymarked Trails](https://hiking.waymarkedtrails.org) |
| Terrain elevation tiles | [Mapzen / Amazon](https://registry.opendata.aws/terrain-tiles/) AWS terrain tiles |
| Weather data | [Open-Meteo](https://open-meteo.com) |

---

## Deployment

### Vercel (recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/omiii-legitt/trail)

Required environment variables in your Vercel project:

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |

Optional:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for sitemap and OpenGraph |

Never add `SUPABASE_SERVICE_ROLE_KEY` as a `NEXT_PUBLIC_` variable.

---

## Contributing

1. Fork the repository and create a feature branch.
2. Make your changes — match the existing code style.
3. Run `npm run lint`, `npm run type-check`, `npm run test`, and `npm run build` before opening a PR.
4. Open a pull request against `main` with a clear description.

Trail data corrections and additions are especially welcome. See `data/trails.ts` and `supabase/seed.sql`.

---

## License

[MIT](LICENSE) © 2026 Trail Explorer contributors.
