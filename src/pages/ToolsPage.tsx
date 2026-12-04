import { useState } from 'react'
import { ArrowRightLeft, Calculator, Clock, Hash, Table2, Wrench } from 'lucide-react'
import { useI18n } from '../i18n'
import { AddressTool, BaseTool, MatrixTool, PomodoroTool, TruthTool } from '../components/tools'
import { SectionTitle } from '../components/ui'

type ToolId = 'matrix' | 'base' | 'address' | 'truth' | 'pomodoro'

export function ToolsPage() {
  const { t } = useI18n()
  const [active, setActive] = useState<ToolId>('matrix')

  const tools: { id: ToolId; label: string; desc: string; icon: typeof Calculator }[] = [
    { id: 'matrix', label: t('toolMatrix'), desc: t('toolMatrixDesc'), icon: Calculator },
    { id: 'base', label: t('toolBase'), desc: t('toolBaseDesc'), icon: Hash },
    { id: 'address', label: t('toolAddress'), desc: t('toolAddressDesc'), icon: ArrowRightLeft },
    { id: 'truth', label: t('toolTruth'), desc: t('toolTruthDesc'), icon: Table2 },
    { id: 'pomodoro', label: t('toolPomodoro'), desc: t('toolPomodoroDesc'), icon: Clock },
  ]

  const current = tools.find((tool) => tool.id === active) ?? tools[0]

  return (
    <div className="space-y-6">
      <SectionTitle eyebrow={t('heroKicker')} title={t('toolsTitle')} subtitle={t('toolsSubtitle')} />

      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <aside className="surface h-fit p-2">
          <div className="mb-1 flex items-center gap-2 px-2 py-1.5 text-[0.66rem] font-bold uppercase tracking-wide text-[var(--muted)]">
            <Wrench size={13} />
            {t('tools')}
          </div>
          <div className="space-y-1">
            {tools.map((tool) => {
              const isActive = tool.id === active
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setActive(tool.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm transition-colors ${
                    isActive
                      ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                      : 'text-[var(--text-2)] hover:bg-[var(--surface-2)]'
                  }`}
                >
                  <tool.icon size={16} />
                  <span className="font-semibold">{tool.label}</span>
                </button>
              )
            })}
          </div>
        </aside>

        <section className="surface p-5 sm:p-6">
          <div className="mb-4 border-b border-[var(--border)] pb-3">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <current.icon size={19} className="text-[var(--primary)]" />
              {current.label}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{current.desc}</p>
          </div>

          {active === 'matrix' && <MatrixTool />}
          {active === 'base' && <BaseTool />}
          {active === 'address' && <AddressTool />}
          {active === 'truth' && <TruthTool />}
          {active === 'pomodoro' && <PomodoroTool />}
        </section>
      </div>
    </div>
  )
}
