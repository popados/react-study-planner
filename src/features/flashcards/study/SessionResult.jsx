import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { formatDuration } from '@/features/flashcards/format'

export function SessionResult({ result, onRestart, onNewSession }) {
  return (
    <section
      aria-labelledby="result-heading"
      className="mx-auto flex w-full max-w-card flex-col items-center gap-2 rounded-lg border border-hairline bg-paper p-8 text-center"
    >
      <h2 id="result-heading" className="text-body text-graphite">
        Session complete
      </h2>
      <p className="font-serif text-heading-xl text-ink">
        {result.correct}/{result.total}
      </p>
      <p className="text-body text-graphite">in {formatDuration(result.seconds)}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Button onClick={onNewSession}>Set up a new session</Button>
        <Button variant="primary" onClick={onRestart} icon={<Icon name="rotate-ccw" />}>
          Study again
        </Button>
      </div>
    </section>
  )
}
