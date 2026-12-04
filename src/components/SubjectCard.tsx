import { Link } from 'react-router-dom'
import { ArrowUpRight, Lock } from 'lucide-react'
import type { Subject } from '../types'
import { useI18n } from '../i18n'
import { useProgress } from '../lib/progress'
import { chapterKey } from '../data/subjects'
import { ProgressRing, SubjectIcon } from './ui'

export function SubjectCard({ subject, index = 0 }: { subject: Subject; index?: number }) {
  const { t, lang } = useI18n()
  const { state } = useProgress()
  const ready = subject.status === 'ready'
  const totalChapters = subject.chapters.length
  const done = subject.chapters.filter((c) => state.completed[chapterKey(subject.id, c.id)]).length
  const pct = totalChapters ? Math.round((done / totalChapters) * 100) : 0
  const questions = subject.chapters.reduce((n, c) => n + c.questions.length, 0)
  const cards = subject.chapters.reduce((n, c) => n + c.flashcards.length, 0)
  const name = lang === 'ar' ? subject.nameAr : subject.name
  const tagline = lang === 'ar' ? subject.taglineAr : subject.tagline

  const inner = (
    <div
      className={`surface card-hover group relative flex h-full flex-col overflow-hidden p-5 ${
        ready ? '' : 'opacity-80'
      }`}
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <div
        className="absolute inset-x-0 top-0 h-1.5"
        style={{
          background: ready
            ? `linear-gradient(90deg, ${subject.color}, var(--violet))`
            : 'var(--border-strong)',
        }}
      />
      <div
        className="pointer-events-none absolute -end-10 -top-10 h-28 w-28 rounded-full opacity-60 blur-2xl"
        style={{ background: subject.soft }}
      />
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid h-12 w-12 place-items-center rounded-2xl ring-1 ring-inset"
          style={{ background: subject.soft, color: subject.color, borderColor: 'transparent' }}
        >
          <SubjectIcon name={subject.icon} size={23} />
        </span>
        {ready ? (
          <ProgressRing value={pct} size={46} stroke={4.5} color={subject.color} />
        ) : (
          <span className="chip">
            <Lock size={11} />
            {t('soon')}
          </span>
        )}
      </div>

      <div className="mt-4 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-[0.66rem] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
            {subject.code}
          </span>
          {ready && <span className="chip chip-primary">{t('ready')}</span>}
        </div>
        <h3 className="mt-1 text-[1.02rem] font-extrabold leading-snug">{name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-[var(--muted)]">{tagline}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[0.7rem] font-semibold text-[var(--muted)]">
        <span className="flex items-center gap-3">
          <span>
            <b className="text-[var(--text)]">{totalChapters}</b> {t('chapters')}
          </span>
          <span>
            <b className="text-[var(--text)]">{questions}</b> {t('questions')}
          </span>
          <span className="hidden sm:inline">
            <b className="text-[var(--text)]">{cards}</b> {t('cards')}
          </span>
        </span>
        {ready && (
          <span className="flex items-center gap-1 font-bold" style={{ color: subject.color }}>
            {t('openSubject')}
            <ArrowUpRight size={14} />
          </span>
        )}
      </div>
    </div>
  )

  if (!ready) {
    return (
      <div className="h-full cursor-not-allowed" title={t('subjectComingSoon')}>
        {inner}
      </div>
    )
  }

  return (
    <Link to={`/subject/${subject.id}`} className="animate-rise block h-full">
      {inner}
    </Link>
  )
}
