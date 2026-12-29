# Deploying to Hostinger

The app runs on Hostinger as a **Node.js web app** (hPanel). Hostinger installs the
dependencies, runs `npm run build`, and starts the Next.js standalone server itself.
Any Web Hosting or Cloud Hosting plan can do this; check your plan's website limit,
since the app counts as one website.

## Before you start

- Lint, tests and a production build pass locally:
  `npm run lint && npm run format:check && npm test && npm run build`
- Optional: `npm start` runs the production build the way Hostinger does
  (`.next/standalone/server.js` on <http://localhost:3000>).

## Option A: deploy from GitHub (recommended)

Every push to the chosen branch redeploys automatically.

1. Push the project to GitHub, including `package.json` and `package-lock.json`.
2. In hPanel, open **Websites → Add website → Node.js app**, choose **Import Git
   repository**, connect GitHub and pick this repository and branch.
3. Check the build settings (step 3 below), then **Deploy**.

## Option B: upload an archive

1. Run `npm run package:hostinger`. It creates `hostinger-upload.tar.gz` in the project
   folder, without `node_modules`, `.next`, `.git` or `.env.local`.
2. In hPanel, open **Websites → Add website → Node.js app**, choose **Upload your
   files**, and upload the archive.
3. Check the build settings (below), then **Deploy**. To update the site, make a new
   archive and redeploy with it.

## Build settings

| Setting          | Value                                                       |
| ---------------- | ----------------------------------------------------------- |
| Framework preset | Next.js                                                     |
| Root directory   | `/` (or empty)                                              |
| Node.js version  | 24 (the newest Hostinger offers; the app needs 24 or newer) |
| Package manager  | npm (detected from `package-lock.json`)                     |
| Build script     | `build`                                                     |
| Output directory | `.next`                                                     |

There is no start command to set. `next.config.mjs` already uses `output: 'standalone'`
and must stay a plain object (not a function), because Hostinger edits it before building.

Keep `experimental.turbopackPluginRuntimeStrategy: 'forceWorkerThreads'` in
`next.config.mjs` (see Troubleshooting).

## Troubleshooting

**"Node.js worker processes could not connect to Turbopack … connect ECONNREFUSED 127.0.0.1"**
during the build. Hostinger builds with `next build`, which uses Turbopack. By default
Turbopack runs PostCSS (Tailwind) in child processes that connect back to it over a local
socket, and Hostinger's build sandbox blocks that. Changing the npm `build` script (for
example adding `--webpack`) does not help, because Hostinger does not run it as written.
The fix is in `next.config.mjs`: `turbopackPluginRuntimeStrategy: 'forceWorkerThreads'`
runs PostCSS in worker threads, which need no socket. Plain `'workerThreads'` is not
enough: Next.js turns it off on Node 24.13.1 and newer, because of a Node crash with native
add-ons such as `fsevents`, which only exists on macOS. If you see this error, check that
the setting is still there.

## Environment variables

hPanel copies the keys from `.env.example` into **Environment variables**; fill in the values:

| Key                    | Value                       | Notes                                                                             |
| ---------------------- | --------------------------- | --------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_APP_NAME` | `Flashcards` (or your name) | Used at build time: set it before deploying. If empty, the app uses "Flashcards". |

Saving variables triggers a redeploy.

## What to expect

- All app data (progress, habits, tasks, rooms, your flashcards) is saved in each
  visitor's browser, so nothing needs a database.
- Hostinger stops the app after a while without visits; the next visit starts it again,
  so that first page load is slower.
- Builds and dependency installs each have a 15-minute limit; this app builds in well under a minute.

## Connecting a domain

After the first deploy, the app runs on a temporary Hostinger address. Connect your own
domain from the website's dashboard in hPanel (**Domains**), and turn on the free SSL certificate.
