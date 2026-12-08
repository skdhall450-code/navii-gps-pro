import type { NextConfig } from "next";
import path from "node:path";

const projectRoot = path.resolve(__dirname);

const nextConfig: NextConfig = {
  outputFileTracingRoot: projectRoot,
  poweredByHeader: false,

  images: {
    formats: ["image/avif", "image/webp"],
  },

  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "shop.naviigps.com" }],
          destination: "/shop-now",
        },
      ],
    };
  },

  async redirects() {
    return [
      {
        source: "/gps-tracker-punjab",
        destination: "/gps-tracker/punjab",
        permanent: true,
      },
      {
        source: "/products/g17",
        destination: "/products/g17-gps-tracker",
        permanent: true,
      },
      {
        source: "/products/gs900",
        destination: "/products/gs900-4g-gps-tracker",
        permanent: true,
      },
      {
        source: "/products/ev02",
        destination: "/products/ev02-gps-tracker",
        permanent: true,
      },
      {
        source: "/products/dashcam",
        destination: "/products/ai-dash-camera",
        permanent: true,
      },
      {
        source: "/products/fuel-sensor",
        destination: "/products/fuel-monitoring-sensor",
        permanent: true,
      },
      {
        source: "/products/smart-elock",
        destination: "/products/smart-e-lock",
        permanent: true,
      },
      {
        source: "/lander",
        destination: "/",
        permanent: true,
      },
    ];
  },

  async headers() {
    const noIndexHeaders = [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow, noarchive",
      },
    ];

    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/dashboard/:path*",
        headers: noIndexHeaders,
      },
      {
        source: "/login",
        headers: noIndexHeaders,
      },
      {
        source: "/live-tracking",
        headers: noIndexHeaders,
      },
      {
        source: "/history",
        headers: noIndexHeaders,
      },
    ];
  },

  turbopack: {
    root: projectRoot,
  },

  experimental: {
    cpus: 1,
  },
};

export default nextConfig;
