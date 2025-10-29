// next.config.js

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {}, // ✅ Use an object, not `true`
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
