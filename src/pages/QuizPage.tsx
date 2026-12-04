import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lightbulb,
  RotateCcw,
  Target,
  Timer,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react'
import type { Question } from '../types'
import { useI18n } from '../i18n'
import { useProgress } from '../lib/progress'
import { getChapter, getSubject } from '../data/subjects'
import { DifficultyBadge, EmptyState, ProgressRing } from '../components/ui'

type Mode = 'practice' | 'exam'

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function QuizPage() {
  const { subjectId, chapterId } = useParams<{ subjectId: string; chapterId?: string }>()
  const { t, lang } = useI18n()
  const { recordAnswer } = useProgress()

  const subject = getSubject(subjectId)
  const chapter = getChapter(subjectId, chapterId)

  const baseQuestions = useMemo<Question[]>(() => {
    if (!subject) return []
    const chapters = chapter ? [chapter] : subject.chapters
    return chapters.flatMap((c) => c.questions)
  }, [subject, chapter])

  const [started, setStarted] = useState(false)
  const [mode, setMode] = useState<Mode>('practice')
  const [queue, setQueue] = useState<Question[]>([])
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [finished, setFinished] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [showHint, setShowHint] = useState(false)

  // Reset when navigating to a different quiz.
  useEffect(() => {
    setStarted(false)
    setFinished(false)
    setQueue([])
    setIndex(0)
    setSelected(null)
    setChecked(false)
    setAnswers({})
    setShowHint(false)
  }, [subjectId, chapterId])

  const current = queue[index]

  const begin = useCallback((m: Mode, qs: Question[]) => {
    setMode(m)
    setQueue(qs)
    setIndex(0)
    setSelected(null)
    setChecked(false)
    setAnswers({})
    setFinished(false)
    setShowHint(false)
    setStarted(true)
    setTimeLeft(m === 'exam' ? qs.length * 75 : 0)
  }, [])

  const commit = useCallback(
    (q: Question, choice: number) => {
      const correct = choice === q.answer
      setAnswers((a) => ({ ...a, [q.id]: choice }))
      recordAnswer(q.id, correct)
    },
    [recordAnswer],
  )

  const advance = useCallback(() => {
    if (index >= queue.length - 1) {
      setFinished(true)
      return
    }
    setIndex((i) => i + 1)
    setSelected(null)
    setChecked(false)
    setShowHint(false)
  }, [index, queue.length])

  const choose = useCallback(
    (i: number) => {
      if (checked) return
      setSelected(i)
    },
    [checked],
  )

  const primaryAction = useCallback(() => {
    if (!current) return
    if (mode === 'practice' && !checked) {
      if (selected === null) return
      setChecked(true)
      commit(current, selected)
      return
    }
    if (mode === 'exam' && selected !== null) {
      commit(current, selected)
    }
    advance()
  }, [current, mode, checked, selected, commit, advance])

  // Exam countdown.
  useEffect(() => {
    if (!started || finished || mode !== 'exam') return
    const id = window.setInterval(() => setTimeLeft((v) => Math.max(0, v - 1)), 1000)
    return () => window.clearInterval(id)
  }, [started, finished, mode])

  useEffect(() => {
    if (started && mode === 'exam' && !finished && timeLeft === 0) setFinished(true)
  }, [timeLeft, started, mode, finished])

  // Keyboard shortcuts.
  useEffect(() => {
    if (!started || finished || !current) return
    function onKey(e: KeyboardEvent) {
      const n = Number(e.key)
      if (n >= 1 && n <= current.options.length) choose(n - 1)
      if (e.key === 'Enter') primaryAction()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [started, finished, current, choose, primaryAction])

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
  const counts = {
    easy: baseQuestions.filter((q) => q.difficulty === 'easy').length,
    medium: baseQuestions.filter((q) => q.difficulty === 'medium').length,
    hard: baseQuestions.filter((q) => q.difficulty === 'hard').length,
  }

  /* ---------------- Start screen ---------------- */
  if (!started) {
    return (
      <div className="space-y-6">
        <Link to={backTo} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)]">
          <ArrowLeft size={14} className="flip-x" />
          {t('backToSubject')}
        </Link>

        <section className="surface-raised relative overflow-hidden p-6 sm:p-8">
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(600px 220px at 100% 0%, color-mix(in srgb, ${subject.color} 18%, transparent), transparent 70%)` }}
          />
          <div className="relative">
            <span className="chip chip-primary">{subject.code}</span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--muted)]">
              {lang === 'ar'
                ? `${baseQuestions.length} سؤال. اختار وضع التدريب للتصحيح الفوري، أو وضع الامتحان بمؤقت.`
                : `${baseQuestions.length} questions. Choose practice for instant feedback, or exam mode with a timer.`}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="chip">{baseQuestions.length} {t('questions')}</span>
              <span className="chip chip-primary">{counts.easy} {t('easy')}</span>
              <span className="chip chip-amber">{counts.medium} {t('medium')}</span>
              <span className="chip chip-rose">{counts.hard} {t('hard')}</span>
            </div>
          </div>
        </section>

        {baseQuestions.length === 0 ? (
          <EmptyState title={t('noQuestions')} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => begin('practice', baseQuestions)}
              className="surface card-hover group p-5 text-start"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
                <Zap size={20} />
              </span>
              <h2 className="mt-3 text-lg font-extrabold">{t('startPractice')}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{t('practiceModeDesc')}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--primary)]">
                {t('start')}
                <ArrowRight size={15} className="flip-x" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => begin('exam', baseQuestions)}
              className="surface card-hover group p-5 text-start"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--amber-soft)] text-[var(--amber)]">
                <Timer size={20} />
              </span>
              <h2 className="mt-3 text-lg font-extrabold">{t('startExamMode')}</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">{t('examModeDesc')}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[var(--amber)]">
                {t('start')}
                <ArrowRight size={15} className="flip-x" />
              </span>
            </button>
          </div>
        )}
      </div>
    )
  }

  /* ---------------- Results ---------------- */
  if (finished) {
    const correct = queue.filter((q) => answers[q.id] === q.answer).length
    const answered = queue.filter((q) => answers[q.id] !== undefined).length
    const pct = queue.length ? Math.round((correct / queue.length) * 100) : 0
    const wrongQuestions = queue.filter((q) => answers[q.id] !== q.answer)

    return (
      <div className="space-y-6">
        <Link to={backTo} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)]">
          <ArrowLeft size={14} className="flip-x" />
          {t('backToSubject')}
        </Link>

        <section className="surface-raised flex flex-col items-center gap-4 p-6 text-center sm:p-8">
          <ProgressRing value={pct} size={104} stroke={9} color={pct >= 70 ? 'var(--primary)' : pct >= 40 ? 'var(--amber)' : 'var(--rose)'} label={`${pct}%`} />
          <div>
            <h1 className="text-2xl font-extrabold">{t('quizComplete')}</h1>
            <p className="mt-1 text-sm text-[var(--muted)]">{t('quizCompleteDesc')}</p>
          </div>
          <div className="grid w-full max-w-md grid-cols-3 gap-3">
            <div className="rounded-xl bg-[var(--surface-2)] p-3">
              <div className="text-xl font-extrabold text-[var(--primary)]">{correct}</div>
              <div className="text-[0.66rem] font-semibold uppercase tracking-wide text-[var(--muted)]">{t('correctShort')}</div>
            </div>
            <div className="rounded-xl bg-[var(--surface-2)] p-3">
              <div className="text-xl font-extrabold text-[var(--rose)]">{queue.length - correct}</div>
              <div className="text-[0.66rem] font-semibold uppercase tracking-wide text-[var(--muted)]">{t('wrongShort')}</div>
            </div>
            <div className="rounded-xl bg-[var(--surface-2)] p-3">
              <div className="text-xl font-extrabold">{answered}/{queue.length}</div>
              <div className="text-[0.66rem] font-semibold uppercase tracking-wide text-[var(--muted)]">{t('answered')}</div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <button type="button" onClick={() => begin(mode, baseQuestions)} className="btn btn-primary">
              <RotateCcw size={15} />
              {t('retry')}
            </button>
            {wrongQuestions.length > 0 && (
              <button type="button" onClick={() => begin(mode, wrongQuestions)} className="btn btn-soft">
                <Target size={15} />
                {t('retryWrong')} ({wrongQuestions.length})
              </button>
            )}
            <Link to={backTo} className="btn btn-ghost">
              {t('finish')}
            </Link>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-lg font-extrabold">{t('explanation')}</h2>
          <div className="space-y-2">
            {queue.map((q, i) => {
              const your = answers[q.id]
              const isCorrect = your === q.answer
              return (
                <details key={q.id} className="surface group overflow-hidden">
                  <summary className="flex cursor-pointer list-none items-center gap-3 p-4">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${isCorrect ? 'bg-[var(--primary-soft)] text-[var(--primary)]' : 'bg-[var(--rose-soft)] text-[var(--rose)]'}`}>
                      {isCorrect ? <Check size={15} /> : <X size={15} />}
                    </span>
                    <span dir="ltr" className="min-w-0 flex-1 text-left text-sm font-semibold">
                      {i + 1}. {q.prompt}
                    </span>
                    <ChevronDown size={16} className="shrink-0 text-[var(--muted)] transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="border-t border-[var(--border)] px-4 py-3 text-sm">
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="chip">
                        {t('yourAnswer')}: {your !== undefined ? q.options[your] : '—'}
                      </span>
                      <span className="chip chip-primary">
                        {t('correctAnswer')}: {q.options[q.answer]}
                      </span>
                    </div>
                    <p dir="ltr" className="mt-2 text-left leading-7 text-[var(--text-2)]">{q.explanation}</p>
                  </div>
                </details>
              )
            })}
          </div>
        </section>
      </div>
    )
  }

  /* ---------------- Active quiz ---------------- */
  const progress = ((index + (checked ? 1 : 0)) / queue.length) * 100
  const isCorrect = checked && selected === current.answer

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link to={backTo} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--muted)] hover:text-[var(--text)]">
          <ArrowLeft size={14} className="flip-x" />
          {t('finish')}
        </Link>
        <div className="flex items-center gap-2">
          <span className="chip">{mode === 'exam' ? t('startExamMode') : t('startPractice')}</span>
          {mode === 'exam' && (
            <span className={`chip ${timeLeft < 60 ? 'chip-rose' : 'chip-amber'}`}>
              <Clock size={12} />
              {formatTime(timeLeft)}
            </span>
          )}
          <span className="text-xs font-bold text-[var(--muted)]">
            {t('question')} {index + 1} {t('of')} {queue.length}
          </span>
        </div>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-3)]">
        <div className="h-full rounded-full bg-[var(--primary)] transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <section className="surface-raised p-5 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="chip">{current.type === 'tf' ? 'True / False' : 'MCQ'}</span>
          <DifficultyBadge difficulty={current.difficulty} />
          {current.source && <span className="chip">{current.source}</span>}
        </div>

        <h1 dir="ltr" className="text-left text-lg font-extrabold leading-relaxed sm:text-xl">{current.prompt}</h1>

        <div dir="ltr" className="mt-5 grid gap-2.5 text-left">
          {current.options.map((option, i) => {
            const selectedNow = selected === i
            const correctOption = checked && i === current.answer
            const wrongOption = checked && selectedNow && i !== current.answer
            return (
              <button
                key={i}
                type="button"
                onClick={() => choose(i)}
                disabled={checked}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-start text-sm transition-colors ${
                  correctOption
                    ? 'border-[var(--primary)] bg-[var(--primary-soft)]'
                    : wrongOption
                      ? 'border-[var(--rose)] bg-[var(--rose-soft)]'
                      : selectedNow
                        ? 'border-[var(--primary)] bg-[var(--surface)] ring-2 ring-[var(--primary-soft)]'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-2)]'
                } ${checked ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md text-[0.68rem] font-extrabold ${
                    correctOption
                      ? 'bg-[var(--primary)] text-[var(--primary-ink)]'
                      : wrongOption
                        ? 'bg-[var(--rose)] text-white'
                        : 'bg-[var(--surface-3)] text-[var(--muted)]'
                  }`}
                >
                  {correctOption ? <Check size={13} /> : wrongOption ? <X size={13} /> : String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1 leading-6">
                  {current.type === 'tf' ? t(i === 0 ? 'trueLabel' : 'falseLabel') : option}
                </span>
              </button>
            )
          })}
        </div>

        {current.hintAr && !checked && (
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--amber)]"
            >
              <Lightbulb size={14} />
              {showHint ? t('hideHint') : t('showHint')}
            </button>
            {showHint && (
              <div dir="rtl" className="animate-pop mt-2 rounded-xl border border-[var(--amber-border)] bg-[var(--amber-soft)] p-3 text-sm leading-7 text-[var(--text-2)]">
                {current.hintAr}
              </div>
            )}
          </div>
        )}

        {checked && (
          <div
            className={`animate-pop mt-4 rounded-xl border p-4 ${
              isCorrect
                ? 'border-[var(--primary-border)] bg-[var(--primary-soft)]'
                : 'border-[var(--rose-border)] bg-[var(--rose-soft)]'
            }`}
          >
            <div className={`flex items-center gap-2 text-sm font-extrabold ${isCorrect ? 'text-[var(--primary)]' : 'text-[var(--rose)]'}`}>
              {isCorrect ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
              {isCorrect ? t('correct') : t('incorrect')}
            </div>
            <p dir="ltr" className="mt-1.5 text-left text-sm leading-7 text-[var(--text-2)]">{current.explanation}</p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <span className="hidden text-[0.68rem] text-[var(--muted)] sm:block">{t('keyboardHint')}</span>
          <button
            type="button"
            onClick={primaryAction}
            disabled={selected === null}
            className={`btn ms-auto ${mode === 'practice' && !checked ? 'btn-primary' : 'btn-primary'} ${
              selected === null ? 'cursor-not-allowed opacity-50' : ''
            }`}
          >
            {mode === 'practice' && !checked ? (
              <>
                {t('submit')}
                <Check size={15} />
              </>
            ) : index >= queue.length - 1 ? (
              <>
                {t('finish')}
                <Trophy size={15} />
              </>
            ) : (
              <>
                {t('next')}
                <ArrowRight size={15} className="flip-x" />
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  )
}
