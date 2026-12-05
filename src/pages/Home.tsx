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
      <section className="hero-panel p-6 sm:p-9 lg:p-10">
        <div className="relative grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-center">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.7rem] font-bold text-white/90 backdrop-blur">
              <Sparkles size={12} />
              {t('heroKicker')}
            </span>
            <h1 className="mt-4 max-w-2xl text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[3rem]">
              {t('heroTitle')}
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/75 sm:text-[0.98rem]">
              {t('heroSubtitle')}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={next ? `/subject/${next.subject.id}/chapter/${next.chapter.id}` : '/subjects'}
                className="btn border-transparent bg-[#fff9f0] text-[#171410] hover:bg-white"
              >
                {next ? t('continueStudying') : t('heroCta')}
                <ArrowRight size={16} className="flip-x" />
              </Link>
              <Link to="/subjects" className="btn border-white/30 bg-white/10 text-white hover:bg-white/20">
                <BookOpen size={16} />
                {t('heroSecondary')}
              </Link>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: t('navSubjects'), value: subjects.length, icon: Layers },
                { label: t('chapters'), value: totalChapters, icon: BookOpen },
                { label: t('questions'), value: totalQuestions, icon: ListChecks },
                { label: t('accuracy'), value: `${stats.accuracy}%`, icon: Target },
              ].map((s) => (
                <div key={s.label} className="glass-tile px-3 py-2.5">
                  <s.icon size={15} className="text-white/75" />
                  <div className="mt-1.5 text-xl font-extrabold leading-none text-white">{s.value}</div>
                  <div className="mt-1 text-[0.6rem] font-semibold uppercase tracking-wide text-white/60">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-rise space-y-3" style={{ animationDelay: '80ms' }}>
            {next && (
              <div className="glass-tile p-4">
                <div className="mb-2 flex items-center gap-1.5 text-[0.64rem] font-bold uppercase tracking-wide text-white/60">
                  <Flame size={12} />
                  {t('lastChapter')}
                </div>
                <Link
                  to={`/subject/${next.subject.id}/chapter/${next.chapter.id}`}
                  className="group flex items-center justify-between gap-2 text-sm font-bold text-white hover:text-white/85"
                >
                  <span className="flex min-w-0 items-baseline gap-1.5">
                    <span className="shrink-0 tabular-nums text-white/60">{next.chapter.number}.</span>
                    <span dir="ltr" className="truncate text-left">
                      {next.chapter.title}
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-white/70 transition-transform group-hover:-translate-y-0.5" />
                </Link>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-white"
                    style={{ width: `${Math.round((stats.completedChapters / totalChapters) * 100)}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[0.66rem] font-semibold text-white/65">
                  <span>
                    {stats.completedChapters}/{totalChapters} {t('chapters')}
                  </span>
                  <span>{stats.answered} {t('questionsAnswered')}</span>
                </div>
              </div>
            )}

            <div className="glass-tile flex items-center gap-3 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 text-white">
                <Zap size={19} />
              </span>
              <div className="min-w-0">
                <div className="text-sm font-bold text-white">{t('quickActions')}</div>
                <div className="text-[0.68rem] text-white/65">
                  {t('randomQuizDesc')}
                </div>
              </div>
            </div>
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
