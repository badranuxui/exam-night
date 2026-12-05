export type Lang = 'ar' | 'en'
export type Theme = 'light' | 'dark'
export type Difficulty = 'easy' | 'medium' | 'hard'
export type QuestionType = 'mcq' | 'tf'

export interface Question {
  id: string
  type: QuestionType
  prompt: string
  options: string[]
  /** Index of the correct option. */
  answer: number
  explanation: string
  difficulty: Difficulty
  source?: string
  hintAr?: string
}

export interface Flashcard {
  id: string
  front: string
  back: string
}

export interface KeyTerm {
  term: string
  definition: string
}

export interface Formula {
  label: string
  expr: string
  note?: string
}

export interface ArabicHint {
  title: string
  body: string
}

export interface StudyExample {
  title: string
  kind: 'code' | 'problem'
  /** Code fence language, e.g. cpp, sql, prolog, html, css, js. */
  language?: string
  caption?: string
  captionAr?: string
  code?: string
  /** Markdown solution / walkthrough (English). */
  solution?: string
  /** Markdown solution / walkthrough (Arabic). */
  solutionAr?: string
}

export interface ChapterExtra {
  /** Arabic explanation that keeps the English technical terms. */
  summaryAr: string
  examples: StudyExample[]
}

export interface Chapter {
  id: string
  number: number
  title: string
  subtitle?: string
  /** English markdown summary. */
  summary: string
  keyTerms: KeyTerm[]
  formulas?: Formula[]
  hintsAr: ArabicHint[]
  questions: Question[]
  flashcards: Flashcard[]
}

export interface Resource {
  label: string
  file: string
  kind: 'pdf' | 'code' | 'link'
}

export interface Subject {
  id: string
  name: string
  nameAr: string
  code: string
  tagline: string
  taglineAr: string
  description: string
  descriptionAr?: string
  /** Accent color (hex). */
  color: string
  soft: string
  icon: string
  status: 'ready' | 'soon'
  chapters: Chapter[]
  resources?: Resource[]
}
