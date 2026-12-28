import { HabitsView } from '@/features/habits/HabitsView'

export const metadata = { title: 'Habits' }

export default function Page() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-heading-lg">Habits</h1>
        <p className="text-body text-graphite">Build study habits one day at a time</p>
      </div>
      <HabitsView />
    </div>
  )
}
