import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// The Maya demo page takes voice calls, so it alone may use the microphone.
const mayaHeaders = [
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // When a headless CMS is connected, add its image CDN here, e.g.
    // { protocol: "https", hostname: "cdn.sanity.io" }
    remotePatterns: [],
  },
  async headers() {
    // Later entries win when the same header is set twice.
    return [
      { source: "/(.*)", headers: securityHeaders },
      { source: "/maya", headers: mayaHeaders },
      { source: "/maya.html", headers: mayaHeaders },
    ];
  },
  async rewrites() {
    return [{ source: "/maya", destination: "/maya.html" }];
  },
};

export default nextConfig;
