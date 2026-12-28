import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RoomView } from '@/features/study-rooms/RoomView'
import { StudyRoomsView } from '@/features/study-rooms/StudyRoomsView'
import { useHydrationStore } from '@/stores/useHydrationStore'
import { useRoomsStore } from '@/stores/useRoomsStore'

const push = vi.fn()
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }))

const ROOM = {
  id: 'r1',
  name: 'Biology finals',
  subject: 'Cells',
  focusMinutes: 30,
  notes: '',
  sessions: 2,
}

beforeEach(() => {
  push.mockClear()
  useRoomsStore.setState({ rooms: [] })
  useHydrationStore.setState({ hydrated: true })
})

describe('StudyRoomsView', () => {
  it('creates a room and opens it', async () => {
    render(<StudyRoomsView />)
    expect(screen.getByText(/No rooms yet/)).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText('Room name'), 'History essay')
    await userEvent.click(screen.getByRole('button', { name: 'Create room' }))

    const [room] = useRoomsStore.getState().rooms
    expect(room).toMatchObject({ name: 'History essay', focusMinutes: 25, sessions: 0 })
    expect(push).toHaveBeenCalledWith(`/study-rooms/${room.id}`)
  })

  it('checks the focus length', async () => {
    render(<StudyRoomsView />)
    await userEvent.type(screen.getByLabelText('Room name'), 'Quick')
    const minutes = screen.getByLabelText('Focus length (minutes)')
    await userEvent.clear(minutes)
    await userEvent.type(minutes, '2')
    await userEvent.click(screen.getByRole('button', { name: 'Create room' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Use at least 5 minutes.')
    expect(useRoomsStore.getState().rooms).toHaveLength(0)
  })

  it('lists rooms with links', () => {
    useRoomsStore.setState({ rooms: [ROOM] })
    render(<StudyRoomsView />)
    expect(screen.getByRole('link', { name: /Biology finals/ })).toHaveAttribute(
      'href',
      '/study-rooms/r1',
    )
  })
})

describe('RoomView', () => {
  it('shows the room with its timer and saves notes', async () => {
    useRoomsStore.setState({ rooms: [ROOM] })
    render(<RoomView id="r1" />)
    expect(screen.getByRole('heading', { name: 'Biology finals' })).toBeInTheDocument()
    expect(screen.getByRole('timer')).toHaveTextContent('30:00')
    await userEvent.type(screen.getByLabelText('Room notes'), 'Ch. 3')
    expect(useRoomsStore.getState().rooms[0].notes).toBe('Ch. 3')
  })

  it('says so when the room is missing', () => {
    render(<RoomView id="nope" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Room not found')
  })
})
