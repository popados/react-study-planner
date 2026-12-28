import { create } from 'zustand'

// True once every saved store has loaded from localStorage (see app/providers.jsx).
// Screens read it to show "Loading…" instead of a misleading empty state.
export const useHydrationStore = create(() => ({ hydrated: false }))
