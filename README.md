# BaybyName

A searchable atlas of old-world baby names: region, culture, meaning, gender and an editorial zodiac cue. Built with TanStack Start and deployed to Cloudflare Workers free tier.

## What is here

- 70 curated names across 17 regions and 35 cultures (Aegean, Rome and Iberia, British Isles, Northern Europe, Central/Eastern Europe, Anatolia, ancient Egypt, Levant, Mesopotamia, pre-Islamic Persia, South Asia, East Asia, Mesoamerica, the Andes, West Africa, Southern Africa, Oceania).
- Islamic and Arabic-origin names are deliberately outside this collection.
- Search by name, meaning, culture or region; filter by region, culture, zodiac sign and gender. All filters are encoded in the URL, so back/forward and shared links restore state.
- Detail pages with meaning, zodiac reference and nearby names from the same region.
- A reference page listing all twelve tropical zodiac signs with dates and elements.
- One UI effect: a slow, low-contrast warm-light drift, disabled under `prefers-reduced-motion`.

Zodiac pairings are an editorial index of a name's character, not astrological prediction.

## Stack

- TanStack Start + TanStack Router (file-based routes)
- React 19
- Vite 8 with `@cloudflare/vite-plugin`
- Cloudflare Workers via `wrangler.jsonc`
- TypeScript, plain CSS with design tokens

## Local development

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

```bash
npm run typecheck   # tsc --noEmit
npm run build       # vite build + typecheck
npm run preview
```

On this Windows host, a scheme-less proxy variable breaks Cloudflare's EnvHttpProxyAgent. Run Vite/Wrangler with proxy variables removed:

```bash
env -u HTTP_PROXY -u HTTPS_PROXY -u http_proxy -u https_proxy -u ALL_PROXY -u all_proxy npm run dev
```

## Cloudflare deployment

`main` pushes run typecheck and build in GitHub Actions, then deploy the Worker. The deploy step is skipped with a notice when secrets are absent, so pull requests and forks still pass.

Required repository secrets:

| Name | Purpose |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Wrangler API token with Workers Scripts edit permission |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |

No optional runtime secrets are used — the dataset is static and checked in.

Optional build-time variable:

| Name | Purpose |
|---|---|
| `VITE_SITE_URL` | Public origin used for canonical and Open Graph URLs, e.g. `https://your-worker.workers.dev`. When unset, canonical/og:url tags are omitted rather than guessed. |

## SEO

Server rendering means crawlers receive complete HTML. Each route emits its own title, description, Open Graph and Twitter tags, one canonical URL and JSON-LD structured data (`WebSite`, `CollectionPage`, `AboutPage`, `DefinedTerm` + breadcrumbs for name pages). `GET /sitemap.xml` generates all 70 name URLs plus the three static pages from the live request origin; `GET /robots.txt` points to that sitemap. Set `VITE_SITE_URL` in GitHub Actions variables if you want canonical URLs in the deployed build.

To deploy manually:

```bash
npm run deploy
```

## Project layout

```
src/
  data/names.ts          dataset, regions, cultures, zodiac metadata
  routes/__root.tsx      shell, navigation, fonts
  routes/index.tsx       search and filters
  routes/name/$slug.tsx  name detail
  routes/zodiacs.tsx     zodiac reference
  routes/about.tsx       scope and data notes
  router.tsx             router singleton (getRouter)
  styles.css             tokens and components
DESIGN_SYSTEM.md         visual source of truth
wrangler.jsonc           Worker config
.github/workflows/deploy.yml
```

## Growth

`growth/` holds the customer-acquisition workspace: public community leads, outreach drafts that are never sent without approval, a weekly loop and its log. Nothing there is a claim about users or customers.

## Adding or correcting names

Edit `src/data/names.ts`. Each entry needs a unique `slug`, a `region`, a `culture`, a concise `meaning`, a `gender` and one of the twelve zodiac signs. Run `npm run build` before opening a PR.

## Design system

Your project now includes a `DESIGN_SYSTEM.md` file. Use this file as the design guide for future pages, sections, and components so the full website remains visually consistent.
