/** A unique id for items saved in the browser (habits, tasks, rooms, cards). */
export function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`
}
