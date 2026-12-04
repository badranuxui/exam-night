import { useState, type ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  Binary,
  Brain,
  Cpu,
  Database,
  Globe,
  Lightbulb,
  ShieldCheck,
  Sigma,
  type LucideIcon,
} from 'lucide-react'
import type { ArabicHint, Difficulty } from '../types'
import { useI18n } from '../i18n'

const iconMap: Record<string, LucideIcon> = {
  database: Database,
  binary: Binary,
  sigma: Sigma,
  brain: Brain,
  cpu: Cpu,
  'shield-check': ShieldCheck,
  globe: Globe,
}

export function SubjectIcon({
  name,
  size = 20,
  className,
}: {
  name: string
  size?: number
  className?: string
}) {
  const Cmp = iconMap[name] ?? Database
  return <Cmp size={size} className={className} strokeWidth={1.9} />
}

export function ProgressRing({
  value,
  size = 52,
  stroke = 5,
  color = 'var(--primary)',
  label,
}: {
  value: number
  size?: number
  stroke?: number
  color?: string
  label?: ReactNode
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (clamped / 100) * c}
          style={{ transition: 'stroke-dashoffset 500ms ease' }}
        />
      </svg>
      <span className="absolute text-[0.68rem] font-bold" style={{ color }}>
        {label ?? `${Math.round(clamped)}%`}
      </span>
    </div>
  )
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const { t } = useI18n()
  const cls =
    difficulty === 'easy' ? 'chip-primary' : difficulty === 'medium' ? 'chip-amber' : 'chip-rose'
  return <span className={`chip ${cls}`}>{t(difficulty)}</span>
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && (
          <div className="mb-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[var(--primary)]">
            {eyebrow}
          </div>
        )}
        <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2>
        {subtitle && <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Markdown({
  children,
  dir = 'ltr',
  className = '',
}: {
  children: string
  dir?: 'ltr' | 'rtl'
  className?: string
}) {
  return (
    <div className={`study-prose ${className}`} dir={dir}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  )
}

export function ArabicHints({ hints }: { hints: ArabicHint[] }) {
  const { t } = useI18n()
  const [open, setOpen] = useState<number | null>(null)
  if (!hints.length) return null
  return (
    <div className="space-y-2">
      {hints.map((hint, i) => {
        const isOpen = open === i
        return (
          <div key={hint.title} className="overflow-hidden rounded-xl border border-[var(--amber-border)] bg-[var(--amber-soft)]">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-start"
            >
              <span className="flex items-center gap-2 text-sm font-bold text-[var(--amber)]">
                <Lightbulb size={16} />
                {hint.title}
              </span>
              <span className="text-xs font-semibold text-[var(--amber)]">
                {isOpen ? t('hideHint') : t('showHint')}
              </span>
            </button>
            {isOpen && (
              <div dir="rtl" className="animate-pop border-t border-[var(--amber-border)] px-4 py-3 text-sm leading-7 text-[var(--text-2)]">
                {hint.body}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon?: ReactNode
  title: string
  body?: string
  action?: ReactNode
}) {
  return (
    <div className="surface flex flex-col items-center justify-center px-6 py-12 text-center">
      {icon && <div className="mb-3 text-[var(--muted)]">{icon}</div>}
      <h3 className="text-base font-bold">{title}</h3>
      {body && <p className="mt-1 max-w-md text-sm text-[var(--muted)]">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export function StatPill({ label, value, accent }: { label: string; value: string | number; accent?: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-lg font-extrabold leading-none" style={accent ? { color: accent } : undefined}>
        {value}
      </span>
      <span className="mt-1 text-[0.7rem] font-semibold uppercase tracking-wide text-[var(--muted)]">{label}</span>
    </div>
  )
}
