import { StudyRoomsView } from '@/features/study-rooms/StudyRoomsView'

export const metadata = { title: 'Study rooms' }

export default function Page() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-heading-lg">Study rooms</h1>
        <p className="text-body text-graphite">A room per subject, with its own timer and notes</p>
      </div>
      <StudyRoomsView />
    </div>
  )
}
