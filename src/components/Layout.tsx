import { useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  BookOpen,
  Flame,
  GraduationCap,
  Home,
  Languages,
  Menu,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react'
import { useI18n } from '../i18n'
import { useTheme } from '../lib/theme'
import { useProgress } from '../lib/progress'
import { subjects } from '../data/subjects'
import { SubjectIcon } from './ui'

const navItems = [
  { to: '/', key: 'navHome', icon: Home, end: true },
  { to: '/subjects', key: 'navSubjects', icon: BookOpen },
  { to: '/tools', key: 'navTools', icon: Wrench },
  { to: '/search', key: 'navSearch', icon: Search },
  { to: '/progress', key: 'navProgress', icon: BarChart3 },
]

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang, toggleLang, dir } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const { stats } = useProgress()
  const closed = dir === 'rtl' ? 'translate-x-full' : '-translate-x-full'

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed inset-y-0 start-0 z-50 flex w-[282px] shrink-0 flex-col border-e border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 lg:sticky lg:top-0 lg:z-30 lg:h-svh lg:translate-x-0 ${
          open ? 'translate-x-0' : closed
        }`}
      >
        <div className="flex items-center justify-between px-5 pb-4 pt-5">
          <Link to="/" className="flex items-center gap-3" onClick={onClose}>
            <span
              className="grid h-10 w-10 place-items-center rounded-xl text-white shadow-sm"
              style={{ background: 'linear-gradient(135deg, #0f766e, #0d9488)' }}
            >
              <GraduationCap size={21} />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.95rem] font-extrabold tracking-tight">{t('appName')}</span>
              <span className="block text-[0.68rem] font-medium text-[var(--muted)]">{t('appTagline')}</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-2)] lg:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="space-y-1 px-3">
          {navItems.map(({ to, key, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--primary-soft)] text-[var(--primary)]'
                    : 'text-[var(--text-2)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]'
                }`
              }
            >
              <Icon size={17} strokeWidth={2} />
              {t(key)}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 px-5 pb-2 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
          {t('navSubjects')}
        </div>
        <div className="min-h-0 flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
          {subjects.map((s) => (
            <Link
              key={s.id}
              to={s.status === 'ready' ? `/subject/${s.id}` : '/subjects'}
              onClick={onClose}
              className="group flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-[var(--surface-2)]"
            >
              <span
                className="grid h-7 w-7 shrink-0 place-items-center rounded-lg"
                style={{ background: s.soft, color: s.color }}
              >
                <SubjectIcon name={s.icon} size={15} />
              </span>
              <span className="min-w-0 flex-1 truncate font-semibold text-[var(--text-2)] group-hover:text-[var(--text)]">
                {lang === 'ar' ? s.nameAr : s.name}
              </span>
              {s.status === 'ready' ? (
                <span className="text-[0.62rem] font-bold text-[var(--muted)]">{s.chapters.length}</span>
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]" title={t('soon')} />
              )}
            </Link>
          ))}
        </div>

        <div className="border-t border-[var(--border)] p-3">
          <div className="mb-2 flex items-center gap-2 rounded-xl bg-[var(--surface-2)] px-3 py-2">
            <Flame size={16} className="text-[var(--amber)]" />
            <span className="text-xs font-semibold text-[var(--text-2)]">
              {stats.streak} {t('streak')}
            </span>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={toggleLang} className="btn btn-ghost flex-1 px-2" title={t('language')}>
              <Languages size={15} />
              {lang === 'ar' ? 'EN' : 'ع'}
            </button>
            <button type="button" onClick={toggleTheme} className="btn btn-ghost flex-1 px-2" title={t('theme')}>
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              {theme === 'dark' ? t('light') : t('dark')}
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const { t, lang, toggleLang } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const { stats } = useProgress()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  function submit(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={onMenu}
          className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>

        <form onSubmit={submit} className="relative hidden flex-1 sm:block">
          <Search size={16} className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="input h-10 ps-9 pe-16"
            aria-label={t('navSearch')}
          />
          <kbd className="pointer-events-none absolute end-2.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-1.5 py-0.5 text-[0.62rem] font-bold text-[var(--muted)] md:block">
            /
          </kbd>
        </form>

        <div className="ms-auto flex items-center gap-1.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-[var(--amber-border)] bg-[var(--amber-soft)] px-2.5 py-1 text-[0.7rem] font-bold text-[var(--amber)] sm:flex">
            <Flame size={13} />
            {stats.streak}
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-2)] hover:bg-[var(--surface-2)]"
            aria-label={t('theme')}
            title={t('theme')}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            type="button"
            onClick={toggleLang}
            className="flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-bold text-[var(--text-2)] hover:bg-[var(--surface-2)]"
            aria-label={t('language')}
            title={t('language')}
          >
            <Languages size={15} />
            {lang === 'ar' ? 'EN' : 'ع'}
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const { t } = useI18n()
  return (
    <footer className="mt-8 border-t border-[var(--border)] px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 text-center text-xs text-[var(--muted)] sm:flex-row sm:text-start">
        <span>{t('footer')}</span>
        <span className="font-semibold">{t('footerNote')}</span>
      </div>
    </footer>
  )
}

export function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  return (
    <div className="min-h-svh lg:flex">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setOpen(true)} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
