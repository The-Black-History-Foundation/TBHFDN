import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cloud-1de12d.b-cdn.net'],
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    optimizeCss: true,
  },
  async headers() {
    return [
      {
        source: "/thank-you",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self' https://www.zeffy.com https://zeffy.com https://*.zeffy.com",
          },
        ],
      },
      {
        source: "/the-gathering-2027/thank-you",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'self' https://www.zeffy.com https://zeffy.com https://*.zeffy.com",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
