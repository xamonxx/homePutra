import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
    // Enable image optimization
    unoptimized: false,
    // Modern formats for smaller size - AVIF first for best compression
    formats: ["image/avif", "image/webp"],
    // Optimized device sizes - removed redundant sizes
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [16, 32, 64, 128, 256],
    // Aggressive caching for images (1 week)
    minimumCacheTTL: 604800,
  },
  // Optimize production builds
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  // Enable strict mode for better performance
  reactStrictMode: true,
  // Optimize packages - include all heavy packages
  experimental: {
    optimizePackageImports: ["@/components", "aos", "gsap"],
  },
  // HTTP compression headers
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|avif|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
        ],
      },
    ];
  },
  // Compress output
  compress: true,
};

export default nextConfig;
