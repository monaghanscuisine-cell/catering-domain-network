// Central access to build/runtime environment so modules stay importable
// from Node (tests, prerender) where import.meta.env is undefined.
const viteEnv = import.meta.env ?? {};

export const LEAD_ENDPOINT = viteEnv.VITE_LEAD_ENDPOINT || "";

export const DEFAULT_LEAD_EMAIL = "monaghanscuisine@gmail.com";

export const LEAD_TO_EMAIL = viteEnv.VITE_LEAD_TO_EMAIL || DEFAULT_LEAD_EMAIL;

export const BUILD_SITE_ID = viteEnv.VITE_SITE_ID || "";

export const IS_DEV = Boolean(viteEnv.DEV);
