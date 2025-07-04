/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  experimental: {
    // Skip API routes during static export
    skipMiddlewareUrlNormalize: true
  }
}

module.exports = nextConfig
