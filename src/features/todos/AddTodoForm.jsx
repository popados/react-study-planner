'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { TextField } from '@/components/TextField'

const schema = z.object({
  title: z.string().trim().min(1, 'Enter a task.').max(120, 'Use 120 characters or fewer.'),
  due: z.union([z.literal(''), z.iso.date('Enter a valid date.')]),
})

export function AddTodoForm({ onAdd }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { title: '', due: '' } })

  return (
    <form
      noValidate
      onSubmit={handleSubmit(({ title, due }) => {
        onAdd({ title, due: due || null })
        reset()
      })}
      className="flex flex-col gap-3 sm:flex-row sm:items-start"
    >
      <TextField
        label="New task"
        placeholder="Read chapter 4"
        error={errors.title?.message}
        className="flex-1"
        {...register('title')}
      />
      <TextField
        label="Due date (optional)"
        type="date"
        error={errors.due?.message}
        {...register('due')}
      />
      <Button type="submit" variant="primary" icon={<Icon name="plus" />} className="sm:mt-8">
        Add task
      </Button>
    </form>
  )
}
