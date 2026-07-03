# Deployment Runbook

One repo on GitHub, ten deployments — one per domain. Any static host works; the build output is plain HTML/CSS/JS.

## Recommended model: one host project per domain

Create ten projects on your host (Netlify, Vercel, or Cloudflare Pages), all connected to this same GitHub repo, each with a different `SITE_ID`.

Per project:

| Setting | Value |
| --- | --- |
| Build command | `npm run build:site` |
| Output directory | `dist` |
| Environment variables | `SITE_ID=<site id>`, plus `VITE_LEAD_ENDPOINT` / `VITE_LEAD_TO_EMAIL` when ready |

Then attach the matching custom domain to each project and point DNS at the host (CNAME or A records per the host's instructions). Also add the `www.` variant and let the host redirect it to the apex.

Site ids: `mc-catering`, `catering-chico`, `chico-wedding`, `chico-taco`, `redding-wedding`, `redding-taco`, `shasta-bbq`, `redding-brazilian`, `shasta-event`, `shasta-mobile-bar`.

Pushing to the default branch redeploys all ten projects automatically.

## GitHub Pages alternative

`npm run build:site` already writes a `CNAME` file and a `404.html` SPA fallback, so each site folder can be published to a `gh-pages`-style branch of its own repo, with the custom domain configured in repo settings. This works but means ten repos or ten branches — the one-repo/ten-host-projects model above is less maintenance.

## GitHub Pages Actions preview

This repo also includes `.github/workflows/github-pages.yml` for the GitHub Pages setting **Source: GitHub Actions**.

On every push to `main`, the workflow:

1. installs dependencies
2. runs tests
3. runs the secret scan
4. builds a GitHub Pages preview with `npm run build:pages`
5. deploys `dist/` to Pages

The GitHub Pages preview publishes a root index page that links to all ten builds under subpaths:

```text
https://<account>.github.io/catering-domain-network/
https://<account>.github.io/catering-domain-network/mc-catering/
https://<account>.github.io/catering-domain-network/shasta-bbq/
```

Use this as a preview/demo surface. For production SEO and exact-match domains, still create one host project per domain with `npm run build:site` and `SITE_ID=<site id>`.

## Single-deploy fallback (quick start)

The app also resolves the site at runtime from the hostname (`www.` is stripped). If you point several domains at **one** deployment of the full `npm run build` output, visitors will see the right site — but the static HTML metadata will be whichever folder you served, so treat this only as a stopgap, not the SEO configuration.

## Launch order (suggested)

1. Deploy `mc-catering` first and set `VITE_LEAD_ENDPOINT` once the backend contract is verified (or launch with the email fallback).
2. Submit a test quote on the live site and confirm it lands in the inbox/pipeline with correct `siteId`/`domain` attribution.
3. Add the remaining domains one at a time, testing one lead from each.
4. After each domain is live, submit its sitemap (`https://<domain>/sitemap.xml`) in Google Search Console.

## Environment variables

Set these in each host project's build environment — Vite bakes them in at build time, so a change requires a redeploy:

- `SITE_ID` — which site this project builds (required for `build:site`).
- `VITE_LEAD_ENDPOINT` — optional backend endpoint for lead POSTs. Keep it out of git; set it only in host settings.
- `VITE_LEAD_TO_EMAIL` — optional override of the fallback inbox (default `monaghanscuisine@gmail.com`).

## Image note

`public/images/barbecue/` photos are large (~15 MB total) and make the `shasta-bbq` build the heaviest (~18 MB). Everything works, but recompressing those JPEGs to ~300–500 KB each before heavy ad traffic would improve page speed.
