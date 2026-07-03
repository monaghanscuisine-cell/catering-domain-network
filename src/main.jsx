import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { BUILD_SITE_ID, getBasePath } from "./lib/env.js";
import { getSite, resolveSiteId } from "./config/sites/index.js";
import "./styles/base.css";
import "./styles/themes.css";

const siteId = resolveSiteId({
  explicitId: window.__SITE_ID__ || BUILD_SITE_ID,
  search: window.location.search,
  hostname: window.location.hostname,
});

const site = getSite(siteId);
const container = document.getElementById("root");
const basename = getBasePath() || "/";
const app = (
  <StrictMode>
    <BrowserRouter basename={basename} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App site={site} />
    </BrowserRouter>
  </StrictMode>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
