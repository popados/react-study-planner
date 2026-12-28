'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { AddTodoForm } from '@/features/todos/AddTodoForm'
import { dateKey, formatDateKey } from '@/lib/dates'
import { useHydrationStore } from '@/stores/useHydrationStore'
import { useTodosStore } from '@/stores/useTodosStore'

export const FILTERS = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'active', label: 'To do', test: (t) => !t.done },
  { id: 'done', label: 'Done', test: (t) => t.done },
]

// Undone tasks first, then by due date (no date last).
function byDue(a, b) {
  if (a.done !== b.done) return a.done ? 1 : -1
  return (a.due ?? '9999-99-99').localeCompare(b.due ?? '9999-99-99')
}

export function TodosView() {
  const hydrated = useHydrationStore((s) => s.hydrated)
  const todos = useTodosStore((s) => s.todos)
  const addTodo = useTodosStore((s) => s.addTodo)
  const toggleTodo = useTodosStore((s) => s.toggleTodo)
  const removeTodo = useTodosStore((s) => s.removeTodo)
  const clearCompleted = useTodosStore((s) => s.clearCompleted)
  const [filter, setFilter] = useState('all')
  const [todayKey] = useState(() => dateKey())

  const shown = todos.filter(FILTERS.find((f) => f.id === filter).test).toSorted(byDue)
  const remaining = todos.filter((t) => !t.done).length
  const doneCount = todos.length - remaining

  return (
    <div className="flex flex-col gap-8">
      <AddTodoForm onAdd={addTodo} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Show" className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-target cursor-pointer rounded-md border px-4 text-body-sm text-ink ${
                filter === f.id
                  ? 'border-moss bg-moss-soft'
                  : 'border-rule bg-paper hover:bg-paper-deep'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        {hydrated ? (
          <p className="text-body-sm text-graphite" aria-live="polite">
            {remaining} {remaining === 1 ? 'task' : 'tasks'} left
          </p>
        ) : null}
      </div>

      {!hydrated ? (
        <p className="text-body text-graphite">Loading your tasks…</p>
      ) : shown.length === 0 ? (
        <p className="rounded-lg bg-paper-deep p-6 text-center text-body-sm text-graphite">
          {todos.length === 0 ? 'No tasks yet. Add one above.' : 'Nothing here.'}
        </p>
      ) : (
        <ul className="divide-y divide-hairline rounded-lg border border-hairline bg-paper">
          {shown.map((todo) => {
            const overdue = !todo.done && todo.due && todo.due < todayKey
            return (
              <li key={todo.id} className="flex items-center gap-3 px-4 py-2">
                <label className="flex min-h-target flex-1 cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                    className="size-5 shrink-0 cursor-pointer accent-moss"
                  />
                  <span className="flex flex-col">
                    <span
                      className={`text-body ${todo.done ? 'text-graphite line-through' : 'text-ink'}`}
                    >
                      {todo.title}
                    </span>
                    {todo.due ? (
                      <span
                        className={`flex items-center gap-1 text-caption ${overdue ? 'text-error' : 'text-graphite'}`}
                      >
                        {overdue ? <Icon name="circle-alert" size={16} /> : null}
                        {overdue ? 'Overdue: ' : 'Due '}
                        {formatDateKey(todo.due)}
                      </span>
                    ) : null}
                  </span>
                </label>
                <Button
                  aria-label={`Delete ${todo.title}`}
                  icon={<Icon name="trash-2" />}
                  onClick={() => removeTodo(todo.id)}
                />
              </li>
            )
          })}
        </ul>
      )}

      {doneCount > 0 ? (
        <Button className="self-start" icon={<Icon name="trash-2" />} onClick={clearCompleted}>
          Clear {doneCount} completed {doneCount === 1 ? 'task' : 'tasks'}
        </Button>
      ) : null}
    </div>
  )
}
