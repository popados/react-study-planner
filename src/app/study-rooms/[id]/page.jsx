import { RoomView } from '@/features/study-rooms/RoomView'

export const metadata = { title: 'Study room' }

// Rooms live in the browser, so the room itself loads on the client.
export default async function StudyRoomPage({ params }) {
  const { id } = await params
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 md:px-8">
      <RoomView id={id} />
    </div>
  )
}
