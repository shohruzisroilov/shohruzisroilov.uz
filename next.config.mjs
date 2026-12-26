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
  // The post sharing image reads its fonts and photo from disk, so they must ship with it.
  experimental: {
    outputFileTracingIncludes: { "/blog/**": ["./src/assets/og/**"] },
  },
  // Bundle blog posts (src/content/blog/*.md) as plain strings.
  webpack(config) {
    config.module.rules.push({ test: /\.md$/, type: "asset/source" });
    return config;
  },
  async redirects() {
    return [
      {
        source: "/opengraph-image",
        destination: "/opengraph-image.jpg",
        permanent: true,
      },
      {
        source: "/portfolio",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: true,
      },
      {
        source: "/bio",
        destination: "/links",
        permanent: true,
      },
      {
        source: "/link",
        destination: "/links",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
