'use client'

import { useState } from 'react'
import { buildOptions, getCardsByCategory, getRandomCards } from '@/features/flashcards/deck'
import { BlankSession } from '@/features/flashcards/study/BlankSession'
import { ClassicSession } from '@/features/flashcards/study/ClassicSession'
import { SessionResult } from '@/features/flashcards/study/SessionResult'
import { useDeck } from '@/features/flashcards/useDeck'
import { StudySetup } from '@/features/flashcards/study/StudySetup'
import { Timer } from '@/features/flashcards/study/Timer'
import { useStatsStore } from '@/stores/useStatsStore'

// Study flow: setup → session (timed) → result.
export function StudyScreen({ initialCategory }) {
  const recordSession = useStatsStore((s) => s.recordSession)
  const deck = useDeck()
  const [settings, setSettings] = useState({ mode: 'classic', category: initialCategory, count: 8 })
  const [session, setSession] = useState(null) // { cards, startedAt }
  const [result, setResult] = useState(null)

  function startSession(nextSettings = settings) {
    const pool = getCardsByCategory(nextSettings.category, deck.cards)
    const cards = getRandomCards(Math.min(nextSettings.count, pool.length), pool).map((card) => ({
      ...card,
      options: buildOptions(card, pool, deck.cards),
    }))
    setSettings(nextSettings)
    setResult(null)
    setSession({ cards, startedAt: Date.now() })
  }

  function completeSession({ correct, total }) {
    const seconds = Math.round((Date.now() - session.startedAt) / 1000)
    recordSession({ mode: settings.mode, category: settings.category, correct, total, seconds })
    setResult({ correct, total, seconds })
    setSession(null)
  }

  const Session = settings.mode === 'blank' ? BlankSession : ClassicSession

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-serif text-heading-lg">Study</h1>
          <p className="text-body text-graphite">
            {session ? 'Stay focused. The clock is running.' : 'Choose a mode and get started'}
          </p>
        </div>
        {session ? <Timer startedAt={session.startedAt} /> : null}
      </div>

      {session ? (
        <Session cards={session.cards} onComplete={completeSession} />
      ) : result ? (
        <SessionResult
          result={result}
          onRestart={() => startSession()}
          onNewSession={() => setResult(null)}
        />
      ) : (
        <StudySetup settings={settings} onStart={startSession} />
      )}
    </div>
  )
}
