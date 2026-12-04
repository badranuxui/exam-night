import { useEffect, useMemo, useState } from 'react'
import { ArrowRightLeft, Calculator, Clock, Hash, Pause, Play, RotateCcw, Table2 } from 'lucide-react'
import { useI18n } from '../i18n'

/* ============================================================
   Helpers
   ============================================================ */
function fmt(n: number): string {
  if (!Number.isFinite(n)) return '—'
  const r = Math.round(n * 10000) / 10000
  return Object.is(r, -0) ? '0' : String(r)
}

function det(m: number[][]): number {
  const n = m.length
  if (n === 1) return m[0][0]
  if (n === 2) return m[0][0] * m[1][1] - m[0][1] * m[1][0]
  let d = 0
  for (let j = 0; j < n; j++) {
    const minor = m.slice(1).map((row) => row.filter((_, c) => c !== j))
    d += (j % 2 ? -1 : 1) * m[0][j] * det(minor)
  }
  return d
}

function cofactor(m: number[][], row: number, col: number): number {
  const minor = m.filter((_, i) => i !== row).map((r) => r.filter((_, j) => j !== col))
  return ((row + col) % 2 ? -1 : 1) * det(minor)
}

function inverse(m: number[][]): number[][] | null {
  const d = det(m)
  if (Math.abs(d) < 1e-9) return null
  const n = m.length
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => cofactor(m, j, i) / d),
  )
}

/* ============================================================
   Matrix calculator
   ============================================================ */
export function MatrixTool() {
  const { t } = useI18n()
  const [size, setSize] = useState(2)
  const [values, setValues] = useState<string[][]>(() => [
    ['1', '2'],
    ['3', '4'],
  ])

  useEffect(() => {
    setValues(
      Array.from({ length: size }, (_, i) =>
        Array.from({ length: size }, (_, j) => (i === j ? '1' : '0')),
      ),
    )
  }, [size])

  const nums = useMemo(() => values.map((row) => row.map((v) => Number(v) || 0)), [values])
  const d = det(nums)
  const inv = inverse(nums)

  function update(i: number, j: number, value: string) {
    setValues((prev) => prev.map((row, ri) => row.map((cell, ci) => (ri === i && ci === j ? value : cell))))
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-[var(--muted)]">{t('matrixSize')}</span>
        {[2, 3].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setSize(n)}
            className={`btn px-3 py-1.5 text-xs ${size === n ? 'btn-primary' : 'btn-ghost'}`}
          >
            {n}×{n}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-2 text-xs font-bold text-[var(--muted)]">{t('value')}</div>
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
          >
            {values.map((row, i) =>
              row.map((cell, j) => (
                <input
                  key={`${i}-${j}`}
                  value={cell}
                  onChange={(e) => update(i, j, e.target.value)}
                  inputMode="decimal"
                  dir="ltr"
                  className="input text-center font-mono"
                  aria-label={`a${i + 1}${j + 1}`}
                />
              )),
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
            <div className="text-[0.66rem] font-bold uppercase tracking-wide text-[var(--muted)]">
              {t('determinant')}
            </div>
            <div className="mt-1 font-mono text-xl font-extrabold" dir="ltr">
              {fmt(d)}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-3">
            <div className="mb-1 text-[0.66rem] font-bold uppercase tracking-wide text-[var(--muted)]">
              {t('inverse')}
            </div>
            {inv ? (
              <div
                className="grid gap-1 font-mono text-sm"
                style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
                dir="ltr"
              >
                {inv.flatMap((row, i) =>
                  row.map((v, j) => (
                    <span key={`${i}-${j}`} className="rounded-md bg-[var(--surface)] px-2 py-1 text-center">
                      {fmt(v)}
                    </span>
                  )),
                )}
              </div>
            ) : (
              <div className="text-sm text-[var(--rose)]">{t('notInvertible')}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   Base converter
   ============================================================ */
const BASE_PATTERNS: Record<number, RegExp> = {
  2: /^-?[01]+$/,
  8: /^-?[0-7]+$/,
  10: /^-?\d+$/,
  16: /^-?[0-9A-Fa-f]+$/,
}

export function BaseTool() {
  const { t } = useI18n()
  const [value, setValue] = useState('10')
  const [from, setFrom] = useState(10)
  const bases = [2, 8, 10, 16]

  const parsed = useMemo(() => {
    const clean = value.trim()
    if (!clean || !BASE_PATTERNS[from].test(clean)) return null
    return parseInt(clean, from)
  }, [value, from])

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
        <label className="block">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">{t('value')}</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            dir="ltr"
            className="input font-mono"
            placeholder="1010"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">{t('from')}</span>
          <select value={from} onChange={(e) => setFrom(Number(e.target.value))} className="input">
            {bases.map((b) => (
              <option key={b} value={b}>
                Base {b}
              </option>
            ))}
          </select>
        </label>
      </div>

      {parsed === null ? (
        <div className="rounded-xl border border-[var(--rose-border)] bg-[var(--rose-soft)] p-3 text-sm text-[var(--rose)]">
          {t('value')}: {value || '—'} — invalid for base {from}
        </div>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2">
          {bases.map((b) => (
            <div key={b} className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2">
              <span className="text-xs font-bold text-[var(--muted)]">Base {b}</span>
              <span className="font-mono text-sm font-extrabold" dir="ltr">
                {parsed.toString(b).toUpperCase()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* ============================================================
   Physical address (8086)
   ============================================================ */
export function AddressTool() {
  const { t } = useI18n()
  const [segment, setSegment] = useState('1234')
  const [offset, setOffset] = useState('0010')

  const valid = /^[0-9A-Fa-f]{1,4}$/.test(segment.trim()) && /^[0-9A-Fa-f]{1,4}$/.test(offset.trim())
  const seg = parseInt(segment || '0', 16)
  const off = parseInt(offset || '0', 16)
  const physical = (seg * 16 + off) & 0xfffff

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">{t('segment')} (hex)</span>
          <input value={segment} onChange={(e) => setSegment(e.target.value)} dir="ltr" className="input font-mono" placeholder="1234" />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-bold text-[var(--muted)]">{t('offset')} (hex)</span>
          <input value={offset} onChange={(e) => setOffset(e.target.value)} dir="ltr" className="input font-mono" placeholder="0010" />
        </label>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
        <div className="text-[0.66rem] font-bold uppercase tracking-wide text-[var(--muted)]">
          {t('physical')}
        </div>
        {valid ? (
          <>
            <div className="mt-1 font-mono text-2xl font-extrabold text-[var(--primary)]" dir="ltr">
              0x{physical.toString(16).toUpperCase().padStart(5, '0')}
            </div>
            <div className="mt-1 font-mono text-xs text-[var(--muted)]" dir="ltr">
              ({segment} × 10h) + {offset} = {physical.toString(16).toUpperCase()}h = {physical}
            </div>
          </>
        ) : (
          <div className="mt-1 text-sm text-[var(--rose)]">Use 1–4 hex digits for segment and offset.</div>
        )}
      </div>
    </div>
  )
}

/* ============================================================
   Truth table
   ============================================================ */
type Gate = 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND' | 'NOR'

function evalGate(gate: Gate, a: number, b: number): number {
  switch (gate) {
    case 'AND':
      return a & b
    case 'OR':
      return a | b
    case 'NOT':
      return a ? 0 : 1
    case 'XOR':
      return a ^ b
    case 'NAND':
      return (a & b) ? 0 : 1
    case 'NOR':
      return (a | b) ? 0 : 1
  }
}

export function TruthTool() {
  const [gate, setGate] = useState<Gate>('AND')
  const [a, setA] = useState(0)
  const [b, setB] = useState(1)

  const gates: Gate[] = ['AND', 'OR', 'NOT', 'XOR', 'NAND', 'NOR']
  const rows = gate === 'NOT' ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]]
  const result = evalGate(gate, a, gate === 'NOT' ? 0 : b)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {gates.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGate(g)}
            className={`btn px-3 py-1.5 text-xs ${gate === g ? 'btn-primary' : 'btn-ghost'}`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div>
          <div className="mb-1 text-xs font-bold text-[var(--muted)]">A</div>
          <div className="flex gap-1">
            {[0, 1].map((v) => (
              <button key={v} type="button" onClick={() => setA(v)} className={`btn px-4 py-1.5 font-mono ${a === v ? 'btn-primary' : 'btn-ghost'}`}>
                {v}
              </button>
            ))}
          </div>
        </div>
        {gate !== 'NOT' && (
          <div>
            <div className="mb-1 text-xs font-bold text-[var(--muted)]">B</div>
            <div className="flex gap-1">
              {[0, 1].map((v) => (
                <button key={v} type="button" onClick={() => setB(v)} className={`btn px-4 py-1.5 font-mono ${b === v ? 'btn-primary' : 'btn-ghost'}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="rounded-xl border border-[var(--primary-border)] bg-[var(--primary-soft)] px-4 py-2">
          <div className="text-[0.62rem] font-bold uppercase tracking-wide text-[var(--primary)]">Output</div>
          <div className="font-mono text-2xl font-extrabold text-[var(--primary)]">{result}</div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[var(--border)]">
        <table className="w-full text-sm">
          <thead className="bg-[var(--surface-2)] text-[0.66rem] uppercase tracking-wide text-[var(--muted)]">
            <tr>
              <th className="px-3 py-2 text-start">A</th>
              {gate !== 'NOT' && <th className="px-3 py-2 text-start">B</th>}
              <th className="px-3 py-2 text-start">{gate}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] font-mono">
            {rows.map((row, i) => (
              <tr key={i}>
                <td className="px-3 py-2">{row[0]}</td>
                {gate !== 'NOT' && <td className="px-3 py-2">{row[1]}</td>}
                <td className="px-3 py-2 font-extrabold text-[var(--primary)]">{evalGate(gate, row[0], row[1] ?? 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ============================================================
   Pomodoro
   ============================================================ */
export function PomodoroTool() {
  const { t } = useI18n()
  const [mode, setMode] = useState<'focus' | 'break'>('focus')
  const [seconds, setSeconds] = useState(25 * 60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    if (seconds !== 0) return
    const nextMode = mode === 'focus' ? 'break' : 'focus'
    setMode(nextMode)
    setSeconds(nextMode === 'focus' ? 25 * 60 : 5 * 60)
    setRunning(false)
  }, [seconds, mode])

  function reset() {
    setRunning(false)
    setMode('focus')
    setSeconds(25 * 60)
  }

  const total = mode === 'focus' ? 25 * 60 : 5 * 60
  const pct = ((total - seconds) / total) * 100
  const m = Math.floor(seconds / 60)
  const s = seconds % 60

  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <span className={`chip ${mode === 'focus' ? 'chip-primary' : 'chip-amber'}`}>
        {mode === 'focus' ? t('focus') : t('break')}
      </span>
      <div className="relative grid h-44 w-44 place-items-center rounded-full border-8 border-[var(--surface-3)]">
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 176 176">
          <circle cx="88" cy="88" r="80" fill="none" stroke="var(--primary)" strokeWidth="8" strokeLinecap="round" strokeDasharray={2 * Math.PI * 80} strokeDashoffset={2 * Math.PI * 80 * (1 - pct / 100)} style={{ transition: 'stroke-dashoffset 400ms linear' }} />
        </svg>
        <div className="text-center">
          <div className="font-mono text-4xl font-extrabold tabular-nums" dir="ltr">
            {String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
          </div>
          <div className="mt-1 text-[0.62rem] font-bold uppercase tracking-wide text-[var(--muted)]">
            {mode === 'focus' ? t('focus') : t('break')}
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => setRunning((r) => !r)} className="btn btn-primary">
          {running ? <Pause size={15} /> : <Play size={15} />}
          {running ? t('pause') : t('resume')}
        </button>
        <button type="button" onClick={reset} className="btn btn-ghost">
          <RotateCcw size={15} />
          {t('reset')}
        </button>
      </div>
    </div>
  )
}

export const toolIcons = {
  matrix: Calculator,
  base: Hash,
  address: ArrowRightLeft,
  truth: Table2,
  pomodoro: Clock,
}
