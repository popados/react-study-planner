import { TodosView } from '@/features/todos/TodosView'

export const metadata = { title: 'To-do list' }

export default function Page() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8 md:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-heading-lg">To-do list</h1>
        <p className="text-body text-graphite">Keep track of what to study next</p>
      </div>
      <TodosView />
    </div>
  )
}
