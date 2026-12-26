/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    // The article share image reads these font files at request time.
    outputFileTracingIncludes: { "/blog/**": ["./src/assets/og/*.ttf"] },
  },
  // Bundle blog posts (src/content/blog/*.md) as plain strings.
  webpack(config) {
    config.module.rules.push({ test: /\.md$/, type: "asset/source" });
    return config;
  },
  async redirects() {
    // The links page was removed; old addresses may still be shared in profiles.
    return ["/links", "/link", "/bio"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
  },
};

export default nextConfig;
