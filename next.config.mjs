/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a fully static site to ./out,
  // deployable to any static host (Netlify, Cloudflare Pages, S3, nginx).
  output: 'export',
  trailingSlash: true,
  images: {
    // Required for `output: 'export'`. All imagery in this build is inline SVG
    // or local files, so no remote optimisation is needed.
    unoptimized: true,
  },
};

export default nextConfig;
