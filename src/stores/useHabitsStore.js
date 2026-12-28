import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createId } from '@/lib/id'

// Habits and the days they were done (date keys, YYYY-MM-DD). Saved in localStorage;
// loaded after the first render (see app/providers.jsx).
export const useHabitsStore = create(
  persist(
    (set) => ({
      habits: [],

      addHabit: (name) =>
        set((s) => ({ habits: [...s.habits, { id: createId(), name, doneDates: [] }] })),

      toggleDay: (id, key) =>
        set((s) => ({
          habits: s.habits.map((h) =>
            h.id !== id
              ? h
              : {
                  ...h,
                  doneDates: h.doneDates.includes(key)
                    ? h.doneDates.filter((d) => d !== key)
                    : [...h.doneDates, key].sort(),
                },
          ),
        })),

      removeHabit: (id) => set((s) => ({ habits: s.habits.filter((h) => h.id !== id) })),
    }),
    { name: 'flashcards:habits', skipHydration: true },
  ),
)
