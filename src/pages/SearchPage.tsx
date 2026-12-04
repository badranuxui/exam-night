import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, BookOpen, ListChecks, Search as SearchIcon, Sparkles, Tag } from 'lucide-react'
import { useI18n } from '../i18n'
import { subjects } from '../data/subjects'
import { EmptyState, SectionTitle } from '../components/ui'

type ResultType = 'subject' | 'chapter' | 'term' | 'question' | 'card'

interface Result {
  type: ResultType
  title: string
  detail: string
  to: string
}

export function SearchPage() {
  const { t, lang } = useI18n()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [text, setText] = useState(q)

  useEffect(() => setText(q), [q])

  const results = useMemo<Result[]>(() => {
    const needle = q.trim().toLowerCase()
    if (!needle) return []
    const out: Result[] = []

    for (const s of subjects) {
      const sName = lang === 'ar' ? s.nameAr : s.name
      if (`${s.name} ${s.nameAr} ${s.code} ${s.tagline}`.toLowerCase().includes(needle)) {
        out.push({ type: 'subject', title: sName, detail: s.tagline, to: s.status === 'ready' ? `/subject/${s.id}` : '/subjects' })
      }
      for (const c of s.chapters) {
        const chapterTo = `/subject/${s.id}/chapter/${c.id}`
        if (`${c.title} ${c.subtitle ?? ''}`.toLowerCase().includes(needle)) {
          out.push({ type: 'chapter', title: c.title, detail: s.name, to: chapterTo })
        }
        for (const term of c.keyTerms) {
          if (`${term.term} ${term.definition}`.toLowerCase().includes(needle)) {
            out.push({ type: 'term', title: term.term, detail: term.definition, to: chapterTo })
          }
        }
        for (const question of c.questions) {
          if (question.prompt.toLowerCase().includes(needle)) {
            out.push({ type: 'question', title: question.prompt, detail: `${s.name} · ${c.title}`, to: chapterTo })
          }
        }
        for (const card of c.flashcards) {
          if (`${card.front} ${card.back}`.toLowerCase().includes(needle)) {
            out.push({ type: 'card', title: card.front, detail: card.back, to: `${chapterTo}/flashcards` })
          }
        }
      }
    }
    return out.slice(0, 60)
  }, [q, lang])

  function submit(e: FormEvent) {
    e.preventDefault()
    const value = text.trim()
    setParams(value ? { q: value } : {})
  }

  const typeMeta: Record<ResultType, { label: string; icon: typeof BookOpen }> = {
    subject: { label: t('navSubjects'), icon: BookOpen },
    chapter: { label: t('chapter'), icon: BookOpen },
    term: { label: t('keyTerms'), icon: Tag },
    question: { label: t('questions'), icon: ListChecks },
    card: { label: t('cards'), icon: Sparkles },
  }

  return (
    <div className="space-y-5">
      <SectionTitle title={t('navSearch')} subtitle={t('searchHint')} />

      <form onSubmit={submit} className="surface flex items-center gap-2 p-2">
        <SearchIcon size={18} className="ms-2 shrink-0 text-[var(--muted)]" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm outline-none"
          aria-label={t('navSearch')}
        />
        <button type="submit" className="btn btn-primary">
          {t('navSearch')}
        </button>
      </form>

      {q && (
        <div className="text-xs font-semibold text-[var(--muted)]">
          {t('searchResults')}: <span className="text-[var(--text)]">{results.length}</span> · “{q}”
        </div>
      )}

      {!q ? (
        <EmptyState icon={<SearchIcon size={28} />} title={t('navSearch')} body={t('searchHint')} />
      ) : results.length === 0 ? (
        <EmptyState icon={<SearchIcon size={28} />} title={t('searchNoResults')} />
      ) : (
        <div className="space-y-2">
          {results.map((r, i) => {
            const meta = typeMeta[r.type]
            return (
              <Link key={`${r.type}-${i}`} to={r.to} className="surface card-hover flex items-start gap-3 p-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[var(--surface-2)] text-[var(--muted)]">
                  <meta.icon size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="chip">{meta.label}</span>
                  </div>
                  <div className="mt-1 line-clamp-2 text-sm font-bold">{r.title}</div>
                  <div className="mt-0.5 line-clamp-2 text-xs text-[var(--muted)]">{r.detail}</div>
                </div>
                <ArrowUpRight size={15} className="shrink-0 text-[var(--muted)]" />
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
