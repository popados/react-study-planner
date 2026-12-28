'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Alert } from '@/components/Alert'
import { Icon } from '@/components/Icon'
import { CreateRoomForm } from '@/features/study-rooms/CreateRoomForm'
import { useHydrationStore } from '@/stores/useHydrationStore'
import { useRoomsStore } from '@/stores/useRoomsStore'

export function StudyRoomsView() {
  const router = useRouter()
  const hydrated = useHydrationStore((s) => s.hydrated)
  const rooms = useRoomsStore((s) => s.rooms)
  const addRoom = useRoomsStore((s) => s.addRoom)

  return (
    <div className="flex flex-col gap-8">
      <Alert tone="info">
        Rooms are saved in this browser. Studying together with others needs a server, which this
        app doesn&apos;t have yet.
      </Alert>

      <section aria-labelledby="rooms-heading" className="flex flex-col gap-4">
        <h2 id="rooms-heading" className="font-serif text-heading-sm">
          Your rooms
        </h2>
        {!hydrated ? (
          <p className="text-body text-graphite">Loading your rooms…</p>
        ) : rooms.length === 0 ? (
          <p className="rounded-lg bg-paper-deep p-6 text-center text-body-sm text-graphite">
            No rooms yet. Create one below.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {rooms.map((room) => (
              <li key={room.id}>
                <Link
                  href={`/study-rooms/${room.id}`}
                  className="flex h-full items-start justify-between gap-4 rounded-lg border border-hairline bg-paper-deep p-6 text-ink no-underline hover:border-moss hover:bg-moss-soft"
                >
                  <span className="flex flex-col gap-1">
                    <span className="font-serif text-heading-sm">{room.name}</span>
                    {room.subject ? (
                      <span className="text-body-sm text-graphite">{room.subject}</span>
                    ) : null}
                    <span className="text-caption text-graphite">
                      {room.focusMinutes} min focus · {room.sessions}{' '}
                      {room.sessions === 1 ? 'session' : 'sessions'}
                    </span>
                  </span>
                  <Icon name="arrow-right" size={24} className="text-moss" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <CreateRoomForm onCreate={(values) => router.push(`/study-rooms/${addRoom(values)}`)} />
    </div>
  )
}
