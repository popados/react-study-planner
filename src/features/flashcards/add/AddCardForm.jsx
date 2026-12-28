'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useId } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { TextField } from '@/components/TextField'

const text = (what, max) =>
  z.string().trim().min(1, `Enter ${what}.`).max(max, `Use ${max} characters or fewer.`)

export const cardSchema = z.object({
  category: text('a category', 40),
  term: text('the term', 60),
  definition: text('the definition', 200),
  example: text('an example sentence', 200).refine((value) => value.includes('___'), {
    message: 'Write ___ (three underscores) where the term goes.',
  }),
})

const EMPTY = { category: '', term: '', definition: '', example: '' }

export function AddCardForm({ categories, onAdd }) {
  const listId = useId()
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitSuccessful },
  } = useForm({ resolver: zodResolver(cardSchema), defaultValues: EMPTY })

  return (
    <form
      noValidate
      onSubmit={handleSubmit((card) => {
        onAdd(card)
        // Keep the category, so adding several cards to one deck is quick.
        reset({ ...EMPTY, category: card.category }, { keepIsSubmitSuccessful: true })
      })}
      className="flex flex-col gap-4 rounded-lg border border-hairline bg-paper p-6"
    >
      <TextField
        label="Category"
        helper="Pick one or type a new category."
        list={listId}
        autoComplete="off"
        error={errors.category?.message}
        {...register('category')}
      />
      <datalist id={listId}>
        {categories.map((c) => (
          <option key={c} value={c} />
        ))}
      </datalist>
      <TextField
        label="Term"
        placeholder="Ribosome"
        error={errors.term?.message}
        {...register('term')}
      />
      <TextField
        label="Definition"
        placeholder="The organelle that builds proteins"
        error={errors.definition?.message}
        {...register('definition')}
      />
      <TextField
        label="Example sentence"
        placeholder="Proteins are made by the ___."
        helper="Used in fill-in-the-blank mode: write ___ where the term goes."
        error={errors.example?.message}
        {...register('example')}
      />
      <Button type="submit" variant="primary" icon={<Icon name="plus" />} className="self-start">
        Add flashcard
      </Button>
      {isSubmitSuccessful ? (
        <p role="status" className="flex items-center gap-2 text-body-sm text-ink">
          <Icon name="circle-check" className="text-moss" />
          Card added to {getValues('category')}.
        </p>
      ) : null}
    </form>
  )
}
