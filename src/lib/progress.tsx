import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

const STORAGE_KEY = 'exam-night:progress'

export type CardState = 'known' | 'review'

export interface AnswerRecord {
  correct: boolean
  at: number
}

export interface ProgressState {
  completed: Record<string, boolean>
  answers: Record<string, AnswerRecord>
  cards: Record<string, CardState>
  bookmarks: string[]
  streak: { count: number; last: string }
}

const emptyState: ProgressState = {
  completed: {},
  answers: {},
  cards: {},
  bookmarks: [],
  streak: { count: 0, last: '' },
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyState
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return { ...emptyState, ...parsed, streak: { ...emptyState.streak, ...parsed.streak } }
  } catch {
    return emptyState
  }
}

interface ProgressValue {
  state: ProgressState
  markChapter: (key: string, done: boolean) => void
  recordAnswer: (questionId: string, correct: boolean) => void
  setCard: (cardId: string, value: CardState) => void
  toggleBookmark: (id: string) => void
  reset: () => void
  stats: {
    completedChapters: number
    answered: number
    correct: number
    accuracy: number
    streak: number
  }
}

const ProgressContext = createContext<ProgressValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(loadState)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const markChapter = useCallback((key: string, done: boolean) => {
    setState((s) => ({ ...s, completed: { ...s.completed, [key]: done } }))
  }, [])

  const recordAnswer = useCallback((questionId: string, correct: boolean) => {
    setState((s) => {
      const today = new Date().toISOString().slice(0, 10)
      const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10)
      let streak = s.streak
      if (streak.last !== today) {
        streak = {
          count: streak.last === yesterday ? streak.count + 1 : 1,
          last: today,
        }
      }
      return {
        ...s,
        answers: { ...s.answers, [questionId]: { correct, at: Date.now() } },
        streak,
      }
    })
  }, [])

  const setCard = useCallback((cardId: string, value: CardState) => {
    setState((s) => ({ ...s, cards: { ...s.cards, [cardId]: value } }))
  }, [])

  const toggleBookmark = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(id)
        ? s.bookmarks.filter((b) => b !== id)
        : [...s.bookmarks, id],
    }))
  }, [])

  const reset = useCallback(() => setState(emptyState), [])

  const stats = useMemo(() => {
    const records = Object.values(state.answers)
    const answered = records.length
    const correct = records.filter((r) => r.correct).length
    return {
      completedChapters: Object.values(state.completed).filter(Boolean).length,
      answered,
      correct,
      accuracy: answered ? Math.round((correct / answered) * 100) : 0,
      streak: state.streak.count,
    }
  }, [state])

  const value = useMemo<ProgressValue>(
    () => ({ state, markChapter, recordAnswer, setCard, toggleBookmark, reset, stats }),
    [state, markChapter, recordAnswer, setCard, toggleBookmark, reset, stats],
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider')
  return ctx
}
