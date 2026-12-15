import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 85],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/sobre", destination: "/quem-somos", permanent: true },
      { source: "/voluntarie", destination: "/como-ajudar", permanent: true },
      { source: "/castracoes", destination: "/castracao", permanent: true },
      { source: "/mutirao", destination: "/castracao", permanent: true },
      { source: "/apadrinhe", destination: "/apadrinhamento", permanent: true },
    ];
  },
};

export default nextConfig;
