'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { TextField } from '@/components/TextField'

const schema = z.object({
  name: z.string().trim().min(1, 'Enter a habit.').max(60, 'Use 60 characters or fewer.'),
})

export function AddHabitForm({ onAdd }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { name: '' } })

  return (
    <form
      noValidate
      onSubmit={handleSubmit(({ name }) => {
        onAdd(name)
        reset()
      })}
      className="flex flex-col gap-3 sm:flex-row sm:items-start"
    >
      <TextField
        label="New habit"
        placeholder="Review 10 Spanish cards"
        error={errors.name?.message}
        className="flex-1"
        {...register('name')}
      />
      <Button type="submit" variant="primary" icon={<Icon name="plus" />} className="sm:mt-8">
        Add habit
      </Button>
    </form>
  )
}
