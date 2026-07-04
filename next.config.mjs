/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so the whole site is a bundle of static assets that
  // Netlify (or any CDN) can serve directly — no server runtime needed.
  output: "export",
  reactStrictMode: true,
  images: {
    // Static export cannot use the Next.js Image Optimization server.
    unoptimized: true,
  },
  // Trailing slashes make the static export map cleanly to Netlify paths.
  trailingSlash: true,
};

export default nextConfig;
