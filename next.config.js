/** @type {import('next').NextConfig} */

// Configure Next.js for static export so we can deploy to GitHub Pages.
// If you want to serve the site from a subpath (e.g. https://<user>.github.io/hb-invoice/),
// set the env var NEXT_PUBLIC_BASE_PATH to "/hb-invoice" in GitHub Actions or locally.
const nextConfig = {
  // Export a fully static site
  output: 'export',
  // Use trailing slashes so exported pages become folders (helps GitHub Pages routing)
  trailingSlash: true,
  // Disable Image Optimization for static export (next/image will render as <img>)
  images: {
    unoptimized: true,
  },
  // Conditionally set basePath/assetPrefix when NEXT_PUBLIC_BASE_PATH is provided
  ...(process.env.NEXT_PUBLIC_BASE_PATH
    ? {
        basePath: process.env.NEXT_PUBLIC_BASE_PATH,
        assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH,
      }
    : {}),
};

module.exports = nextConfig;
