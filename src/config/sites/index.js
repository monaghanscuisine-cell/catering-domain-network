import cateringChico from "./catering-chico.js";
import chicoTaco from "./chico-taco.js";
import chicoWedding from "./chico-wedding.js";
import mcCatering from "./mc-catering.js";
import reddingBrazilian from "./redding-brazilian.js";
import reddingTaco from "./redding-taco.js";
import reddingWedding from "./redding-wedding.js";
import shastaBbq from "./shasta-bbq.js";
import shastaEvent from "./shasta-event.js";
import shastaMobileBar from "./shasta-mobile-bar.js";

export const HUB_SITE_ID = "mc-catering";

export const sites = [
  mcCatering,
  cateringChico,
  chicoWedding,
  chicoTaco,
  reddingWedding,
  reddingTaco,
  shastaBbq,
  reddingBrazilian,
  shastaEvent,
  shastaMobileBar,
];

const byId = new Map(sites.map((site) => [site.siteId, site]));
const byDomain = new Map(sites.map((site) => [site.domain.toLowerCase(), site]));

export function getSite(siteId) {
  const site = byId.get(siteId);
  if (!site) throw new Error(`Unknown siteId: ${siteId}`);
  return site;
}

export function getHubSite() {
  return getSite(HUB_SITE_ID);
}

/**
 * Resolve which site to render. Order of precedence:
 *  1. Explicit id (window.__SITE_ID__ injected at prerender, or VITE_SITE_ID)
 *  2. ?site= query param (local dev preview of any site)
 *  3. Hostname match against the domain map (single-deploy multi-domain mode)
 *  4. The brand hub
 */
export function resolveSiteId({ explicitId, search, hostname } = {}) {
  if (explicitId && byId.has(explicitId)) return explicitId;

  if (search) {
    const param = new URLSearchParams(search).get("site");
    if (param && byId.has(param)) return param;
  }

  if (hostname) {
    const host = hostname.toLowerCase().replace(/^www\./, "");
    const match = byDomain.get(host);
    if (match) return match.siteId;
  }

  return HUB_SITE_ID;
}
