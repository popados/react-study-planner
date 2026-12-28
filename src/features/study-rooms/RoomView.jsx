'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useId } from 'react'
import { Alert } from '@/components/Alert'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { formatCountdown, useCountdown } from '@/hooks/useCountdown'
import { useHydrationStore } from '@/stores/useHydrationStore'
import { useRoomsStore } from '@/stores/useRoomsStore'

const BACK_LINK =
  'inline-flex min-h-target items-center gap-2 self-start text-body-sm text-link underline underline-offset-2'

export function RoomView({ id }) {
  const hydrated = useHydrationStore((s) => s.hydrated)
  const room = useRoomsStore((s) => s.rooms.find((r) => r.id === id))

  if (!hydrated) return <p className="text-body text-graphite">Opening the room…</p>
  if (!room) {
    return (
      <div className="flex flex-col gap-4">
        <Alert tone="error" title="Room not found">
          It may have been deleted, or it was made in another browser.
        </Alert>
        <Link href="/study-rooms" className={BACK_LINK}>
          <Icon name="arrow-left" />
          All study rooms
        </Link>
      </div>
    )
  }
  // key: a fresh timer if you switch to another room.
  return <Room key={room.id} room={room} />
}

function Room({ room }) {
  const router = useRouter()
  const updateNotes = useRoomsStore((s) => s.updateNotes)
  const recordSession = useRoomsStore((s) => s.recordSession)
  const removeRoom = useRoomsStore((s) => s.removeRoom)
  const timer = useCountdown(room.focusMinutes * 60)
  const notesId = useId()

  // Count a session when the focus timer runs out.
  useEffect(() => {
    if (timer.status === 'done') recordSession(room.id)
  }, [timer.status, room.id, recordSession])

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <Link href="/study-rooms" className={BACK_LINK}>
          <Icon name="arrow-left" />
          All study rooms
        </Link>
        <h1 className="font-serif text-heading-lg">{room.name}</h1>
        <p className="text-body text-graphite">
          {room.subject ? `${room.subject} · ` : ''}
          {room.sessions} focus {room.sessions === 1 ? 'session' : 'sessions'} completed
        </p>
      </div>

      <section
        aria-label="Room timer"
        className="flex flex-col items-center gap-6 rounded-lg bg-paper-deep p-8 text-center"
      >
        <p className="text-body-sm text-graphite">{room.focusMinutes}-minute focus</p>
        <p
          role="timer"
          aria-label={`${formatCountdown(timer.remaining)} remaining`}
          className="font-serif text-heading-xl text-ink tabular-nums"
        >
          {formatCountdown(timer.remaining)}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {timer.status === 'running' ? (
            <Button variant="primary" icon={<Icon name="pause" />} onClick={timer.pause}>
              Pause
            </Button>
          ) : (
            <Button variant="primary" icon={<Icon name="play" />} onClick={timer.start}>
              {timer.status === 'paused' ? 'Resume' : 'Start focusing'}
            </Button>
          )}
          <Button
            icon={<Icon name="rotate-ccw" />}
            disabled={timer.status === 'idle'}
            onClick={() => timer.reset()}
          >
            Reset
          </Button>
        </div>
      </section>

      {timer.status === 'done' ? (
        <Alert tone="success">Session complete. We&apos;ve added it to this room.</Alert>
      ) : null}

      <div className="flex flex-col gap-2">
        <label htmlFor={notesId} className="text-label text-ink">
          Room notes
        </label>
        <textarea
          id={notesId}
          rows={6}
          value={room.notes}
          onChange={(e) => updateNotes(room.id, e.target.value)}
          placeholder="Goals, questions, page numbers…"
          className="w-full rounded-md border border-rule bg-paper p-4 font-serif text-note text-ink placeholder:text-graphite"
        />
        <p className="text-body-sm text-graphite">Notes save as you type.</p>
      </div>

      <Button
        className="self-start"
        icon={<Icon name="trash-2" />}
        onClick={() => {
          if (window.confirm(`Delete “${room.name}” and its notes?`)) {
            removeRoom(room.id)
            router.push('/study-rooms')
          }
        }}
      >
        Delete this room
      </Button>
    </div>
  )
}
