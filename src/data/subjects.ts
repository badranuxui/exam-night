import type { Subject } from '../types'
import { database } from './database'
import { dataStructureLectures } from './data-structure-lectures'
import { linearAlgebra } from './linear-algebra'
import { logicalProgramming } from './logical-programming'
import { microprocessor } from './microprocessor'
import { qaAc } from './qa-ac'
import { web } from './web'
import { extraQuestions } from './extra-questions'

/** Append questions that were scanned from the extra lecture banks. */
function withExtras(subject: Subject): Subject {
  return {
    ...subject,
    chapters: subject.chapters.map((chapter) => {
      const extra = extraQuestions[`${subject.id}/${chapter.id}`]
      return extra ? { ...chapter, questions: [...chapter.questions, ...extra] } : chapter
    }),
  }
}

export const subjects: Subject[] = [
  database,
  dataStructureLectures,
  linearAlgebra,
  logicalProgramming,
  microprocessor,
  qaAc,
  web,
].map(withExtras)

export const readySubjects = subjects.filter((s) => s.status === 'ready')

export function getSubject(id: string | undefined): Subject | undefined {
  return subjects.find((s) => s.id === id)
}

export function getChapter(subjectId: string | undefined, chapterId: string | undefined) {
  const subject = getSubject(subjectId)
  if (!subject) return undefined
  return subject.chapters.find((c) => c.id === chapterId)
}

export function chapterKey(subjectId: string, chapterId: string) {
  return `${subjectId}/${chapterId}`
}

export const allQuestions = subjects.flatMap((s) =>
  s.chapters.flatMap((c) =>
    c.questions.map((q) => ({ ...q, subjectId: s.id, chapterId: c.id, subjectName: s.name })),
  ),
)

export const totalQuestions = subjects.reduce(
  (n, s) => n + s.chapters.reduce((m, c) => m + c.questions.length, 0),
  0,
)

export const totalChapters = subjects.reduce((n, s) => n + s.chapters.length, 0)
