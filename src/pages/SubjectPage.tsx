import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileText,
  ListChecks,
  Lock,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { useProgress } from '../lib/progress'
import { chapterKey, getSubject } from '../data/subjects'
import { EmptyState, ProgressRing, SectionTitle, SubjectIcon } from '../components/ui'

export function SubjectPage() {
  const { subjectId } = useParams<{ subjectId: string }>()
  const { t, lang } = useI18n()
  const { state } = useProgress()
  const subject = getSubject(subjectId)

  if (!subject) {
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

  const name = lang === 'ar' ? subject.nameAr : subject.name
  const tagline = lang === 'ar' ? subject.taglineAr : subject.tagline
  const ready = subject.status === 'ready'
  const totalQ = subject.chapters.reduce((n, c) => n + c.questions.length, 0)
  const totalCards = subject.chapters.reduce((n, c) => n + c.flashcards.length, 0)
  const done = subject.chapters.filter((c) => state.completed[chapterKey(subject.id, c.id)]).length
  const pct = subject.chapters.length ? Math.round((done / subject.chapters.length) * 100) : 0

  return (
    <div className="space-y-8">
      <Link to="/subjects" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)]">
        <ArrowLeft size={14} className="flip-x" />
        {t('backToSubjects')}
      </Link>

      {/* Header */}
      <section className="surface-raised relative overflow-hidden p-6 sm:p-7">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
          style={{ background: `linear-gradient(90deg, ${subject.color}, var(--violet))` }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(700px 240px at 100% 0%, color-mix(in srgb, ${subject.color} 18%, transparent), transparent 70%)`,
          }}
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
          <span
            className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl shadow-sm"
            style={{ background: subject.soft, color: subject.color }}
          >
            <SubjectIcon name={subject.icon} size={30} />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip">{subject.code}</span>
              <span className={`chip ${ready ? 'chip-primary' : 'chip-amber'}`}>
                {ready ? t('ready') : t('soon')}
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{name}</h1>
            <p className="mt-1 text-sm font-medium text-[var(--text-2)]" dir="ltr">{tagline}</p>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]" dir="ltr">{subject.description}</p>

            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <BookOpen size={14} /> {subject.chapters.length} {t('chapters')}
              </span>
              <span className="flex items-center gap-1.5">
                <ListChecks size={14} /> {totalQ} {t('questions')}
              </span>
              <span className="flex items-center gap-1.5">
                <Zap size={14} /> {totalCards} {t('cards')}
              </span>
            </div>
          </div>

          {ready && (
            <div className="flex shrink-0 items-center gap-3">
              <ProgressRing value={pct} size={66} stroke={6} color={subject.color} />
              <div className="text-xs">
                <div className="font-bold">{pct}%</div>
                <div className="text-[var(--muted)]">
                  {done}/{subject.chapters.length} {t('chapters')}
                </div>
              </div>
            </div>
          )}
        </div>

        {ready && (
          <div className="relative mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
            <Link to={`/subject/${subject.id}/quiz`} className="btn btn-primary">
              <Play size={15} />
              {t('startQuiz')}
            </Link>
            <Link to={`/subject/${subject.id}/flashcards`} className="btn btn-ghost">
              <Sparkles size={15} />
              {t('reviewFlashcards')}
            </Link>
          </div>
        )}
      </section>

      {!ready ? (
        <EmptyState
          icon={<Lock size={28} />}
          title={t('comingSoonTitle')}
          body={t('subjectComingSoon')}
        />
      ) : (
        <>
          {/* Chapters */}
          <section>
            <SectionTitle title={t('chapters')} subtitle={t('subjectsSubtitle')} />
            <div className="space-y-3">
              {subject.chapters.map((c) => {
                const complete = state.completed[chapterKey(subject.id, c.id)]
                return (
                  <Link
                    key={c.id}
                    to={`/subject/${subject.id}/chapter/${c.id}`}
                    className="surface card-hover flex items-center gap-4 p-4"
                  >
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-extrabold"
                      style={{ background: subject.soft, color: subject.color }}
                    >
                      {complete ? <CheckCircle2 size={20} /> : c.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold sm:text-[0.95rem]">{c.title}</h3>
                        {complete && <span className="chip chip-primary">{t('completed')}</span>}
                      </div>
                      {c.subtitle && <p className="mt-0.5 line-clamp-1 text-xs text-[var(--muted)]">{c.subtitle}</p>}
                      <div className="mt-1.5 flex gap-3 text-[0.68rem] font-semibold text-[var(--muted)]">
                        <span>{c.questions.length} {t('questions')}</span>
                        <span>{c.flashcards.length} {t('cards')}</span>
                      </div>
                    </div>
                    <ChevronRight size={18} className="flip-x shrink-0 text-[var(--muted)]" />
                  </Link>
                )
              })}
            </div>
          </section>

          {/* Resources */}
          {subject.resources && subject.resources.length > 0 && (
            <section>
              <SectionTitle title={t('resources')} />
              <div className="surface divide-y divide-[var(--border)] overflow-hidden">
                {subject.resources.map((r) => (
                  <div key={r.file} className="flex items-center gap-3 px-4 py-3">
                    <FileText size={16} className="shrink-0 text-[var(--muted)]" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">{r.label}</div>
                      <div className="truncate text-[0.66rem] text-[var(--muted)]" dir="ltr">
                        {r.file}
                      </div>
                    </div>
                    <span className="chip">{r.kind.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}
