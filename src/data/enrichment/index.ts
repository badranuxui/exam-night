import type { ChapterExtra } from '../../types'
import { databaseExtras } from './database'
import { dataStructureLectureExtras } from './data-structure-lectures'
import { linearAlgebraExtras } from './linear-algebra'
import { logicalProgrammingExtras } from './logical-programming'
import { microprocessorExtras } from './microprocessor'
import { qaAcExtras } from './qa-ac'
import { webExtras } from './web'

/** Extra study material keyed by `subjectId/chapterId`. */
export const chapterExtras: Record<string, ChapterExtra> = {
  ...databaseExtras,
  ...dataStructureLectureExtras,
  ...linearAlgebraExtras,
  ...logicalProgrammingExtras,
  ...microprocessorExtras,
  ...qaAcExtras,
  ...webExtras,
}

export function getChapterExtra(subjectId?: string, chapterId?: string): ChapterExtra | undefined {
  if (!subjectId || !chapterId) return undefined
  return chapterExtras[`${subjectId}/${chapterId}`]
}

export const totalExamples = Object.values(chapterExtras).reduce((n, e) => n + e.examples.length, 0)
