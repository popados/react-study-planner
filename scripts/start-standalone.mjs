// Runs the production build the way Hostinger does: the standalone server in
// .next/standalone, with the static assets and public/ copied next to it
// (`next build` leaves those out of the standalone folder).
// Usage: npm run build && npm start   (PORT defaults to 3000)
import { spawn } from 'node:child_process'
import { cpSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const standalone = join('.next', 'standalone')
const server = join(standalone, 'server.js')

if (!existsSync(server)) {
  console.error('No standalone build found. Run "npm run build" first.')
  process.exit(1)
}

cpSync(join('.next', 'static'), join(standalone, '.next', 'static'), { recursive: true })
if (existsSync('public')) cpSync('public', join(standalone, 'public'), { recursive: true })

const child = spawn(process.execPath, [server], {
  stdio: 'inherit',
  env: { ...process.env, PORT: process.env.PORT ?? '3000' },
})
child.on('exit', (code) => process.exit(code ?? 0))
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal))
