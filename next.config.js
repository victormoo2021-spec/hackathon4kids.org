const withMDX = require('@next/mdx')()
 
/** @type {import('next').NextConfig} */
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  outputFileTracingRoot: __dirname,
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    return [
      { source: '/programs', destination: '/courses', permanent: true },
      { source: '/code.org', destination: '/competition', permanent: true },
    ]
  },
  experimental: {
    mdxRs: true,
    optimizePackageImports: ['@radix-ui/react-icons', '@radix-ui/react-navigation-menu'],
  },
}
 
module.exports = withMDX(nextConfig)
