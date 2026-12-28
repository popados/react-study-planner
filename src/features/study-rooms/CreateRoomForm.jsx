'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/Button'
import { Icon } from '@/components/Icon'
import { TextField } from '@/components/TextField'

const schema = z.object({
  name: z.string().trim().min(1, 'Enter a room name.').max(60, 'Use 60 characters or fewer.'),
  subject: z.string().trim().max(60, 'Use 60 characters or fewer.'),
  focusMinutes: z
    .number({ error: 'Enter a number of minutes.' })
    .int('Use whole minutes.')
    .min(5, 'Use at least 5 minutes.')
    .max(180, 'Use 180 minutes or fewer.'),
})

export function CreateRoomForm({ onCreate }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', subject: '', focusMinutes: 25 },
  })

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => {
        onCreate(values)
        reset()
      })}
      className="flex flex-col gap-4 rounded-lg border border-hairline bg-paper p-6"
    >
      <h2 className="font-serif text-heading-sm">Create a room</h2>
      <TextField
        label="Room name"
        placeholder="Biology finals"
        error={errors.name?.message}
        {...register('name')}
      />
      <TextField
        label="Subject (optional)"
        placeholder="Cell biology"
        error={errors.subject?.message}
        {...register('subject')}
      />
      <TextField
        label="Focus length (minutes)"
        type="number"
        min={5}
        max={180}
        error={errors.focusMinutes?.message}
        {...register('focusMinutes', { valueAsNumber: true })}
      />
      <Button type="submit" variant="primary" icon={<Icon name="plus" />} className="self-start">
        Create room
      </Button>
    </form>
  )
}
