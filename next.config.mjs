/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: false, // enforce linting
  },
  typescript: {
    ignoreBuildErrors: false, // enforce type checking
  },
  images: {
    unoptimized: false, // enable Next.js image optimization
  },
}

export default nextConfig
