/** @type {import('next').NextConfig} */
// Keep this a plain object (not a function): Hostinger edits it before building.
//
// Production builds use webpack ("build": "next build --webpack" in package.json).
// Turbopack runs PostCSS (Tailwind) in child processes that connect to it over a
// local TCP socket, and Hostinger's build sandbox blocks that connection
// ("Node.js worker processes could not connect to Turbopack"). Its worker-thread
// alternative (experimental.turbopackPluginRuntimeStrategy) is switched off by
// Next.js on Node 24.13.1+, which Hostinger runs. `npm run dev` still uses Turbopack.
const nextConfig = {
  poweredByHeader: false,
  // Hostinger runs Next.js apps from the standalone server (.next/standalone) and sets
  // this itself; setting it here too makes local production builds match what it deploys.
  output: 'standalone',
}

export default nextConfig
