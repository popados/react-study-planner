/** @type {import('next').NextConfig} */
// Keep this a plain object (not a function): Hostinger edits it before building.
//
// Hostinger builds Next.js apps with its own `next build`, which uses Turbopack (a
// "--webpack" flag in the npm build script is not used there). By default Turbopack
// runs PostCSS (Tailwind, and the font CSS) in child processes that connect back to
// it over a local TCP socket, and Hostinger's build sandbox blocks that connection
// ("Node.js worker processes could not connect to Turbopack ... ECONNREFUSED").
// Worker threads need no socket. Next.js turns plain 'workerThreads' off on Node
// 24.13.1+ because of a Node teardown crash with native add-ons such as fsevents
// (macOS only; https://github.com/nodejs/node/issues/65100); Hostinger builds on
// Linux with Node 24, so this forces them on.
const nextConfig = {
  poweredByHeader: false,
  // Hostinger runs Next.js apps from the standalone server (.next/standalone) and sets
  // this itself; setting it here too makes local production builds match what it deploys.
  output: 'standalone',
  experimental: {
    turbopackPluginRuntimeStrategy: 'forceWorkerThreads',
  },
}

export default nextConfig
