/**
 * Base path for hosting under a sub-path, e.g. "/MyPortfolio" on GitHub Pages.
 * Set in next.config.ts for GitHub Pages builds; empty everywhere else.
 * next/link adds it automatically, but plain <a> links and next/image `src` need it added by hand.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** True for the static GitHub Pages build, which has no server (so no /api/contact). */
export const isStaticSite = process.env.NEXT_PUBLIC_STATIC_SITE === "true";

/** Prefix a path under /public with the base path. */
export const asset = (path: string) => `${basePath}${path}`;
