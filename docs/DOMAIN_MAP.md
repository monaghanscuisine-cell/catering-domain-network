# Domain Map

The ten-site network: each domain owns one search intent, one visual direction, and one menu-builder configuration. All of them feed the same lead pipeline.

| Site id | Domain | Target search phrase | Concept | Theme | Hero treatment | Builder | Default CTA |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `mc-catering` | mccateringca.com | catering Redding CA / MC Catering | brand | Cream & evergreen serif | Split w/ plan card | general | Check Your Date |
| `catering-chico` | cateringchico.com | catering Chico | brand | Sand & terracotta rounded | Full-bleed banner | general | Get a Chico Quote |
| `chico-wedding` | chicoweddingcatering.com | wedding catering Chico | wedding | Ivory & rose editorial | Centered editorial | wedding | Build Your Wedding Menu |
| `chico-taco` | chicotacocatering.com | taco catering Chico / taco bar | taco | Cream, chili & marigold | Color-block panel | taco-bar | Build Your Taco Bar |
| `redding-wedding` | reddingweddingcatering.com | wedding catering Redding | wedding | Sage & antique gold | Reverse split w/ timeline card | wedding | Check Your Wedding Date |
| `redding-taco` | reddingtacocatering.com | taco catering Redding | taco | Midnight & marigold (dark) | Photo collage | taco-bar | Get a Taco Bar Quote |
| `shasta-bbq` | shastacountybarbecuecatering.com | BBQ catering Shasta County / tri-tip | barbecue | Smoke & ember slab | Full-image overlay | bbq | Build Your BBQ Menu |
| `redding-brazilian` | reddingbrazilianbarbecue.com | Brazilian barbecue Redding / churrasco | brazilian-barbecue | Deep green & gold | Gold-framed image | brazilian | Plan a Churrasco Menu |
| `shasta-event` | shastaeventcatering.com | event catering Shasta County | brand | Slate & copper professional | Four-tile grid | general | Request an Event Quote |
| `shasta-mobile-bar` | shastamobilebar.com | mobile bar Shasta County / mobile bartending | mobile-bar | Dark plum & champagne | Oversized marquee | mobile-bar | Reserve Your Bar Date |

## Keyword research notes (July 2026)

- **Taco:** searchers use "taco bar catering" and "taco catering [city]"; wedding + late-night framing converts. Local competitor set in Redding is thin (Rico's Catering dominates).
- **BBQ:** North State BBQ search language is tri-tip- and "Santa Maria style"-heavy; the BBQ site leans smoked tri-tip, oak fire, and on-site grilling.
- **Brazilian:** both "Brazilian barbecue catering" and "churrasco catering" are used; picanha/carving-station/rodizio vocabulary differentiates from standard BBQ and matches how steakhouse-familiar customers search.
- **Mobile bar:** "mobile bartending" and "wedding bartenders" are the working phrases; copy stays California ABC-aware (service sold, alcohol host-provided — never sold by us).
- **Weddings:** couples compare buffet vs stations vs family-style and care about venue fit, timelines, and tastings — both wedding sites are built around those decisions rather than generic "elegant catering" copy.

## Anti-duplication rules

Every site differs in: brand lockup, palette + typography, hero layout, headline copy and tone, photo set (heroes are never shared between sites), FAQs, service cards, builder packages/defaults, JSON-LD, and metadata. The test suite (`npm test`) and smoke check (`npm run smoke`) fail the build on duplicate titles, descriptions, themes, or hero variants.

## Image sources

- `public/images/social/` — event/taco/wedding social photo batch (32 photos)
- `public/images/barbecue/` — BBQ batch (8 photos; see docs/asset-research/)
- `public/images/brazilian/` — churrasco batch (8 photos; see docs/asset-research/)
- `public/images/bar/` — generated SVG placeholders (no real bar photography exists yet — replace when a drink/bar photo batch is available)
