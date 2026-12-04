import { HashRouter, Link, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './lib/theme'
import { I18nProvider, useI18n } from './i18n'
import { ProgressProvider } from './lib/progress'
import { Layout } from './components/Layout'
import { EmptyState } from './components/ui'
import { Home } from './pages/Home'
import { SubjectsPage } from './pages/SubjectsPage'
import { SubjectPage } from './pages/SubjectPage'
import { ChapterPage } from './pages/ChapterPage'
import { QuizPage } from './pages/QuizPage'
import { FlashcardsPage } from './pages/FlashcardsPage'
import { ToolsPage } from './pages/ToolsPage'
import { SearchPage } from './pages/SearchPage'
import { ProgressPage } from './pages/ProgressPage'

function NotFound() {
  const { t } = useI18n()
  return (
    <EmptyState
      title={t('notFound')}
      body={t('notFoundDesc')}
      action={
        <Link to="/" className="btn btn-primary">
          {t('backHome')}
        </Link>
      }
    />
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <ProgressProvider>
          <HashRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="subjects" element={<SubjectsPage />} />
                <Route path="subject/:subjectId" element={<SubjectPage />} />
                <Route path="subject/:subjectId/chapter/:chapterId" element={<ChapterPage />} />
                <Route path="subject/:subjectId/quiz" element={<QuizPage />} />
                <Route path="subject/:subjectId/chapter/:chapterId/quiz" element={<QuizPage />} />
                <Route path="subject/:subjectId/flashcards" element={<FlashcardsPage />} />
                <Route path="subject/:subjectId/chapter/:chapterId/flashcards" element={<FlashcardsPage />} />
                <Route path="tools" element={<ToolsPage />} />
                <Route path="search" element={<SearchPage />} />
                <Route path="progress" element={<ProgressPage />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </HashRouter>
        </ProgressProvider>
      </I18nProvider>
    </ThemeProvider>
  )
}
