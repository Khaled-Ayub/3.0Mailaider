/** @type {import('next').NextConfig} */
const nextConfig = {
  // TypeScript configuration
  typescript: {
    // Enable TypeScript checking during build
    ignoreBuildErrors: false,
  },
  // ESLint configuration
  eslint: {
    // Enable ESLint checking during build
    ignoreDuringBuilds: false,
  },
  // Output configuration
  output: 'standalone',
  // Image optimization
  images: {
    domains: [],
  },
  // HTTPS für lokale Entwicklung
  devIndicators: {
    autoPrerender: false,
  },
  // Statische Assets unter /assets
  assetPrefix: process.env.NODE_ENV === 'development' 
    ? 'https://localhost:3000' 
    : 'https://mailaider2o.flowedge.de',
  // CORS headers for Office Add-ins
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET,OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization',
          },
        ],
      },
    ];
  },
}

module.exports = nextConfig 