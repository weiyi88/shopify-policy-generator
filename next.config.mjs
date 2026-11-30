/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Cloudflare Pages + Edge Runtime compatibility
  images: {
    // Edge Runtime doesn't support Next.js built-in image optimization;
    // use Cloudflare Image Resizing or external loader instead.
    unoptimized: true,
  },
};

export default nextConfig;
