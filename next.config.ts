import type { NextConfig } from "next";

// Static export for GitHub Pages (docs/ on main, served under /Stailla--hotel/).
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Stailla--hotel",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
