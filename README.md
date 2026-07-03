# Catering Domain Network

Ten search-focused catering websites for **MC Catering / Monaghan's Cuisine**, built from one codebase, one menu-builder engine, and one shared lead pipeline. Every quote request from every domain routes to the same inbox.

| Site | Domain | Concept | Builder |
| --- | --- | --- | --- |
| `mc-catering` | mccateringca.com | Brand hub | General quote |
| `catering-chico` | cateringchico.com | Chico catch-all | General quote |
| `chico-wedding` | chicoweddingcatering.com | Chico weddings | Wedding |
| `chico-taco` | chicotacocatering.com | Chico taco bars | Taco bar |
| `redding-wedding` | reddingweddingcatering.com | Redding weddings | Wedding |
| `redding-taco` | reddingtacocatering.com | Redding taco bars | Taco bar |
| `shasta-bbq` | shastacountybarbecuecatering.com | Shasta County BBQ | BBQ |
| `redding-brazilian` | reddingbrazilianbarbecue.com | Brazilian churrasco | Brazilian |
| `shasta-event` | shastaeventcatering.com | Corporate/community events | General quote |
| `shasta-mobile-bar` | shastamobilebar.com | Mobile bar service | Mobile bar |

Each site has its own theme, hero treatment, copy, photo set, menu-builder defaults, SEO metadata, JSON-LD schema, FAQs, and CTA language — they share components, not content.

## Run locally

```bash
npm install
npm run dev
```

The dev server opens the brand hub. Preview any site with the `site` query param:

```
http://localhost:5173/?site=shasta-bbq
http://localhost:5173/menu-builder?site=chico-taco
```

Routes on every site: `/` · `/menu-builder` · `/privacy` · `/thank-you` (real routes, prerendered to static HTML at build time — no hash navigation).

## Build

```bash
npm run build                     # all 10 sites → dist/<siteId>/
npm run build:site -- shasta-bbq  # one site → dist/ (deploy root)
SITE_ID=chico-taco npm run build:site   # same, via env var
```

Every output folder is a complete static site: prerendered HTML per route with unique titles/descriptions/canonicals/schema, only the images that site uses, plus `sitemap.xml`, `robots.txt`, `CNAME`, `404.html`, and `_redirects`.

## Verify

```bash
npm test               # lead payload contract + site/builder config validation
npm run check:secrets  # scan source for keys, tokens, webhook URLs
npm run build          # build all 10 sites
npm run smoke          # check every route of every built site
npm run verify         # all of the above, in order
```

## Environment variables

Copy `.env.example` to `.env` for local work. Set the same variables in your deploy host's build environment (Vite bakes them in at **build time**).

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_LEAD_ENDPOINT` | No | Backend URL for lead submissions (your existing `/api/contact` service or Apps Script web app). When set, forms POST the normalized JSON lead payload here. **Never commit the real URL.** |
| `VITE_LEAD_TO_EMAIL` | No | Destination inbox for the no-backend fallback. Defaults to `monaghanscuisine@gmail.com`. |
| `SITE_ID` | For single-site builds | Which site `npm run build:site` produces. |

## How quote routing works

Every quote form and menu-builder submission on every domain normalizes into one shared lead payload (see [docs/LEAD_PIPELINE.md](docs/LEAD_PIPELINE.md)) with full source attribution: `siteId`, `domain`, `sourcePath`, `sourceCampaign` (from `utm_campaign`), `concept`, menu selections, guest count, event area, and contact info — plus legacy field aliases so the existing Google Workspace automation keeps working.

- **With `VITE_LEAD_ENDPOINT` set:** the payload POSTs to your backend, which owns the command-center sheet, internal alert, and *drafted* (never auto-sent) customer reply.
- **Without it:** the visitor's mail app opens with the full request pre-addressed to the shared inbox, so a static-only deploy still routes every lead to one place.

Customer-facing email is never sent automatically by anything in this repo.

## Docs

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — deploying from GitHub and mapping the 10 domains
- [docs/DOMAIN_MAP.md](docs/DOMAIN_MAP.md) — the full domain/concept/theme matrix
- [docs/LEAD_PIPELINE.md](docs/LEAD_PIPELINE.md) — lead payload contract and flow
- [docs/CATERING_DOMAIN_INFRASTRUCTURE_PLAN.md](docs/CATERING_DOMAIN_INFRASTRUCTURE_PLAN.md) — the original planning document
