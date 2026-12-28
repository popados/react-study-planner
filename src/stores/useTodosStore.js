import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { createId } from '@/lib/id'

// To-do tasks: { id, title, due (YYYY-MM-DD or null), done }. Saved in localStorage;
// loaded after the first render (see app/providers.jsx).
export const useTodosStore = create(
  persist(
    (set) => ({
      todos: [],

      addTodo: ({ title, due = null }) =>
        set((s) => ({ todos: [...s.todos, { id: createId(), title, due, done: false }] })),

      toggleTodo: (id) =>
        set((s) => ({ todos: s.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })),

      removeTodo: (id) => set((s) => ({ todos: s.todos.filter((t) => t.id !== id) })),

      clearCompleted: () => set((s) => ({ todos: s.todos.filter((t) => !t.done) })),
    }),
    { name: 'flashcards:todos', skipHydration: true },
  ),
)
