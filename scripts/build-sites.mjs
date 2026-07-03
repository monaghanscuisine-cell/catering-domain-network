#!/usr/bin/env node
/**
 * Builds deployable static sites for the catering domain network.
 *
 *   node scripts/build-sites.mjs               → all 10 sites into dist/<siteId>/
 *   node scripts/build-sites.mjs --site <id>   → one site into dist/ (deploy root)
 *   SITE_ID=<id> node scripts/build-sites.mjs --site
 *
 * Pipeline: one shared client build + one SSR bundle, then per site:
 * prerender every route with real head metadata + JSON-LD, copy only the
 * images that site references, and emit sitemap.xml / robots.txt / CNAME /
 * _redirects so each folder is a complete, host-ready static site.
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const clientDir = join(root, "dist-client");
const serverDir = join(root, "dist-server");

const args = process.argv.slice(2);
const siteFlagIndex = args.indexOf("--site");
const singleSiteId = siteFlagIndex >= 0 ? args[siteFlagIndex + 1] || process.env.SITE_ID : null;
if (siteFlagIndex >= 0 && !singleSiteId) {
  console.error("--site requires a site id (argument or SITE_ID env var). See .env.example.");
  process.exit(1);
}

for (const dir of [distDir, clientDir, serverDir]) {
  rmSync(dir, { recursive: true, force: true });
}

console.log("· building client bundle…");
await build({
  root,
  logLevel: "warn",
  publicDir: false, // images are copied per site, only the ones each site uses
  build: { outDir: clientDir, emptyOutDir: true },
});

console.log("· building SSR bundle…");
await build({
  root,
  logLevel: "warn",
  publicDir: false,
  build: { ssr: "src/entry-server.jsx", outDir: serverDir, emptyOutDir: true },
});

const { render, ROUTE_PATHS, sites } = await import(pathToFileURL(join(serverDir, "entry-server.js")).href);
const template = readFileSync(join(clientDir, "index.html"), "utf8");

const targets = singleSiteId
  ? sites.filter((site) => site.siteId === singleSiteId)
  : sites;
if (singleSiteId && targets.length === 0) {
  console.error(`Unknown SITE_ID "${singleSiteId}". Valid ids: ${sites.map((s) => s.siteId).join(", ")}`);
  process.exit(1);
}

for (const site of targets) {
  const outRoot = singleSiteId ? distDir : join(distDir, site.siteId);
  buildSite(site, outRoot);
}

rmSync(clientDir, { recursive: true, force: true });
console.log(`\n✓ Built ${targets.length} site(s) into ${singleSiteId ? "dist/" : "dist/<siteId>/"}`);

function buildSite(site, outRoot) {
  mkdirSync(outRoot, { recursive: true });

  // Shared client assets (hashed js/css) — identical across sites.
  cpSync(clientDir, outRoot, {
    recursive: true,
    filter: (src) => !src.endsWith("index.html"),
  });

  copyReferencedImages(site, outRoot);

  let pages = 0;
  for (const url of ROUTE_PATHS) {
    const { html, head } = render({ siteId: site.siteId, url });
    const page = template
      .replace(
        "<!--app-head-->",
        `${head}\n    <script>window.__SITE_ID__=${JSON.stringify(site.siteId)};</script>`,
      )
      .replace("<!--app-html-->", html);
    const target = url === "/" ? join(outRoot, "index.html") : join(outRoot, url.slice(1), "index.html");
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, page);
    pages += 1;
  }

  // SPA fallback for unknown paths (GitHub Pages serves 404.html).
  cpSync(join(outRoot, "index.html"), join(outRoot, "404.html"));
  // Netlify-style fallback; other hosts ignore this file.
  writeFileSync(join(outRoot, "_redirects"), "/*    /index.html   200\n");
  // GitHub Pages custom-domain mapping.
  writeFileSync(join(outRoot, "CNAME"), `${site.domain}\n`);
  writeFileSync(join(outRoot, "sitemap.xml"), sitemapXml(site));
  writeFileSync(
    join(outRoot, "robots.txt"),
    `User-agent: *\nAllow: /\nDisallow: /thank-you\nSitemap: https://${site.domain}/sitemap.xml\n`,
  );

  console.log(`  ✓ ${site.siteId} (${site.domain}) — ${pages} routes`);
}

function copyReferencedImages(site, outRoot) {
  const refs = JSON.stringify(site).match(/\/images\/[^"\\]+/g) ?? [];
  for (const ref of new Set(refs)) {
    const source = join(root, "public", ref);
    if (!existsSync(source)) {
      throw new Error(`${site.siteId} references missing image: ${ref}`);
    }
    const target = join(outRoot, ref);
    mkdirSync(dirname(target), { recursive: true });
    cpSync(source, target);
  }
}

function sitemapXml(site) {
  const indexable = ROUTE_PATHS.filter((path) => path !== "/thank-you");
  const urls = indexable
    .map((path) => `  <url><loc>https://${site.domain}${path === "/" ? "/" : path}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
