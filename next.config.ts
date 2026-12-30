import type { NextConfig } from "next";

// Static export. GitHub Pages serves under /Stailla--hotel/ (build with
// GITHUB_PAGES=1 and copy out/ to docs/); Vercel serves at the domain root.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.GITHUB_PAGES ? "/Stailla--hotel" : "",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
