// Central access to build/runtime environment so modules stay importable
// from Node (tests, prerender) where import.meta.env is undefined.
const viteEnv = import.meta.env ?? {};

export const LEAD_ENDPOINT = viteEnv.VITE_LEAD_ENDPOINT || "";

export const DEFAULT_LEAD_EMAIL = "monaghanscuisine@gmail.com";

export const LEAD_TO_EMAIL = viteEnv.VITE_LEAD_TO_EMAIL || DEFAULT_LEAD_EMAIL;

export const BUILD_SITE_ID = viteEnv.VITE_SITE_ID || "";

export const IS_DEV = Boolean(viteEnv.DEV);

export const BUILD_BASE_PATH = normalizeBasePath(viteEnv.VITE_BASE_PATH || "");

export function normalizeBasePath(value = "") {
  const clean = String(value).trim();
  if (!clean || clean === "/") return "";
  return `/${clean.replace(/^\/+|\/+$/g, "")}`;
}

export function getBasePath() {
  if (typeof window !== "undefined") {
    return normalizeBasePath(window.__BASE_PATH__ || BUILD_BASE_PATH);
  }
  return normalizeBasePath(globalThis.__CATERING_BASE_PATH__ || BUILD_BASE_PATH);
}

export function assetPath(path = "") {
  if (!path || /^(https?:|mailto:|tel:|data:|#)/.test(path)) return path;
  const basePath = getBasePath();
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${cleanPath}`;
}
