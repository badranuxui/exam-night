import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Lightbulb,
  ListChecks,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { useProgress } from '../lib/progress'
import { chapterKey, getChapter, getSubject } from '../data/subjects'
import { ArabicHints, EmptyState, Markdown } from '../components/ui'

type Tab = 'summary' | 'terms' | 'hints'

export function ChapterPage() {
  const { subjectId, chapterId } = useParams<{ subjectId: string; chapterId: string }>()
  const { t } = useI18n()
  const { state, markChapter } = useProgress()
  const [tab, setTab] = useState<Tab>('summary')

  const subject = getSubject(subjectId)
  const chapter = getChapter(subjectId, chapterId)

  const nav = useMemo(() => {
    if (!subject || !chapter) return { prev: undefined, next: undefined }
    const i = subject.chapters.findIndex((c) => c.id === chapter.id)
    return {
      prev: i > 0 ? subject.chapters[i - 1] : undefined,
      next: i >= 0 && i < subject.chapters.length - 1 ? subject.chapters[i + 1] : undefined,
    }
  }, [subject, chapter])

  if (!subject || !chapter) {
    return (
      <EmptyState
        title={t('notFound')}
        body={t('notFoundDesc')}
        action={
          <Link to="/subjects" className="btn btn-primary">
            {t('backToSubjects')}
          </Link>
        }
      />
    )
  }

  const key = chapterKey(subject.id, chapter.id)
  const complete = Boolean(state.completed[key])
  const tabs: { id: Tab; label: string; icon: typeof BookOpen; count?: number }[] = [
    { id: 'summary', label: t('summary'), icon: BookOpen },
    { id: 'terms', label: t('keyTerms'), icon: ListChecks, count: chapter.keyTerms.length },
    ...(chapter.hintsAr.length ? [{ id: 'hints' as Tab, label: t('arabicHint'), icon: Lightbulb }] : []),
  ]

  return (
    <div className="space-y-6">
      <Link
        to={`/subject/${subject.id}`}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)]"
      >
        <ArrowLeft size={14} className="flip-x" />
        {t('backToSubject')}
      </Link>

      {/* Header */}
      <section className="surface-raised relative overflow-hidden p-5 sm:p-6">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(600px 200px at 100% 0%, color-mix(in srgb, ${subject.color} 14%, transparent), transparent 70%)`,
          }}
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip" style={{ background: subject.soft, color: subject.color, borderColor: 'transparent' }}>
                {t('chapter')} {chapter.number}
              </span>
              <span className="chip">{subject.code}</span>
              {complete && <span className="chip chip-primary">{t('completed')}</span>}
            </div>
            <h1 className="mt-2 text-xl font-extrabold tracking-tight sm:text-2xl">{chapter.title}</h1>
            {chapter.subtitle && <p className="mt-1 text-sm text-[var(--muted)]">{chapter.subtitle}</p>}
            <div className="mt-2 flex flex-wrap gap-3 text-[0.7rem] font-semibold text-[var(--muted)]">
              <span className="flex items-center gap-1">
                <ListChecks size={13} /> {chapter.questions.length} {t('questions')}
              </span>
              <span className="flex items-center gap-1">
                <Zap size={13} /> {chapter.flashcards.length} {t('cards')}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => markChapter(key, !complete)}
            className={`btn shrink-0 ${complete ? 'btn-soft' : 'btn-ghost'}`}
          >
            {complete ? <CheckCircle2 size={16} /> : <Circle size={16} />}
            {complete ? t('completed') : t('markComplete')}
          </button>
        </div>

        {/* Tabs */}
        <div className="relative mt-4 flex gap-1 overflow-x-auto border-t border-[var(--border)] pt-3">
          {tabs.map((item) => {
            const active = tab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                    : 'text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]'
                }`}
              >
                <item.icon size={14} />
                {item.label}
                {typeof item.count === 'number' && (
                  <span className="rounded-full bg-[var(--surface)] px-1.5 text-[0.6rem]">{item.count}</span>
                )}
              </button>
            )
          })}
        </div>
      </section>

      {/* Content */}
      <section className="surface p-5 sm:p-7">
        {tab === 'summary' && <Markdown>{chapter.summary}</Markdown>}

        {tab === 'terms' && (
          <div className="grid gap-3 sm:grid-cols-2">
            {chapter.keyTerms.map((term) => (
              <div key={term.term} dir="ltr" className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 text-left">
                <div className="text-sm font-extrabold text-[var(--text)]">{term.term}</div>
                <p className="mt-1 text-xs leading-6 text-[var(--muted)]">{term.definition}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'hints' && (
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--amber)]">
              <Lightbulb size={17} />
              {t('arabicHint')}
            </div>
            <ArabicHints hints={chapter.hintsAr} />
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm font-semibold text-[var(--muted)]">{t('practice')}</div>
        <div className="flex flex-wrap gap-2">
          <Link to={`/subject/${subject.id}/chapter/${chapter.id}/quiz`} className="btn btn-primary">
            <Play size={15} />
            {t('startQuiz')}
          </Link>
          <Link to={`/subject/${subject.id}/chapter/${chapter.id}/flashcards`} className="btn btn-ghost">
            <Sparkles size={15} />
            {t('reviewFlashcards')}
          </Link>
        </div>
      </section>

      {/* Prev / next */}
      <nav className="grid gap-3 sm:grid-cols-2">
        {nav.prev ? (
          <Link to={`/subject/${subject.id}/chapter/${nav.prev.id}`} className="surface card-hover flex items-center gap-3 p-4">
            <ChevronLeft size={18} className="flip-x shrink-0 text-[var(--muted)]" />
            <div className="min-w-0">
              <div className="text-[0.62rem] font-bold uppercase tracking-wide text-[var(--muted)]">
                {t('previousChapter')}
              </div>
              <div className="truncate text-sm font-bold">{nav.prev.title}</div>
            </div>
          </Link>
        ) : (
          <span />
        )}
        {nav.next && (
          <Link
            to={`/subject/${subject.id}/chapter/${nav.next.id}`}
            className="surface card-hover flex items-center justify-end gap-3 p-4 text-end"
          >
            <div className="min-w-0">
              <div className="text-[0.62rem] font-bold uppercase tracking-wide text-[var(--muted)]">
                {t('nextChapter')}
              </div>
              <div className="truncate text-sm font-bold">{nav.next.title}</div>
            </div>
            <ChevronRight size={18} className="flip-x shrink-0 text-[var(--muted)]" />
          </Link>
        )}
      </nav>
    </div>
  )
}
