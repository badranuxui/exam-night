import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Sparkles,
  X,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { useProgress } from '../lib/progress'
import { getChapter, getSubject } from '../data/subjects'
import { EmptyState } from '../components/ui'

export function FlashcardsPage() {
  const { subjectId, chapterId } = useParams<{ subjectId: string; chapterId?: string }>()
  const { t, lang } = useI18n()
  const { state, setCard } = useProgress()

  const subject = getSubject(subjectId)
  const chapter = getChapter(subjectId, chapterId)

  const cards = useMemo(() => {
    if (!subject) return []
    const chapters = chapter ? [chapter] : subject.chapters
    return chapters.flatMap((c) => c.flashcards)
  }, [subject, chapter])

  const [order, setOrder] = useState<number[]>([])
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    setOrder(cards.map((_, i) => i))
    setIndex(0)
    setFlipped(false)
    setDone(false)
  }, [cards])

  if (!subject) {
    return (
      <EmptyState
        title={t('notFound')}
        body={t('notFoundDesc')}
        action={<Link to="/subjects" className="btn btn-primary">{t('backToSubjects')}</Link>}
      />
    )
  }

  const backTo = chapter ? `/subject/${subject.id}/chapter/${chapter.id}` : `/subject/${subject.id}`
  const title = chapter ? chapter.title : subject.name
  const current = order.length ? cards[order[index]] : undefined
  const knownCount = cards.filter((c) => state.cards[c.id] === 'known').length
  const reviewCount = cards.filter((c) => state.cards[c.id] === 'review').length

  function shuffle() {
    setOrder((prev) => {
      const next = [...prev]
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[next[i], next[j]] = [next[j], next[i]]
      }
      return next
    })
    setIndex(0)
    setFlipped(false)
    setDone(false)
  }

  function next() {
    if (index >= order.length - 1) {
      setDone(true)
      return
    }
    setIndex((i) => i + 1)
    setFlipped(false)
  }

  function prev() {
    if (index === 0) return
    setIndex((i) => i - 1)
    setFlipped(false)
    setDone(false)
  }

  function mark(value: 'known' | 'review') {
    if (!current) return
    setCard(current.id, value)
    next()
  }

  function restart() {
    setOrder(cards.map((_, i) => i))
    setIndex(0)
    setFlipped(false)
    setDone(false)
  }

  return (
    <div className="space-y-5">
      <Link to={backTo} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)]">
        <ArrowLeft size={14} className="flip-x" />
        {t('backToSubject')}
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="chip chip-primary">{subject.code}</span>
          <h1 className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">{t('flashcards')}</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">{title}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip chip-primary">
            <Check size={12} /> {knownCount}
          </span>
          <span className="chip chip-amber">
            <X size={12} /> {reviewCount}
          </span>
          <button type="button" onClick={shuffle} className="btn btn-ghost">
            <Shuffle size={14} />
            {t('shuffle')}
          </button>
        </div>
      </div>

      {!cards.length ? (
        <EmptyState title={t('noCards')} />
      ) : done ? (
        <section className="surface-raised flex flex-col items-center gap-3 p-8 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
            <Sparkles size={26} />
          </span>
          <h2 className="text-xl font-extrabold">{t('allCardsDone')}</h2>
          <p className="text-sm text-[var(--muted)]">
            {knownCount} {t('know')} · {reviewCount} {t('reviewAgain')}
          </p>
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={restart} className="btn btn-primary">
              <RotateCcw size={15} />
              {t('retry')}
            </button>
            <Link to={backTo} className="btn btn-ghost">
              {t('finish')}
            </Link>
          </div>
        </section>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs font-bold text-[var(--muted)]">
            <span>
              {t('cardOf')} {index + 1} {t('of')} {order.length}
            </span>
            <span>{lang === 'ar' ? 'اضغط على الكارت للقلب' : 'Click the card to flip'}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-3)]">
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-all duration-300"
              style={{ width: `${((index + 1) / order.length) * 100}%` }}
            />
          </div>

          <div className="flashcard h-[320px] sm:h-[300px]" onClick={() => setFlipped((f) => !f)}>
            <div className={`flashcard-inner ${flipped ? 'is-flipped' : ''}`}>
              <div className="flashcard-face surface-raised flex flex-col items-center justify-center p-6 text-center">
                <span className="chip mb-4">{t('question')}</span>
                <p dir="ltr" className="max-w-xl text-lg font-extrabold leading-relaxed sm:text-xl">
                  {current?.front}
                </p>
                <span className="mt-5 text-[0.68rem] font-semibold text-[var(--muted)]">{t('flip')}</span>
              </div>
              <div className="flashcard-face flashcard-back surface-raised flex flex-col items-center justify-center p-6 text-center">
                <span className="chip chip-primary mb-4">{t('explanation')}</span>
                <p dir="ltr" className="max-w-xl text-base leading-7 text-[var(--text-2)]">
                  {current?.back}
                </p>
                <span className="mt-5 text-[0.68rem] font-semibold text-[var(--muted)]">{t('flip')}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button type="button" onClick={prev} disabled={index === 0} className={`btn btn-ghost ${index === 0 ? 'opacity-40' : ''}`}>
              <ChevronLeft size={15} className="flip-x" />
              {t('previous')}
            </button>
            <div className="flex gap-2">
              <button type="button" onClick={() => mark('review')} className="btn btn-ghost">
                <X size={15} className="text-[var(--rose)]" />
                {t('reviewAgain')}
              </button>
              <button type="button" onClick={() => mark('known')} className="btn btn-primary">
                <Check size={15} />
                {t('know')}
              </button>
            </div>
            <button type="button" onClick={next} className="btn btn-ghost">
              {t('next')}
              <ChevronRight size={15} className="flip-x" />
            </button>
          </div>
        </>
      )}
    </div>
  )
}
