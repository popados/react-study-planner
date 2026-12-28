// Makes hostinger-upload.tar.gz: the source Hostinger needs to build and run the app,
// for hPanel's "upload an archive" option. Hostinger installs the dependencies and
// builds on its side, so node_modules, build output, git data and local env files
// are left out. Uses the system tar (Windows 10+, macOS, Linux, Git Bash).
// Usage: npm run package:hostinger
import { spawnSync } from 'node:child_process'
import { closeSync, openSync, rmSync, statSync } from 'node:fs'

const OUTPUT = 'hostinger-upload.tar.gz'
const EXCLUDE = [
  './node_modules',
  './.next',
  './.git',
  './coverage',
  './out',
  './.env.local',
  './.env.*.local',
  `./${OUTPUT}`,
]

// tar writes to stdout ("-f -") and we save it, so no file path reaches tar:
// GNU tar would read "C:\..." as a remote host. OUTPUT itself is excluded.
const fd = openSync(OUTPUT, 'w')
const result = spawnSync('tar', [...EXCLUDE.flatMap((p) => ['--exclude', p]), '-czf', '-', '.'], {
  stdio: ['ignore', fd, 'inherit'],
})
closeSync(fd)

if (result.error || result.status !== 0) {
  rmSync(OUTPUT, { force: true })
  console.error(
    `Could not create ${OUTPUT}:`,
    result.error?.message ?? `tar exited ${result.status}`,
  )
  process.exit(1)
}

const sizeKb = Math.round(statSync(OUTPUT).size / 1024)
console.log(`Created ${OUTPUT} (${sizeKb} KB).`)
console.log('Upload it in hPanel: Websites → Add website → Node.js app → upload your files.')
