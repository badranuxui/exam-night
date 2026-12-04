import { Info } from 'lucide-react'
import { useI18n } from '../i18n'
import { subjects, totalChapters, totalQuestions } from '../data/subjects'
import { SubjectCard } from '../components/SubjectCard'
import { SectionTitle } from '../components/ui'

export function SubjectsPage() {
  const { t, lang } = useI18n()
  const ready = subjects.filter((s) => s.status === 'ready').length

  return (
    <div className="space-y-6">
      <SectionTitle
        eyebrow={t('heroKicker')}
        title={t('subjectsTitle')}
        subtitle={t('subjectsSubtitle')}
      />

      <div className="surface flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <Info size={16} className="text-[var(--primary)]" />
          {lang === 'ar'
            ? `${ready} مواد جاهزة من ${subjects.length}. الباقي بيتجهز بنفس الطريقة.`
            : `${ready} of ${subjects.length} subjects are ready. The rest are being prepared with the same treatment.`}
        </div>
        <div className="flex gap-2 text-xs">
          <span className="chip">{totalChapters} {t('chapters')}</span>
          <span className="chip">{totalQuestions} {t('questions')}</span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {subjects.map((s, i) => (
          <SubjectCard key={s.id} subject={s} index={i} />
        ))}
      </div>
    </div>
  )
}
