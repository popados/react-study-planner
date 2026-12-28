import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TodosView } from '@/features/todos/TodosView'
import { useHydrationStore } from '@/stores/useHydrationStore'
import { useTodosStore } from '@/stores/useTodosStore'

beforeEach(() => {
  useTodosStore.setState({ todos: [] })
  useHydrationStore.setState({ hydrated: true })
})

async function addTask(title, due) {
  await userEvent.type(screen.getByLabelText('New task'), title)
  if (due) await userEvent.type(screen.getByLabelText('Due date (optional)'), due)
  await userEvent.click(screen.getByRole('button', { name: 'Add task' }))
}

describe('TodosView', () => {
  it('adds, completes and clears tasks', async () => {
    render(<TodosView />)
    await addTask('Read chapter 4')
    await addTask('Practice quiz')
    expect(screen.getByText('2 tasks left')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('checkbox', { name: 'Read chapter 4' }))
    expect(screen.getByText('1 task left')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Clear 1 completed task' }))
    expect(screen.queryByText('Read chapter 4')).not.toBeInTheDocument()
  })

  it('filters by status', async () => {
    useTodosStore.setState({
      todos: [
        { id: 'a', title: 'Open task', due: null, done: false },
        { id: 'b', title: 'Finished task', due: null, done: true },
      ],
    })
    render(<TodosView />)
    await userEvent.click(screen.getByRole('button', { name: 'Done' }))
    expect(screen.getByText('Finished task')).toBeInTheDocument()
    expect(screen.queryByText('Open task')).not.toBeInTheDocument()
  })

  it('flags overdue tasks and lists them first', async () => {
    useTodosStore.setState({
      todos: [
        { id: 'a', title: 'Later', due: null, done: false },
        { id: 'b', title: 'Late', due: '2000-01-01', done: false },
      ],
    })
    render(<TodosView />)
    const items = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(items[0]).toHaveTextContent('Late')
    expect(items[0]).toHaveTextContent('Overdue')
  })

  it('needs a task name', async () => {
    render(<TodosView />)
    await userEvent.click(screen.getByRole('button', { name: 'Add task' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a task.')
  })
})
