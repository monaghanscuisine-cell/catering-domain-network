// Per-route head-tag generation. Used at prerender time to write real
// <head> content into each site's static HTML, and by a small client effect
// to keep document.title in sync during in-app navigation and local dev.

export const ROUTE_PATHS = ["/", "/menu-builder", "/privacy", "/thank-you"];

export function routeMeta(site, path) {
  switch (path) {
    case "/menu-builder":
      return {
        title: `${site.builderMeta.title} | ${site.brand.name}`,
        description: site.builderMeta.description,
        noindex: false,
      };
    case "/privacy":
      return {
        title: `Privacy Policy | ${site.brand.name}`,
        description: `How ${site.brand.name} handles the contact and event details you share when requesting a catering quote.`,
        noindex: false,
      };
    case "/thank-you":
      return {
        title: `Request Received | ${site.brand.name}`,
        description: `Your quote request is in. ${site.brand.name} reviews every request personally and replies within one to two business days.`,
        noindex: true,
      };
    default:
      return {
        title: site.seo.title,
        description: site.seo.description,
        noindex: false,
      };
  }
}

export function canonicalUrl(site, path) {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `https://${site.domain}${clean === "/" ? "/" : clean}`;
}

/** Full head markup for one route of one site (prerender-time). */
export function buildHeadTags(site, path) {
  const meta = routeMeta(site, path);
  const url = canonicalUrl(site, path);
  const image = site.hero.images[0]?.src
    ? `https://${site.domain}${site.hero.images[0].src}`
    : "";

  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    site.seo.keywords?.length
      ? `<meta name="keywords" content="${escapeHtml(site.seo.keywords.join(", "))}" />`
      : "",
    meta.noindex ? `<meta name="robots" content="noindex" />` : "",
    `<link rel="canonical" href="${url}" />`,
    `<meta name="theme-color" content="${site.themeColor}" />`,
    `<link rel="icon" href="${faviconDataUri(site)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(site.brand.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    image ? `<meta property="og:image" content="${image}" />` : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
    path === "/" ? jsonLdScript(localBusinessSchema(site)) : "",
    path === "/" && site.faqs?.length ? jsonLdScript(faqSchema(site)) : "",
  ];

  return tags.filter(Boolean).join("\n    ");
}

export function localBusinessSchema(site) {
  return {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    additionalType: "https://schema.org/LocalBusiness",
    name: site.brand.name,
    url: `https://${site.domain}/`,
    description: site.seo.description,
    email: site.contact.email,
    servesCuisine: site.seo.cuisines,
    areaServed: site.seo.areaServed,
    priceRange: "$$",
    image: site.hero.images[0]?.src ? `https://${site.domain}${site.hero.images[0].src}` : undefined,
    parentOrganization: {
      "@type": "Organization",
      name: "MC Catering / Monaghan's Cuisine",
    },
    makesOffer: site.seo.serviceTypes.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service },
    })),
  };
}

export function faqSchema(site) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: site.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

function jsonLdScript(schema) {
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

/** Small per-site monogram favicon so every domain gets its own mark without binary assets. */
export function faviconDataUri(site) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${site.themeColor}"/><text x="32" y="42" font-family="Georgia,serif" font-size="28" font-weight="bold" text-anchor="middle" fill="#ffffff">${escapeHtml(site.brand.mark)}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** Client-side title/description sync for dev and SPA navigation. */
export function applyDocumentMeta(site, path) {
  if (typeof document === "undefined") return;
  const meta = routeMeta(site, path);
  document.title = meta.title;
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", "description");
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", meta.description);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
