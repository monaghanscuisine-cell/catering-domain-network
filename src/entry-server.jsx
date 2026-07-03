import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";
import { getSite } from "./config/sites/index.js";
import { normalizeBasePath } from "./lib/env.js";
import { buildHeadTags } from "./lib/seo.js";

/** Render one route of one site to static HTML for the prerender step. */
export function render({ siteId, url, basePath = "" }) {
  const site = getSite(siteId);
  const normalizedBase = normalizeBasePath(basePath);
  const previousBase = globalThis.__CATERING_BASE_PATH__;
  globalThis.__CATERING_BASE_PATH__ = normalizedBase;
  try {
    const location = `${normalizedBase}${url === "/" ? "/" : url}`;
    const html = renderToString(
      <StrictMode>
        <StaticRouter
          basename={normalizedBase || "/"}
          location={location}
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <App site={site} />
        </StaticRouter>
      </StrictMode>,
    );
    const head = buildHeadTags(site, url);
    return { html, head };
  } finally {
    globalThis.__CATERING_BASE_PATH__ = previousBase;
  }
}

export { ROUTE_PATHS } from "./lib/seo.js";
export { sites } from "./config/sites/index.js";
