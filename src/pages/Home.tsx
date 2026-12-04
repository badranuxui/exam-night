import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Flame,
  Layers,
  ListChecks,
  Shuffle,
  Sparkles,
  Target,
  Wrench,
  Zap,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { useProgress } from '../lib/progress'
import { chapterKey, readySubjects, subjects, totalChapters, totalQuestions } from '../data/subjects'
import { SubjectCard } from '../components/SubjectCard'
import { ExamCountdown } from '../components/ExamCountdown'
import { SectionTitle } from '../components/ui'

export function Home() {
  const { t } = useI18n()
  const { state, stats } = useProgress()

  const next = useMemo(() => {
    for (const s of readySubjects) {
      for (const c of s.chapters) {
        if (!state.completed[chapterKey(s.id, c.id)]) return { subject: s, chapter: c }
      }
    }
    return null
  }, [state.completed])

  const randomSubject = useMemo(
    () => readySubjects[Math.floor(Math.random() * readySubjects.length)] ?? readySubjects[0],
    [],
  )

  const totalCards = subjects.reduce(
    (n, s) => n + s.chapters.reduce((m, c) => m + c.flashcards.length, 0),
    0,
  )

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="surface-raised relative overflow-hidden p-6 sm:p-9">
        <div className="grid-fade pointer-events-none absolute inset-0 opacity-50" />
        <div className="pointer-events-none absolute -end-16 -top-20 h-56 w-56 rounded-full bg-[var(--primary-soft)] blur-2xl" />
        <div className="relative grid gap-7 lg:grid-cols-[1.45fr_1fr] lg:items-center">
          <div className="animate-rise">
            <span className="chip chip-primary">
              <Sparkles size={12} />
              {t('heroKicker')}
            </span>
            <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.9rem]">
              {t('heroTitle')}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[0.95rem]">
              {t('heroSubtitle')}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={next ? `/subject/${next.subject.id}/chapter/${next.chapter.id}` : '/subjects'}
                className="btn btn-primary"
              >
                {next ? t('continueStudying') : t('heroCta')}
                <ArrowRight size={16} className="flip-x" />
              </Link>
              <Link to="/subjects" className="btn btn-ghost">
                <BookOpen size={16} />
                {t('heroSecondary')}
              </Link>
            </div>

            <div className="mt-7 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: t('navSubjects'), value: subjects.length, icon: Layers, color: 'var(--primary)' },
                { label: t('chapters'), value: totalChapters, icon: BookOpen, color: 'var(--blue)' },
                { label: t('questions'), value: totalQuestions, icon: ListChecks, color: 'var(--amber)' },
                { label: t('accuracy'), value: `${stats.accuracy}%`, icon: Target, color: 'var(--violet)' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5">
                  <s.icon size={15} style={{ color: s.color }} />
                  <div className="mt-1.5 text-lg font-extrabold leading-none">{s.value}</div>
                  <div className="mt-1 text-[0.62rem] font-semibold uppercase tracking-wide text-[var(--muted)]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-rise" style={{ animationDelay: '80ms' }}>
            <ExamCountdown />
            {next && (
              <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
                <div className="mb-1 text-[0.64rem] font-bold uppercase tracking-wide text-[var(--muted)]">
                  {t('lastChapter')}
                </div>
                <Link
                  to={`/subject/${next.subject.id}/chapter/${next.chapter.id}`}
                  className="flex items-center justify-between gap-2 text-sm font-bold hover:text-[var(--primary)]"
                >
                  <span className="flex min-w-0 items-baseline gap-1.5">
                    <span className="shrink-0 tabular-nums">{next.chapter.number}.</span>
                    <span dir="ltr" className="truncate text-left">
                      {next.chapter.title}
                    </span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Subjects */}
      <section>
        <SectionTitle
          eyebrow={t('heroKicker')}
          title={t('subjectsTitle')}
          subtitle={t('subjectsSubtitle')}
          action={
            <Link to="/subjects" className="btn btn-ghost">
              {t('allSubjects')}
              <ArrowRight size={14} className="flip-x" />
            </Link>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {subjects.map((s, i) => (
            <SubjectCard key={s.id} subject={s} index={i} />
          ))}
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <SectionTitle title={t('quickActions')} />
        <div className="grid gap-4 sm:grid-cols-3">
          <Link to={`/subject/${randomSubject.id}/quiz`} className="surface card-hover group flex items-start gap-3 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--amber-soft)] text-[var(--amber)]">
              <Shuffle size={18} />
            </span>
            <span>
              <span className="block text-sm font-bold">{t('randomQuiz')}</span>
              <span className="mt-0.5 block text-xs text-[var(--muted)]">{t('randomQuizDesc')}</span>
            </span>
            <ArrowUpRight size={15} className="ms-auto shrink-0 text-[var(--muted)]" />
          </Link>
          <Link to={`/subject/${randomSubject.id}/flashcards`} className="surface card-hover group flex items-start gap-3 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--blue-soft)] text-[var(--blue)]">
              <Zap size={18} />
            </span>
            <span>
              <span className="block text-sm font-bold">{t('flashcards')}</span>
              <span className="mt-0.5 block text-xs text-[var(--muted)]">{t('flashcardsDesc')}</span>
            </span>
            <ArrowUpRight size={15} className="ms-auto shrink-0 text-[var(--muted)]" />
          </Link>
          <Link to="/tools" className="surface card-hover group flex items-start gap-3 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
              <Wrench size={18} />
            </span>
            <span>
              <span className="block text-sm font-bold">{t('tools')}</span>
              <span className="mt-0.5 block text-xs text-[var(--muted)]">{t('toolsDesc')}</span>
            </span>
            <ArrowUpRight size={15} className="ms-auto shrink-0 text-[var(--muted)]" />
          </Link>
        </div>
      </section>

      {/* Progress strip */}
      <section className="surface flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--amber-soft)] text-[var(--amber)]">
            <Flame size={19} />
          </span>
          <div>
            <div className="text-sm font-bold">
              {stats.streak} {t('streak')}
            </div>
            <div className="text-xs text-[var(--muted)]">
              {stats.completedChapters} {t('chaptersCompleted')} · {stats.answered} {t('questionsAnswered')}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <span className="chip">{totalCards} {t('cards')}</span>
          <Link to="/progress" className="btn btn-ghost">
            {t('progressTitle')}
            <ArrowRight size={14} className="flip-x" />
          </Link>
        </div>
      </section>
    </div>
  )
}
