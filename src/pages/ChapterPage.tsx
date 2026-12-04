import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Code2,
  Languages,
  Lightbulb,
  ListChecks,
  Play,
  Puzzle,
  Sparkles,
  Zap,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { useProgress } from '../lib/progress'
import { chapterKey, getChapter, getSubject } from '../data/subjects'
import { getChapterExtra } from '../data/enrichment'
import { ArabicHints, EmptyState, Markdown } from '../components/ui'
import type { Lang, StudyExample } from '../types'

type Tab = 'summary' | 'examples' | 'terms' | 'hints'

function ExampleCard({ example, lang }: { example: StudyExample; lang: Lang }) {
  const { t } = useI18n()
  const caption = lang === 'ar' ? example.captionAr ?? example.caption : example.caption
  const solution = lang === 'ar' ? example.solutionAr ?? example.solution : example.solution
  const isCode = example.kind === 'code'

  return (
    <article className="surface overflow-hidden">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-[var(--border)] bg-[var(--surface-2)] px-4 py-3">
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
            isCode
              ? 'bg-[var(--blue-soft)] text-[var(--blue)]'
              : 'bg-[var(--violet-soft)] text-[var(--violet)]'
          }`}
        >
          {isCode ? <Code2 size={16} /> : <Puzzle size={16} />}
        </span>
        <h3 className="min-w-0 flex-1 text-sm font-extrabold">{example.title}</h3>
        <span className="chip">{isCode ? t('codeExample') : t('problemExample')}</span>
        {isCode && example.language && <span className="chip chip-primary">{example.language}</span>}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {caption && (
          <p className="text-sm leading-7 text-[var(--text-2)]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {caption}
          </p>
        )}

        {example.code && (
          <div className="study-prose overflow-hidden rounded-xl" dir="ltr">
            <pre className="!mt-0">
              <code>{example.code}</code>
            </pre>
          </div>
        )}

        {solution && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
            <div className="mb-2 flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-wide text-[var(--primary)]">
              <Lightbulb size={13} />
              {t('solution')}
            </div>
            <Markdown dir={lang === 'ar' ? 'rtl' : 'ltr'}>{solution}</Markdown>
          </div>
        )}
      </div>
    </article>
  )
}

export function ChapterPage() {
  const { subjectId, chapterId } = useParams<{ subjectId: string; chapterId: string }>()
  const { t, lang } = useI18n()
  const { state, markChapter } = useProgress()
  const [tab, setTab] = useState<Tab>('summary')
  const [explainLang, setExplainLang] = useState<Lang>(lang)

  useEffect(() => setExplainLang(lang), [lang])

  const subject = getSubject(subjectId)
  const chapter = getChapter(subjectId, chapterId)
  const extra = getChapterExtra(subjectId, chapterId)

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
  const hasArabic = Boolean(extra?.summaryAr)
  const contentLang: Lang = hasArabic ? explainLang : 'en'
  const summaryText =
    contentLang === 'ar' && extra?.summaryAr ? extra.summaryAr : chapter.summary
  const examples = extra?.examples ?? []

  const tabs: { id: Tab; label: string; icon: typeof BookOpen; count?: number }[] = [
    { id: 'summary', label: t('summary'), icon: BookOpen },
    ...(examples.length
      ? [{ id: 'examples' as Tab, label: t('examples'), icon: Code2, count: examples.length }]
      : []),
    { id: 'terms', label: t('keyTerms'), icon: ListChecks, count: chapter.keyTerms.length },
    ...(chapter.hintsAr.length
      ? [{ id: 'hints' as Tab, label: t('arabicHint'), icon: Lightbulb }]
      : []),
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
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
          style={{ background: `linear-gradient(90deg, ${subject.color}, var(--violet))` }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(600px 200px at 100% 0%, color-mix(in srgb, ${subject.color} 16%, transparent), transparent 70%)`,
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
                <Code2 size={13} /> {examples.length} {t('examples')}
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
        {tab === 'summary' && (
          <div className="space-y-5">
            {hasArabic && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2">
                <span className="flex items-center gap-1.5 text-[0.72rem] font-bold text-[var(--muted)]">
                  <Languages size={14} />
                  {t('explanationIn')}
                </span>
                <div className="flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5">
                  {(['ar', 'en'] as Lang[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setExplainLang(code)}
                      className={`rounded-md px-2.5 py-1 text-[0.7rem] font-bold transition-colors ${
                        contentLang === code
                          ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                          : 'text-[var(--muted)] hover:text-[var(--text)]'
                      }`}
                    >
                      {code === 'ar' ? t('arabic') : t('english')}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <Markdown dir={contentLang === 'ar' ? 'rtl' : 'ltr'}>{summaryText}</Markdown>
          </div>
        )}

        {tab === 'examples' && (
          <div>
            <div className="mb-4">
              <h2 className="text-lg font-extrabold">{t('workedExamples')}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{t('examplesSubtitle')}</p>
            </div>
            <div className="space-y-4">
              {examples.map((example) => (
                <ExampleCard key={example.title} example={example} lang={contentLang} />
              ))}
            </div>
          </div>
        )}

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
