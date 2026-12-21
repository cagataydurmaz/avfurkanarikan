import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  // İngilizce sayfalar: kök <html lang="tr"> sabit olduğundan dil başlıkla da bildirilir
  async headers() {
    return [
      { source: "/en", headers: [{ key: "Content-Language", value: "en" }] },
      { source: "/en/:path*", headers: [{ key: "Content-Language", value: "en" }] },
    ];
  },
};

export default nextConfig;
