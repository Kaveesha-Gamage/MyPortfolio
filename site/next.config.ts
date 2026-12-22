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

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
