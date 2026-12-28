'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useCustomCardsStore } from '@/stores/useCustomCardsStore'
import { useHabitsStore } from '@/stores/useHabitsStore'
import { useHydrationStore } from '@/stores/useHydrationStore'
import { useRoomsStore } from '@/stores/useRoomsStore'
import { useStatsStore } from '@/stores/useStatsStore'
import { useTodosStore } from '@/stores/useTodosStore'

// Every store saved in localStorage. Each uses skipHydration and loads here.
const SAVED_STORES = [
  useStatsStore,
  useHabitsStore,
  useTodosStore,
  useRoomsStore,
  useCustomCardsStore,
]

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  })
}

// Every app-wide client provider goes here, so layout.jsx stays a server component.
// The QueryClient is created once per browser session (useState), never shared
// between server requests.
export function Providers({ children }) {
  const [queryClient] = useState(makeQueryClient)

  // Load saved data after the first render, so server and client HTML match.
  useEffect(() => {
    Promise.all(SAVED_STORES.map((store) => store.persist.rehydrate())).finally(() =>
      useHydrationStore.setState({ hydrated: true }),
    )
  }, [])

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
