'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { AddHabitForm } from '@/features/habits/AddHabitForm'
import { currentStreak } from '@/features/habits/streak'
import { dateKey, lastDays } from '@/lib/dates'
import { useHabitsStore } from '@/stores/useHabitsStore'
import { useHydrationStore } from '@/stores/useHydrationStore'

const WEEK_LENGTH = 7

export function HabitsView() {
  const hydrated = useHydrationStore((s) => s.hydrated)
  const habits = useHabitsStore((s) => s.habits)
  const addHabit = useHabitsStore((s) => s.addHabit)
  const toggleDay = useHabitsStore((s) => s.toggleDay)
  const removeHabit = useHabitsStore((s) => s.removeHabit)
  // Fixed for the visit, so the week doesn't shift while the page is open.
  const [today] = useState(() => new Date())
  const week = lastDays(WEEK_LENGTH, today)
  const todayKey = dateKey(today)

  return (
    <div className="flex flex-col gap-8">
      <AddHabitForm onAdd={addHabit} />

      {!hydrated ? (
        <p className="text-body text-graphite">Loading your habits…</p>
      ) : habits.length === 0 ? (
        <p className="rounded-lg bg-paper-deep p-6 text-center text-body-sm text-graphite">
          No habits yet. Add one above, then tick it off each day.
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {habits.map((habit) => {
            const doneToday = habit.doneDates.includes(todayKey)
            const streak = currentStreak(habit.doneDates, today)
            return (
              <li
                key={habit.id}
                className="flex flex-col gap-4 rounded-lg border border-hairline bg-paper p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <h2 className="font-serif text-heading-sm">{habit.name}</h2>
                    <p className="flex items-center gap-1 text-body-sm text-graphite">
                      <Icon name="flame" className="text-moss" />
                      {streak} {streak === 1 ? 'day' : 'days'} in a row
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={doneToday ? 'secondary' : 'primary'}
                      icon={<Icon name={doneToday ? 'rotate-ccw' : 'check'} />}
                      onClick={() => toggleDay(habit.id, todayKey)}
                    >
                      {doneToday ? 'Undo today' : 'Mark today done'}
                    </Button>
                    <Button
                      aria-label={`Delete ${habit.name}`}
                      icon={<Icon name="trash-2" />}
                      onClick={() => {
                        if (window.confirm(`Delete “${habit.name}”?`)) removeHabit(habit.id)
                      }}
                    />
                  </div>
                </div>

                <ol aria-label="Last 7 days" className="grid grid-cols-7 gap-1">
                  {week.map((day) => {
                    const key = dateKey(day)
                    const done = habit.doneDates.includes(key)
                    const label = day.toLocaleDateString(undefined, {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                    })
                    return (
                      <li key={key}>
                        <button
                          type="button"
                          aria-pressed={done}
                          aria-label={`${label}: ${done ? 'done' : 'not done'}`}
                          onClick={() => toggleDay(habit.id, key)}
                          className={`flex min-h-target w-full cursor-pointer flex-col items-center justify-center rounded-md border text-caption ${
                            done
                              ? 'border-moss bg-moss text-on-moss'
                              : 'border-rule bg-paper text-graphite hover:bg-paper-deep'
                          }`}
                        >
                          <span aria-hidden="true">
                            {day.toLocaleDateString(undefined, { weekday: 'narrow' })}
                          </span>
                          <span aria-hidden="true">{day.getDate()}</span>
                        </button>
                      </li>
                    )
                  })}
                </ol>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
