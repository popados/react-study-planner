/** @type {import('next').NextConfig} */
// Keep this a plain object (not a function): Hostinger edits it before building.
const nextConfig = {
  poweredByHeader: false,
  // Hostinger runs Next.js apps from the standalone server (.next/standalone) and sets
  // this itself; setting it here too makes local production builds match what it deploys.
  output: 'standalone',
}

export default nextConfig
