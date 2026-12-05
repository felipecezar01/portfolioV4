import type { NextConfig } from 'next'
import createMDX from '@next/mdx'

const withMDX = createMDX({})

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  // The personal projects were removed from the site; old links land on the home page.
  async redirects() {
    return [
      { source: '/arquivo', destination: '/', permanent: false },
      { source: '/projetos', destination: '/', permanent: false },
      { source: '/projetos/:slug', destination: '/', permanent: false },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/dzxlnefn4/image/upload/**',
      },
    ],
  },
}

export default withMDX(nextConfig)
