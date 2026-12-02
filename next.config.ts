import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages: `npm run build` writes plain HTML to `out/`.
  // (Cache Components / partial prerendering need a server, so they are off here.
  // This site is fully static and does not use them.)
  output: "export",
  // Each route becomes a folder with an index.html, which Pages serves reliably.
  trailingSlash: true,
  // The default image optimiser needs a server, which static hosting does not have.
  images: { unoptimized: true },
};

export default nextConfig;
