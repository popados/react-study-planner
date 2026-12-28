'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/Button'
import { TextField } from '@/components/TextField'

const schema = z.object({
  name: z.string().trim().min(1, 'Enter a name.').max(40, 'Use 40 characters or fewer.'),
})

export function NameForm({ defaultName, onSave, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { name: defaultName } })

  return (
    <form
      onSubmit={handleSubmit(({ name }) => onSave(name))}
      noValidate
      className="flex w-full max-w-card flex-col gap-3"
    >
      <TextField label="Your name" autoFocus error={errors.name?.message} {...register('name')} />
      <div className="flex gap-3">
        <Button type="submit" variant="primary">
          Save name
        </Button>
        <Button onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  )
}
