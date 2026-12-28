'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { formatDuration, formatShortDate, MODE_LABELS } from '@/features/flashcards/format'
import { NameForm } from '@/features/flashcards/profile/NameForm'
import { useStatsStore } from '@/stores/useStatsStore'

function StatTile({ label, value }) {
  return (
    <div className="flex flex-col-reverse gap-1 rounded-lg border border-hairline bg-paper p-4 text-center">
      <dt className="text-caption text-graphite">{label}</dt>
      <dd className="font-serif text-heading-md text-ink">{value}</dd>
    </div>
  )
}

export function ProfileView() {
  const stats = useStatsStore((s) => s)
  const [editing, setEditing] = useState(false)

  const accuracy =
    stats.totalAnswers > 0
      ? `${Math.round((stats.correctAnswers / stats.totalAnswers) * 100)}%`
      : '—'

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-8 md:px-8">
      <div className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-moss-soft font-serif text-heading-sm text-ink"
        >
          {stats.name.slice(0, 1).toUpperCase()}
        </span>
        {editing ? (
          <NameForm
            defaultName={stats.name}
            onSave={(name) => {
              stats.setName(name)
              setEditing(false)
            }}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <div className="flex flex-col items-start gap-1">
            <h1 className="font-serif text-heading-lg">{stats.name}</h1>
            <p className="text-body text-graphite">{stats.sessionsCompleted} sessions completed</p>
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="min-h-target cursor-pointer text-body-sm text-link underline underline-offset-2"
            >
              Change your name
            </button>
          </div>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatTile label="Cards studied" value={stats.cardsStudied} />
        <StatTile label="Accuracy" value={accuracy} />
        <StatTile label="Sessions" value={stats.sessionsCompleted} />
        <StatTile label="Best time" value={formatDuration(stats.bestTimeSeconds)} />
      </dl>

      <section aria-labelledby="history-heading" className="flex flex-col gap-3">
        <h2 id="history-heading" className="font-serif text-heading-sm">
          Recent sessions
        </h2>
        {stats.history.length === 0 ? (
          <p className="rounded-lg bg-paper-deep p-6 text-center text-body-sm text-graphite">
            No sessions yet. Open Study to get started.
          </p>
        ) : (
          <ul className="divide-y divide-hairline rounded-lg border border-hairline bg-paper">
            {stats.history.map((entry) => (
              <li key={entry.date} className="flex items-center justify-between gap-4 px-4 py-3">
                <span className="flex flex-col">
                  <span className="text-label text-ink">
                    {MODE_LABELS[entry.mode]} · {entry.category}
                  </span>
                  <span className="text-caption text-graphite">{formatShortDate(entry.date)}</span>
                </span>
                <span className="flex flex-col text-right">
                  <span className="text-label text-ink">
                    {entry.correct}/{entry.total}
                  </span>
                  <span className="text-caption text-graphite">
                    {formatDuration(entry.seconds)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {stats.sessionsCompleted > 0 ? (
        <Button
          className="self-start"
          icon={<Icon name="rotate-ccw" />}
          onClick={() => {
            if (window.confirm('Reset all progress? This cannot be undone.')) stats.resetStats()
          }}
        >
          Reset your progress
        </Button>
      ) : null}
    </div>
  )
}
