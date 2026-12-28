import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createId } from '@/lib/id'

// Study rooms: { id, name, subject, focusMinutes, notes, sessions }. Saved in this
// browser only (there is no server to share them). Loaded after the first render.
export const useRoomsStore = create(
  persist(
    (set) => ({
      rooms: [],

      addRoom: ({ name, subject, focusMinutes }) => {
        const id = createId()
        set((s) => ({
          rooms: [...s.rooms, { id, name, subject, focusMinutes, notes: '', sessions: 0 }],
        }))
        return id
      },

      updateNotes: (id, notes) =>
        set((s) => ({ rooms: s.rooms.map((r) => (r.id === id ? { ...r, notes } : r)) })),

      recordSession: (id) =>
        set((s) => ({
          rooms: s.rooms.map((r) => (r.id === id ? { ...r, sessions: r.sessions + 1 } : r)),
        })),

      removeRoom: (id) => set((s) => ({ rooms: s.rooms.filter((r) => r.id !== id) })),
    }),
    { name: 'flashcards:rooms', skipHydration: true },
  ),
)
