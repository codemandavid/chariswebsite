import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  async redirects() {
    const studio = process.env.NEXT_PUBLIC_STUDIO_URL || "https://charishaus.sanity.studio";
    return [
      { source: "/admin", destination: studio, permanent: false },
      { source: "/admin/:path*", destination: `${studio}/:path*`, permanent: false },
    ];
  },
};

export default withNextIntl(nextConfig);

// Make Cloudflare bindings (D1, email…) available during `next dev`.
if (process.env.NODE_ENV === "development") {
  import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
}
