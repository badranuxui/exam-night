import { Link } from 'react-router-dom'
import { BookOpen, CheckCircle2, Flame, ListChecks, RotateCcw, Target } from 'lucide-react'
import { useI18n } from '../i18n'
import { useProgress } from '../lib/progress'
import { chapterKey, subjects, totalChapters } from '../data/subjects'
import { ProgressRing, SectionTitle, SubjectIcon } from '../components/ui'

export function ProgressPage() {
  const { t, lang } = useI18n()
  const { stats, state, reset } = useProgress()
  const overall = totalChapters ? Math.round((stats.completedChapters / totalChapters) * 100) : 0

  function handleReset() {
    if (window.confirm(t('resetConfirm'))) reset()
  }

  const cards = [
    { label: t('chaptersCompleted'), value: `${stats.completedChapters}/${totalChapters}`, icon: BookOpen, color: 'var(--primary)' },
    { label: t('questionsAnswered'), value: stats.answered, icon: ListChecks, color: 'var(--blue)' },
    { label: t('accuracy'), value: `${stats.accuracy}%`, icon: Target, color: 'var(--amber)' },
    { label: t('streak'), value: stats.streak, icon: Flame, color: 'var(--rose)' },
  ]

  return (
    <div className="space-y-6">
      <SectionTitle title={t('progressTitle')} subtitle={t('progressSubtitle')} />

      <section className="surface-raised flex flex-col items-center gap-4 p-6 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-4">
          <ProgressRing value={overall} size={86} stroke={8} color="var(--primary)" />
          <div>
            <div className="text-sm font-bold">{t('overallProgress')}</div>
            <div className="mt-0.5 text-xs text-[var(--muted)]">
              {stats.completedChapters} {t('chaptersCompleted')} · {stats.correct}/{stats.answered} {t('correctShort')}
            </div>
          </div>
        </div>
        <button type="button" onClick={handleReset} className="btn btn-ghost">
          <RotateCcw size={15} />
          {t('resetProgress')}
        </button>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="surface p-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: 'var(--surface-2)', color: c.color }}>
              <c.icon size={17} />
            </span>
            <div className="mt-2 text-xl font-extrabold">{c.value}</div>
            <div className="text-[0.66rem] font-semibold uppercase tracking-wide text-[var(--muted)]">{c.label}</div>
          </div>
        ))}
      </div>

      <section>
        <SectionTitle title={t('navSubjects')} />
        <div className="space-y-3">
          {subjects.map((s) => {
            const ready = s.status === 'ready'
            const done = s.chapters.filter((c) => state.completed[chapterKey(s.id, c.id)]).length
            const pct = s.chapters.length ? Math.round((done / s.chapters.length) * 100) : 0
            const qs = s.chapters.flatMap((c) => c.questions)
            const answered = qs.filter((q) => state.answers[q.id]).length
            return (
              <div key={s.id} className="surface flex items-center gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl" style={{ background: s.soft, color: s.color }}>
                  <SubjectIcon name={s.icon} size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-bold">{lang === 'ar' ? s.nameAr : s.name}</span>
                    {!ready && <span className="chip">{t('soon')}</span>}
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--surface-3)]">
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: s.color }} />
                  </div>
                  <div className="mt-1 flex gap-3 text-[0.66rem] font-semibold text-[var(--muted)]">
                    <span>{done}/{s.chapters.length} {t('chapters')}</span>
                    <span>{answered}/{qs.length} {t('questions')}</span>
                  </div>
                </div>
                {ready && (
                  <Link to={`/subject/${s.id}`} className="btn btn-ghost shrink-0">
                    {t('openSubject')}
                  </Link>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="surface flex items-center gap-3 p-4">
        <CheckCircle2 size={18} className="text-[var(--primary)]" />
        <p className="text-xs text-[var(--muted)]">
          {lang === 'ar'
            ? 'التقدم محفوظ على جهازك (localStorage) — مفيش حساب ولا سيرفر.'
            : 'Progress is saved on your device (localStorage) — no account, no server.'}
        </p>
      </section>
    </div>
  )
}
