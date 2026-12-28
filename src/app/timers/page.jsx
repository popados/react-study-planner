import { TimersView } from '@/features/timers/TimersView'

export const metadata = { title: 'Timers' }

export default function Page() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-heading-lg">Timers</h1>
        <p className="text-body text-graphite">Focus in timed blocks, with breaks in between</p>
      </div>
      <TimersView />
    </div>
  )
}
