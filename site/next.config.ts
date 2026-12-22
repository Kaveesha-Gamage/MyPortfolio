import type { NextConfig } from "next";
import { site } from "./src/config/site";
import { isPlaceholder } from "./src/lib/placeholder";

// Reminder: printed on every `npm run dev` and `npm run build` until a real email is set.
if (isPlaceholder(site.email)) {
  console.warn(
    "\n\x1b[33m⚠ Reminder: site.email in src/config/site.ts is still a placeholder.\n" +
      "  Replace it with your professional email. Until then the email link is hidden and\n" +
      "  the contact form can only point visitors to LinkedIn.\x1b[0m\n",
  );
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// GitHub Pages build (set GITHUB_PAGES=true, as the deploy workflow does): a static export served
// from https://kaveesha-gamage.github.io/MyPortfolio/. Pages has no server, so there are no custom
// headers, no image optimisation and no /api routes (the workflow removes src/app/api before building).
const githubPages = process.env.GITHUB_PAGES === "true";
const basePath = githubPages ? "/MyPortfolio" : "";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_SITE: String(githubPages),
  },
  ...(githubPages
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
