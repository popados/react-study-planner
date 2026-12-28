// Single place for HTTP requests from the browser. Paths are same-origin
// (e.g. /api/posts), so they hit this app's Route Handlers in src/app/api/.
// Upstream URLs and secrets live on the server only.
async function request(path, options = {}) {
  const response = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error ?? `Request failed: ${response.status} ${response.statusText}`)
  }
  return response.status === 204 ? null : response.json()
}

export const apiGet = (path) => request(path)
export const apiPost = (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) })
export const apiPut = (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body) })
export const apiDelete = (path) => request(path, { method: 'DELETE' })
