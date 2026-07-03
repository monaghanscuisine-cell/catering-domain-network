import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";
import { getSite } from "./config/sites/index.js";
import { buildHeadTags } from "./lib/seo.js";

/** Render one route of one site to static HTML for the prerender step. */
export function render({ siteId, url }) {
  const site = getSite(siteId);
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App site={site} />
      </StaticRouter>
    </StrictMode>,
  );
  const head = buildHeadTags(site, url);
  return { html, head };
}

export { ROUTE_PATHS } from "./lib/seo.js";
export { sites } from "./config/sites/index.js";
