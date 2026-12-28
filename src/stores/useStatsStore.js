import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const DEFAULT_STATS = {
  name: 'Learner',
  sessionsCompleted: 0,
  cardsStudied: 0,
  correctAnswers: 0,
  totalAnswers: 0,
  bestTimeSeconds: null,
  history: [],
}

const HISTORY_LIMIT = 20

// Study progress, shared by the study screen and the profile, saved in localStorage.
// skipHydration: the saved values load after the first render (see app/providers.jsx),
// so the server HTML and the first client render match.
export const useStatsStore = create(
  persist(
    (set) => ({
      ...DEFAULT_STATS,

      recordSession: ({ mode, category, correct, total, seconds }) =>
        set((prev) => {
          const entry = { date: new Date().toISOString(), mode, category, correct, total, seconds }
          const perfectBlankRun = mode === 'blank' && correct === total
          return {
            sessionsCompleted: prev.sessionsCompleted + 1,
            cardsStudied: prev.cardsStudied + total,
            correctAnswers: prev.correctAnswers + correct,
            totalAnswers: prev.totalAnswers + total,
            bestTimeSeconds: perfectBlankRun
              ? Math.min(prev.bestTimeSeconds ?? Infinity, seconds)
              : prev.bestTimeSeconds,
            history: [entry, ...prev.history].slice(0, HISTORY_LIMIT),
          }
        }),

      setName: (name) => set({ name }),

      resetStats: () => set((prev) => ({ ...DEFAULT_STATS, name: prev.name })),
    }),
    { name: 'flashcards:stats', skipHydration: true },
  ),
)
