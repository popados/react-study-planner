import { DEFAULT_STATS, useStatsStore } from '@/stores/useStatsStore'

beforeEach(() => useStatsStore.setState(DEFAULT_STATS))

describe('useStatsStore', () => {
  it('adds a session to the totals and history', () => {
    useStatsStore
      .getState()
      .recordSession({ mode: 'classic', category: 'Biology', correct: 3, total: 5, seconds: 40 })
    const s = useStatsStore.getState()
    expect(s).toMatchObject({
      sessionsCompleted: 1,
      cardsStudied: 5,
      correctAnswers: 3,
      totalAnswers: 5,
    })
    expect(s.history[0]).toMatchObject({ mode: 'classic', category: 'Biology' })
    expect(s.bestTimeSeconds).toBeNull()
  })

  it('keeps the fastest perfect fill-in-the-blank run as the best time', () => {
    const { recordSession } = useStatsStore.getState()
    recordSession({ mode: 'blank', category: 'All', correct: 4, total: 4, seconds: 60 })
    recordSession({ mode: 'blank', category: 'All', correct: 4, total: 4, seconds: 30 })
    recordSession({ mode: 'blank', category: 'All', correct: 3, total: 4, seconds: 10 })
    expect(useStatsStore.getState().bestTimeSeconds).toBe(30)
  })

  it('resets progress but keeps the name', () => {
    const { setName, recordSession } = useStatsStore.getState()
    setName('Ada')
    recordSession({ mode: 'classic', category: 'All', correct: 1, total: 1, seconds: 5 })
    useStatsStore.getState().resetStats()
    expect(useStatsStore.getState()).toMatchObject({ ...DEFAULT_STATS, name: 'Ada' })
  })
})
