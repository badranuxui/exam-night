import { useEffect, useMemo, useState } from 'react'
import { CalendarDays, Check, Clock, Pencil } from 'lucide-react'
import { useI18n } from '../i18n'

const KEY = 'exam-night:exam-date'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export function ExamCountdown() {
  const { t, lang } = useI18n()
  const [date, setDate] = useState<string>(() => localStorage.getItem(KEY) ?? '')
  const [editing, setEditing] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const target = useMemo(() => (date ? new Date(date).getTime() : 0), [date])
  const diff = target - now
  const passed = target > 0 && diff <= 0

  const parts = useMemo(() => {
    const total = Math.max(0, diff)
    const days = Math.floor(total / 86_400_000)
    const hours = Math.floor((total % 86_400_000) / 3_600_000)
    const minutes = Math.floor((total % 3_600_000) / 60_000)
    const seconds = Math.floor((total % 60_000) / 1000)
    return { days, hours, minutes, seconds }
  }, [diff])

  function save(value: string) {
    setDate(value)
    localStorage.setItem(KEY, value)
    setEditing(false)
  }

  if (!date || editing) {
    return (
      <div className="surface-raised flex flex-col justify-center p-5">
        <div className="mb-2 flex items-center gap-2 text-sm font-bold">
          <CalendarDays size={17} className="text-[var(--primary)]" />
          {t('examSchedule')}
        </div>
        <p className="mb-3 text-xs text-[var(--muted)]">{t('examScheduleDesc')}</p>
        <input
          type="datetime-local"
          defaultValue={date}
          onChange={(e) => save(e.target.value)}
          className="input"
          aria-label={t('examSchedule')}
        />
        <p className="mt-2 text-[0.68rem] text-[var(--muted)]">
          {lang === 'ar' ? 'اختار تاريخ أول امتحان وهيبان العداد.' : 'Pick your first exam date to start the countdown.'}
        </p>
      </div>
    )
  }

  return (
    <div className="surface-raised relative overflow-hidden p-5">
      <div className="pointer-events-none absolute -end-8 -top-8 h-28 w-28 rounded-full bg-[var(--primary-soft)]" />
      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Clock size={16} className="text-[var(--primary)]" />
            {passed ? (lang === 'ar' ? 'يوم الامتحان' : 'Exam day') : t('countdownLabel')}
          </div>
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="grid h-7 w-7 place-items-center rounded-md text-[var(--muted)] hover:bg-[var(--surface-2)]"
            aria-label="Edit exam date"
          >
            <Pencil size={13} />
          </button>
        </div>
        {passed ? (
          <div className="mt-4 flex items-center gap-2 text-lg font-extrabold text-[var(--primary)]">
            <Check size={20} />
            {lang === 'ar' ? 'بالتوفيق!' : 'Good luck!'}
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-4 gap-2 text-center">
            {[
              { v: parts.days, l: t('days') },
              { v: parts.hours, l: t('hours') },
              { v: parts.minutes, l: t('minutes') },
              { v: parts.seconds, l: t('seconds') },
            ].map((p) => (
              <div key={p.l} className="rounded-xl bg-[var(--surface-2)] px-1 py-2">
                <div className="font-mono text-xl font-extrabold tabular-nums text-[var(--text)]">{pad(p.v)}</div>
                <div className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-[var(--muted)]">
                  {p.l}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
