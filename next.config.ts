import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/ekonomicke-kuchyne", destination: "/kuchyne", permanent: true },
      { source: "/hlinikove-ploty", destination: "/ploty", permanent: true },
      { source: "/kovane-ploty", destination: "/ploty", permanent: true },
      { source: "/panelove-ploty", destination: "/ploty", permanent: true },
      { source: "/gabionove-ploty", destination: "/ploty", permanent: true },
      { source: "/drevo", destination: "/nabytek-na-miru", permanent: true },
      { source: "/nabytek-z-borovice", destination: "/nabytek-na-miru", permanent: true },
      { source: "/tv-nabytek", destination: "/televizni-nabytek", permanent: true },
      { source: "/televizni-natybek", destination: "/televizni-nabytek", permanent: true },
      { source: "/knihy-regaly", destination: "/knizni-regaly", permanent: true },
      { source: "/terasy-podlahy", destination: "/terasy", permanent: true },
    ];
  },
};

export default nextConfig;
