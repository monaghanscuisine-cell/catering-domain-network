# Catering Domain And Website Infrastructure Plan

## Goal

Build a clear GitHub-ready plan for turning MC Catering / Monaghan's Cuisine into a small network of search-focused catering websites and domains, all feeding one shared lead, menu-builder, and Google Workspace follow-up system.

The simplest version is not a dozen disconnected websites. It is one shared catering infrastructure with multiple front doors:

- brand site for MC Catering
- exact-match local catering domains
- wedding-focused domains/pages
- taco catering domains/pages
- barbecue and Brazilian barbecue domains/pages
- one shared menu-builder and lead pipeline behind all of them

## Current Starting Point

The workspace already has several useful pieces:

- `North State Catering/` is a standalone React/Vite lead-generation site.
- `North State Catering/src/data.js` already defines service areas, taco/wedding packages, menu-builder sections, and local landing-page targets.
- `North State Catering/src/App.jsx` already includes the first interactive menu builder: event package, guest count, service area, proteins, salsa bar, sides, mobile bar add-ons, dietary notes, event notes, print preview, and estimate.
- `North State Catering/asset-research/brazilian-barbecue-asset-notes.md` documents Brazilian and barbecue photo assets plus menu language from Drive/Gmail.
- `outputs/catering-lead-ad/` contains an MC Catering lead-ad kit with Meta lead form spec, copy, creative, and campaign setup.
- The current MC Catering lead automation pattern is: website submission -> `/api/contact` -> Apps Script webhook -> Google Sheets command center -> Gmail customer draft -> internal alert -> Google Calendar planning hold.

Do not put webhook secrets, Apps Script deployment URLs, OAuth tokens, or private Google IDs into GitHub. Store those in environment variables or secure deployment settings only.

## Core Strategy

Use a hub-and-spoke model:

1. **One operational backend:** all leads become MC Catering leads and flow into the same Google Workspace command center.
2. **Many SEO front doors:** each domain/page speaks to a specific search intent, city, cuisine, or event type.
3. **Shared menu-builder logic:** each site can feel different, but the builder should use the same underlying schema and lead payload.
4. **Config-driven sites:** each website/domain should be defined mostly by content, menu modules, photos, SEO metadata, and routing config instead of duplicated code.
5. **Unique enough pages for SEO:** avoid copying one page with swapped city names. Each vertical should have distinct food, photos, offer, menu builder defaults, and local language.

## Domain Map

These are working targets, not confirmation that every domain is already owned.

| Domain / Page Idea | Primary Intent | Site Type | Menu Builder Variant | Notes |
| --- | --- | --- | --- | --- |
| `mccateringca.com` | Main brand and direct referrals | Primary brand site | Full MC Catering builder | Keep as canonical business site and authority source. |
| `NorthStateCatering.com` | Broad regional catering | Hub or redirect domain | General event builder | Good umbrella if the brand needs a broader North State identity. |
| `NorthStateEventCatering.com` | Regional event catering | Hub or redirect domain | General event builder | Strong for private events and corporate/community events. |
| `ShastaEventCatering.com` | Shasta County event catering | Local landing domain | General + BBQ modules | Useful for Shasta County searches. |
| `CateringChico.com` | Broad Chico catering | Local landing domain | General event builder | Good catch-all for Chico searches. |
| `ChicoWeddingCatering.com` | Chico wedding catering | Wedding page/domain | Wedding builder | Already appears in the current North State plan. |
| `ChicoTacoCatering.com` | Chico taco catering | Taco page/domain | Taco bar builder | Already appears in the current North State plan. |
| `ReddingWeddingCatering.com` | Redding wedding catering | Wedding page/domain | Wedding builder | Already appears in the current North State plan. |
| `ReddingTacoCatering.com` | Redding taco catering | Taco page/domain | Taco bar builder | Already appears in the current North State plan. |
| `ShastaMobileBar.com` | Mobile bar service | Add-on page/domain | Bar add-on builder | Already appears in the current North State plan. |
| `ShastaCountyBarbecueCatering.com` | BBQ catering Shasta County | BBQ page/domain | BBQ builder | Should use barbecue photo batch and grill/staffed buffet language. |
| `ReddingBrazilianBarbecue.com` | Brazilian-style barbecue Redding | Brazilian BBQ page/domain | Brazilian churrasco-style builder | Should use picanha, pineapple, feijoada, pao de queijo, chimichurri/vinaigrette language. |

## Recommended Website Architecture

Start with one GitHub repo and one shared codebase. Split into separate repos only after the first domains are live and the code proves it needs separation.

```text
catering-websites/
  apps/
    mc-catering/
    north-state-catering/
  packages/
    catering-data/
      sites/
      menus/
      service-areas/
      seo/
    menu-builder/
    lead-capture/
    ui/
  docs/
    domain-infrastructure-plan.md
    deployment-runbook.md
    lead-pipeline-contract.md
```

Current practical path from this workspace:

1. Use `North State Catering/` as the first prototype.
2. Convert hash navigation into real URL routes before production SEO work.
3. Extract menu packages, menu sections, local pages, photos, and SEO into config files.
4. Add site configs for each domain/vertical.
5. Add a shared lead submission endpoint that emits the normalized payload expected by the existing Google automation.

## Routing And Domain Setup

Use true routes for SEO, not only hash routes.

```text
/                         main local catering page
/menu-builder             shared builder entry
/redding-taco-catering
/redding-wedding-catering
/chico-taco-catering
/chico-wedding-catering
/catering-chico
/shasta-county-barbecue-catering
/brazilian-barbecue-redding
/shasta-mobile-bar
/privacy
/thank-you
```

Deployment options:

- **Fastest:** deploy the current Vite app and map multiple domains to specific routes with redirects.
- **Better for SEO:** use a framework/router that can render real pages per route and generate metadata per page.
- **Best long-term:** one config-driven app where each domain can resolve to its own homepage, local pages, menu defaults, and canonical URLs.

Every exact-match domain should either:

- host a unique vertical homepage, or
- redirect to a strong matching page on the primary site.

Do not create many thin duplicate websites with only swapped city names.

## Shared Lead Pipeline

All domains should feed the same lead automation.

```text
Domain / landing page
  -> menu builder or quote form
  -> shared lead payload
  -> website API endpoint
  -> Google Apps Script webhook
  -> MC Catering Command Center
  -> Gmail customer draft
  -> internal alert to Daniel
  -> Calendar planning hold
```

Safety rule: customer emails should be drafted for Daniel review, not automatically sent.

The lead payload should include both marketing attribution and event detail:

```ts
type CateringLead = {
  siteId: string;
  domain: string;
  sourcePath: string;
  sourceCampaign?: string;
  concept: "brand" | "wedding" | "taco" | "barbecue" | "brazilian-barbecue" | "mobile-bar";
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  eventType: string;
  eventDate?: string;
  guestCount?: number;
  eventArea?: string;
  venue?: string;
  budget?: string;
  menuPackage?: string;
  menuInterest?: string;
  menuSelections: Record<string, string[]>;
  dietaryNotes?: string[];
  barInterest?: string;
  notes?: string;
};
```

For compatibility with the existing automation, the backend should also preserve common aliases such as:

- `name`, `contactName`, `clientName`
- `email`, `contactEmail`
- `phone`, `contactPhone`
- `eventType`, `event_type`
- `eventDate`, `event_date`
- `guestCount`, `guest_count`
- `menuInterest`, `menuPackage`, `tierName`
- `notes`, `message`, `menuNotes`
- `source`

## Menu Builder Differences

The menu builder should feel custom per vertical while sharing the same engine.

### Main MC Catering Builder

Purpose: broad qualified quote starts.

Recommended modules:

- event type
- date
- guest count
- service area
- venue
- catering style
- menu direction
- bar interest
- budget range
- contact info
- notes

Tone: polished, established, flexible, service-forward.

### Wedding Catering Builder

Purpose: couples comparing reception catering.

Recommended modules:

- wedding reception, rehearsal dinner, welcome party, late-night bite
- cocktail hour timing
- dinner service timing
- guest count
- service area / venue
- buffet, stations, family-style, plated where appropriate
- passed appetizers
- dessert or late-night add-ons
- bar add-ons
- dietary needs

Tone: calm, organized, timeline-aware, "we can make this feel handled."

### Taco Catering Builder

Purpose: searchers who want taco bars and approachable event food.

Current prototype modules already include:

- Wedding Taco Bar
- Premier Wedding Feast
- Late-Night Taco Service
- Event Taco Buffet
- taco proteins
- salsas and finishes
- sides
- mobile bar add-ons
- dietary notes

Keep this as the fastest first build because it already exists in `North State Catering/`.

### Shasta County BBQ Builder

Purpose: barbecue catering Shasta County / outdoor event searches.

Recommended modules:

- smoked tri-tip
- BBQ pork ribs
- herb-roasted chicken
- garlic herb chicken thighs
- grilled sausages / slider boards
- BBQ sauces and chimichurri
- warm German potato salad
- grilled corn salad
- strawberry salad
- watermelon/feta salad
- rolls
- on-site grill or staffed buffet

Use the barbecue photo set in `North State Catering/public/images/barbecue/`.

Tone: hearty, outdoor, staffed, generous, local-event friendly.

### Brazilian-Style Barbecue Redding Builder

Purpose: Brazilian-style barbecue Redding / premium fire-grilled event searches.

Recommended modules:

- picanha / top sirloin
- grilled pineapple
- Brazilian vinaigrette
- chimichurri
- garlic white rice
- black bean feijoada
- pao de queijo
- roasted vegetables
- bright seasonal salads
- staffed buffet / chef-attended carving station

Use the Brazilian photo set in `North State Catering/public/images/brazilian/`.

Tone: premium, fire-grilled, lively, chef-attended, different from standard BBQ.

## Site Differences By Vertical

| Vertical | Hero Signal | Search Language | Best CTA | Asset Source | Menu Builder Default |
| --- | --- | --- | --- | --- | --- |
| MC Catering brand | polished catering spread / real event food | catering, wedding catering, private events | Check Date / Start Quote | current MC Catering photo pack | general quote builder |
| North State / regional | weddings, tacos, bar add-ons | Redding, Chico, Shasta County, North State | Build Your Menu | `North State Catering/public/images/social` | taco/wedding builder |
| Chico wedding | couple/vendor planning language | Chico wedding catering, Chico reception food | Build Wedding Menu | wedding-friendly event photos | wedding builder |
| Chico taco | fun event food, taco bar | Chico taco catering, taco bar Chico | Build Taco Bar | taco/social photos | taco builder |
| Redding wedding | reception timeline and venue fit | Redding wedding catering | Check Wedding Date | MC/North State wedding photos | wedding builder |
| Shasta BBQ | outdoor grill, sliders, buffet | BBQ catering Shasta County | Build BBQ Menu | barbecue photos | BBQ builder |
| Brazilian BBQ Redding | picanha, pineapple, carving station | Brazilian barbecue Redding, Brazilian-style catering | Build Brazilian BBQ Menu | Brazilian photos | Brazilian builder |
| Mobile bar | drinks, toast, margaritas | Shasta mobile bar, Redding mobile bar | Add Bar Options | bar/drink assets needed | bar add-on builder |

## GitHub And Claude Build Workflow

Recommended first repo name: `catering-websites`.

Upload/include:

- `CATERING_DOMAIN_INFRASTRUCTURE_PLAN.md`
- `North State Catering/package.json`
- `North State Catering/package-lock.json`
- `North State Catering/index.html`
- `North State Catering/src/`
- `North State Catering/public/images/`
- `North State Catering/asset-research/brazilian-barbecue-asset-notes.md`
- `North State Catering/asset-research/asset-source-map.csv`
- selected planning docs from `outputs/catering-lead-ad/`, especially `README.md`, `lead-form-spec.md`, `campaign-build-sheet.md`, and `copy-bank.md`

Exclude:

- `node_modules/`
- `dist/`
- `.qa/`
- `.env` and `.env.*`
- temp files
- raw Google webhook URLs, deployment IDs, OAuth tokens, and secrets
- unrelated workspace projects unless they are intentionally part of the repo

Recommended first GitHub issue set for Claude:

1. **Create the production repo shape.**
   - Decide whether to keep the current Vite app or move to a route-first framework.
   - Add a root README, docs folder, and deployment notes.

2. **Convert routing.**
   - Replace hash-only navigation with real routes.
   - Add route-level metadata for each landing page.
   - Add canonical URL handling per domain/page.

3. **Extract site data.**
   - Move packages, service areas, landing pages, assets, and menu sections into reusable config.
   - Create configs for taco, wedding, BBQ, Brazilian BBQ, and mobile bar.

4. **Extract the shared menu builder.**
   - Keep one builder engine.
   - Let each vertical define modules, defaults, limits, copy, and estimate rules.
   - Ensure the builder can submit a normalized lead payload.

5. **Wire lead capture.**
   - Add environment variables for the website contact endpoint and webhook settings.
   - Preserve the current approval-first rule: customer drafts only, internal alerts allowed.
   - Add a thank-you page that sets expectations without promising availability.

6. **Build local landing pages.**
   - Start with Redding Taco, Chico Wedding, Chico Taco, Shasta BBQ, Brazilian BBQ Redding, and Shasta Mobile Bar.
   - Make each page visually and textually distinct.
   - Use the correct food photo set per page.

7. **Add verification.**
   - `npm run build`
   - route smoke tests
   - menu-builder state tests
   - lead payload contract test
   - privacy/thank-you route checks
   - no secrets in source

8. **Deploy and map domains.**
   - Configure production environment variables.
   - Connect the main domain.
   - Add exact-match domains one at a time.
   - Confirm each domain routes to the intended page and lead source attribution is captured.

## First Useful Build Slice

The first slice should be small and launchable:

1. Keep `North State Catering/` as the starting app.
2. Add real routes for:
   - `/`
   - `/menu-builder`
   - `/redding-taco-catering`
   - `/chico-wedding-catering`
   - `/shasta-county-barbecue-catering`
   - `/brazilian-barbecue-redding`
3. Extract the current taco builder into reusable builder config.
4. Add BBQ and Brazilian builder configs using the asset-research notes.
5. Add a lead payload preview or API contract before turning on live submission.
6. Deploy to a preview URL.
7. Connect one primary domain.
8. Add the remaining domains after the lead flow is verified.

## Open Decisions

- Which domain should be the primary canonical brand/hub domain?
- Should the public brand stay MC Catering, Monaghan's Cuisine, North State Catering, or use separate brand names per vertical?
- Which exact domains are already owned?
- Should the deployment stay on Replit, or move to a route-first host such as Vercel/Netlify?
- Which phone number and email should be public on each site?
- Should estimates be shown as ranges, starting points, or hidden until Daniel reviews?
- What minimum guest counts should be enforced per vertical?

## Guardrails

- Do not hardcode secrets.
- Do not auto-send customer emails.
- Do not duplicate thin local pages.
- Do not promise availability or exact pricing before review.
- Keep each vertical visually distinct enough that a visitor understands why that domain exists.
- Track lead source domain and route on every submission so ads and SEO can be judged later.
