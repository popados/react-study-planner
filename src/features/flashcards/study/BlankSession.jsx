'use client'

import { useState } from 'react'
import { Alert } from '@/components/Alert'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'

function optionClasses(option, card, selected) {
  if (!selected) return 'border-rule bg-paper hover:bg-paper-deep'
  if (option === card.term) return 'border-moss bg-moss-soft'
  if (option === selected) return 'border-error bg-error-soft'
  return 'border-hairline bg-paper'
}

// Fill-in-the-blank mode: the example sentence with the term blanked out, and
// four terms to choose from (each card carries its `options`, dealt at start).
export function BlankSession({ cards, onComplete }) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [correct, setCorrect] = useState(0)

  const card = cards[index]
  const isLast = index === cards.length - 1
  const isCorrect = selected === card.term

  function choose(option) {
    if (selected) return
    setSelected(option)
    if (option === card.term) setCorrect((c) => c + 1)
  }

  function next() {
    if (isLast) {
      onComplete({ correct, total: cards.length })
      return
    }
    setSelected(null)
    setIndex((i) => i + 1)
  }

  const parts = card.example.split('___')

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4">
      <p className="text-center text-caption text-graphite">
        Question {index + 1} of {cards.length}
      </p>

      <div className="flex flex-col gap-4 rounded-lg border border-hairline bg-paper p-6">
        <span className="self-start rounded-sm bg-moss-soft px-2 py-0.5 text-caption text-ink">
          {card.category}
        </span>
        <p className="text-center font-serif text-note text-ink">
          {parts.map((part, i) => (
            <span key={i}>
              {part}
              {i < parts.length - 1 ? (
                <span className="mx-1 inline-block min-w-18 border-b-2 border-dashed border-moss align-middle">
                  <span className="sr-only">blank</span>
                </span>
              ) : null}
            </span>
          ))}
        </p>
        <p className="text-center text-body-sm text-graphite">{card.definition}</p>
      </div>

      <div role="group" aria-label="Answers" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {card.options.map((option) => (
          <button
            key={option}
            type="button"
            disabled={Boolean(selected)}
            onClick={() => choose(option)}
            className={`flex min-h-control items-center justify-between gap-2 rounded-md border px-4 text-left text-label text-ink enabled:cursor-pointer ${optionClasses(option, card, selected)}`}
          >
            {option}
            {selected && option === card.term ? (
              <Icon name="circle-check" className="text-moss" />
            ) : null}
            {selected === option && !isCorrect ? (
              <Icon name="circle-alert" className="text-error" />
            ) : null}
          </button>
        ))}
      </div>

      {selected ? (
        <div className="flex flex-col gap-3">
          <Alert tone={isCorrect ? 'success' : 'error'}>
            {isCorrect ? 'Correct.' : `Not quite. The answer is “${card.term}”.`}
          </Alert>
          <Button
            variant="primary"
            onClick={next}
            icon={<Icon name="arrow-right" />}
            className="self-end"
          >
            {isLast ? 'See your results' : 'Go to the next question'}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
