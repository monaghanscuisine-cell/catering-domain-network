#!/usr/bin/env node
/**
 * Builds deployable static sites for the catering domain network.
 *
 *   node scripts/build-sites.mjs               → all 10 sites into dist/<siteId>/
 *   node scripts/build-sites.mjs --site <id>   → one site into dist/ (deploy root)
 *   SITE_ID=<id> node scripts/build-sites.mjs --site
 *   PAGES_BASE_PATH=/repo node scripts/build-sites.mjs --github-pages
 *                                             → all sites under /repo/<siteId>/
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
const githubPages = args.includes("--github-pages");
const baseFlagIndex = args.indexOf("--base-path");
const pagesBasePath = normalizeBasePath(
  baseFlagIndex >= 0
    ? args[baseFlagIndex + 1]
    : process.env.PAGES_BASE_PATH || process.env.VITE_BASE_PATH || "",
);
const singleSiteId = siteFlagIndex >= 0 ? args[siteFlagIndex + 1] || process.env.SITE_ID : null;
if (siteFlagIndex >= 0 && !singleSiteId) {
  console.error("--site requires a site id (argument or SITE_ID env var). See .env.example.");
  process.exit(1);
}
if (githubPages && singleSiteId) {
  console.error("--github-pages publishes the full 10-site preview. Do not combine it with --site.");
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
  const basePath = githubPages ? joinUrlPath(pagesBasePath, site.siteId) : pagesBasePath;
  buildSite(site, outRoot, basePath);
}

if (githubPages) {
  writeGithubPagesIndex(targets, distDir, pagesBasePath);
}

rmSync(clientDir, { recursive: true, force: true });
console.log(
  `\n✓ Built ${targets.length} site(s) into ${
    githubPages ? "dist/ as a GitHub Pages preview" : singleSiteId ? "dist/" : "dist/<siteId>/"
  }`,
);

function buildSite(site, outRoot, basePath = "") {
  mkdirSync(outRoot, { recursive: true });

  // Shared client assets (hashed js/css) — identical across sites.
  cpSync(clientDir, outRoot, {
    recursive: true,
    filter: (src) => !src.endsWith("index.html"),
  });

  copyReferencedImages(site, outRoot);

  let pages = 0;
  for (const url of ROUTE_PATHS) {
    const { html, head } = render({ siteId: site.siteId, url, basePath });
    const page = template
      .replace(
        "<!--app-head-->",
        `${head}\n    <script>window.__SITE_ID__=${JSON.stringify(site.siteId)};window.__BASE_PATH__=${JSON.stringify(basePath)};</script>`,
      )
      .replace("<!--app-html-->", html)
      .replaceAll('src="/assets/', `src="${basePath}/assets/`)
      .replaceAll('href="/assets/', `href="${basePath}/assets/`);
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

function writeGithubPagesIndex(targets, outRoot, pagesBase) {
  const links = targets
    .map(
      (site) => `
        <a class="site-card" href="${joinUrlPath(pagesBase, site.siteId)}/">
          <span>${site.siteId}</span>
          <strong>${escapeHtml(site.brand.name)}</strong>
          <small>${escapeHtml(site.domain)}</small>
        </a>`,
    )
    .join("\n");
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Catering Domain Network Preview</title>
    <meta name="description" content="GitHub Pages preview links for the 10 MC Catering domain network sites." />
    <style>
      body { margin: 0; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; background: #f7f4ed; color: #1f2a23; }
      main { max-width: 1120px; margin: 0 auto; padding: 56px 22px; }
      h1 { max-width: 720px; margin: 0 0 12px; font-family: Georgia, serif; font-size: clamp(2rem, 6vw, 4.6rem); line-height: .95; }
      p { max-width: 760px; color: #58625b; font-size: 1.08rem; line-height: 1.7; }
      .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; margin-top: 32px; }
      .site-card { display: grid; gap: 8px; padding: 18px; min-height: 130px; border: 1px solid #ded7ca; border-radius: 8px; color: inherit; text-decoration: none; background: #fffdf8; box-shadow: 0 12px 34px rgba(31, 42, 35, .08); }
      .site-card:hover { border-color: #1f6f50; transform: translateY(-1px); }
      .site-card span { color: #1f6f50; font-size: .78rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
      .site-card strong { font-size: 1.2rem; }
      .site-card small { color: #6f786f; }
    </style>
  </head>
  <body>
    <main>
      <h1>Catering Domain Network Preview</h1>
      <p>This GitHub Pages preview hosts all 10 site builds from one repository. The production plan is still one deployment/domain per site for clean SEO metadata and exact-match domains.</p>
      <div class="grid">${links}
      </div>
    </main>
  </body>
</html>
`;
  writeFileSync(join(outRoot, "index.html"), html);
  writeFileSync(join(outRoot, "404.html"), html);
  writeFileSync(
    join(outRoot, "robots.txt"),
    "User-agent: *\nDisallow: /\n# Preview build. Use each production domain sitemap after launch.\n",
  );
}

function normalizeBasePath(value = "") {
  const clean = String(value).trim();
  if (!clean || clean === "/") return "";
  return `/${clean.replace(/^\/+|\/+$/g, "")}`;
}

function joinUrlPath(...parts) {
  const joined = parts
    .filter(Boolean)
    .join("/")
    .replace(/\/+/g, "/")
    .replace(/\/+$/g, "");
  return normalizeBasePath(joined);
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
