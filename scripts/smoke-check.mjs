#!/usr/bin/env node
/**
 * Post-build smoke checks over dist/. Verifies every site rendered every
 * route with real content, unique metadata, correct canonical domains, and
 * that all referenced images/assets actually shipped.
 * Run `npm run build` first.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");

if (!existsSync(distDir)) {
  console.error("dist/ not found — run `npm run build` first.");
  process.exit(1);
}

// Import site configs straight from source (pure data modules).
const { sites } = await import("../src/config/sites/index.js");

const routes = ["index.html", "menu-builder/index.html", "privacy/index.html", "thank-you/index.html"];
const failures = [];
const titles = new Map();
const descriptions = new Map();

for (const site of sites) {
  const siteDir = join(distDir, site.siteId);
  if (!existsSync(siteDir)) {
    failures.push(`${site.siteId}: dist folder missing`);
    continue;
  }

  for (const route of routes) {
    const file = join(siteDir, route);
    if (!existsSync(file)) {
      failures.push(`${site.siteId}: missing route ${route}`);
      continue;
    }
    const html = readFileSync(file, "utf8");

    if (!html.includes("<h1")) failures.push(`${site.siteId}/${route}: no <h1> rendered`);
    if (!html.includes(`https://${site.domain}`)) {
      failures.push(`${site.siteId}/${route}: canonical domain missing`);
    }
    if (!html.includes(`window.__SITE_ID__="${site.siteId}"`)) {
      failures.push(`${site.siteId}/${route}: site id not injected`);
    }

    if (route === "index.html") {
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = html.match(/name="description" content="([^"]+)"/)?.[1];
      if (!title) failures.push(`${site.siteId}: home title missing`);
      if (!description) failures.push(`${site.siteId}: home description missing`);
      if (title) {
        if (titles.has(title)) failures.push(`duplicate title: "${title}" (${site.siteId} & ${titles.get(title)})`);
        titles.set(title, site.siteId);
      }
      if (description) {
        if (descriptions.has(description)) {
          failures.push(`duplicate description (${site.siteId} & ${descriptions.get(description)})`);
        }
        descriptions.set(description, site.siteId);
      }
      if (!html.includes('application/ld+json')) failures.push(`${site.siteId}: JSON-LD schema missing`);
      if (!html.includes(site.hero.heading.slice(0, 40).replaceAll("&", "&amp;").replaceAll("'", "&#x27;")) && !html.includes(site.hero.heading.slice(0, 40))) {
        failures.push(`${site.siteId}: hero heading not found in prerendered home`);
      }
    }

    if (route === "thank-you/index.html" && !html.includes('name="robots" content="noindex"')) {
      failures.push(`${site.siteId}: thank-you page missing noindex`);
    }
  }

  // Every image referenced in the site's HTML must exist in its dist folder.
  const home = readFileSync(join(siteDir, "index.html"), "utf8");
  const imageRefs = new Set((home.match(/\/images\/[^"']+/g) ?? []).map((ref) => ref.split("?")[0]));
  for (const ref of imageRefs) {
    if (!existsSync(join(siteDir, ref))) failures.push(`${site.siteId}: shipped HTML references missing image ${ref}`);
  }

  for (const artifact of ["sitemap.xml", "robots.txt", "CNAME", "404.html"]) {
    if (!existsSync(join(siteDir, artifact))) failures.push(`${site.siteId}: missing ${artifact}`);
  }

  const assetsDir = join(siteDir, "assets");
  if (!existsSync(assetsDir) || readdirSync(assetsDir).length === 0) {
    failures.push(`${site.siteId}: assets folder missing or empty`);
  }
}

if (failures.length) {
  console.error(`✗ Smoke check failed with ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`✓ Smoke check passed: ${sites.length} sites × ${routes.length} routes, unique metadata, images and artifacts present.`);
