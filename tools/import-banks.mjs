import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const cache = `${root}/tools/bank-cache`
const read = (name) => JSON.parse(fs.readFileSync(`${cache}/${name}.json`, 'utf8'))

const prolog = read('prolog')
const mp = read('mp')
const la = read('la')
const ds125 = read('ds125')
const ds247 = read('ds247')
const ds85 = read('ds85')
/**
 * Parse the solved Arabic/English 103-question QA bank.
 * The PDF uses bidi marks and switches between "English — (a) Arabic"
 * and "(a) Arabic — English" layouts, so we strip directional marks and
 * pull the Latin runs out of each option.
 */
function parseQa103(path) {
  const strip = (s) =>
    s
      .replace(/[\u202a-\u202e\u200e\u200f\u2066-\u2069\u061c\ufeff]/g, '')
      .replace(/\u00a0/g, ' ')
  const latinOf = (s) => {
    const runs = strip(s).match(/[A-Za-z][A-Za-z0-9 ,.'’()\-–—/:%?!&+=<>*]*/g)
    if (!runs) return ''
    return runs
      .map((r) => r.trim())
      .filter((r) => r.length > 1)
      .join(' ')
      .replace(/\s+/g, ' ')
      .replace(/[\s—–-]*[)\u0029]\s*[a-d]\s*[(\u0028]\s*$/i, '')
      .replace(/[\s—–-]*[(\u0028]\s*\)\s*[a-d]\s*$/i, '')
      .replace(/[\s—–-]*\b[a-d]\s*[(\u0028]\s*$/i, '')
      .replace(/^\s*[a-d]\s*[(\u0028]\s*/i, '')
      .replace(/[–—:;,.]+$/, '')
      .replace(/^[–—:;,.]+/, '')
      .trim()
  }
  const optionIndex = (line) => {
    const t = strip(line)
    const m =
      t.match(/\(\s*\)\s*([a-d])\b/i) ||
      t.match(/\b([a-d])\s*\(\s*$/i) ||
      t.match(/[(\u0028]\s*([a-d])\s*[)\u0029]/i) ||
      t.match(/[)\u0029]\s*([a-d])\s*[(\u0028]/i) ||
      t.match(/[(\u0028]\s*([a-d])\s*[(\u0028]/i)
    return m ? 'abcd'.indexOf(m[1].toLowerCase()) : -1
  }

  const qs = []
  let cur = null
  let inExplanation = false
  const finish = () => {
    if (!cur) return
    const opts = cur.options.map((o) => o.trim()).filter(Boolean)
    if (opts.length === 4 && cur.answer >= 0 && new Set(opts.map((o) => o.toLowerCase())).size === 4) {
      let prompt = cur.prompt.replace(/\s+/g, ' ').replace(/\s+([?.!,])/g, '$1').trim()
      // Bidi extraction moves the closing paren after the question mark.
      prompt = prompt.replace(/\(([^()?]{1,45})\?$/, '($1)?')
      prompt = prompt.replace(/\?{2,}$/, '?')
      if (!/[?.!]$/.test(prompt)) prompt += '?'
      qs.push({ num: cur.num, prompt, options: opts, answer: cur.answer })
    }
    cur = null
    inExplanation = false
  }

  for (const raw of fs.readFileSync(path, 'utf8').split(/\r?\n/)) {
    const line = strip(raw).trim()
    if (!line) continue
    const qm = line.match(/Question\s+(\d{1,3})\s*:\s*(.+)/i)
    if (qm) {
      finish()
      cur = { num: Number(qm[1]), prompt: qm[2].trim(), options: [], answer: -1 }
      continue
    }
    if (!cur) continue
    if (/مفتاح\s*الحل|البصمجة/.test(line)) {
      inExplanation = true
      continue
    }
    if (inExplanation) continue
    if (/الترجمة/.test(line) || /^■|^━|^···/.test(line)) continue

    const idx = optionIndex(line)
    const hasAnswerMark = /✔|الصحيحة/.test(line)
    const english = latinOf(line)

    if (idx >= 0) {
      if (idx === cur.options.length) {
        cur.options.push(english)
        if (hasAnswerMark) cur.answer = idx
      }
      continue
    }
    if (hasAnswerMark) {
      const last = cur.options.length - 1
      if (last >= 0) {
        cur.answer = last
        if (english) cur.options[last] = `${cur.options[last]} ${english}`.trim()
      }
      continue
    }
    if (english) {
      if (cur.options.length) {
        const last = cur.options.length - 1
        cur.options[last] = `${cur.options[last]} ${english}`.trim()
      } else {
        cur.prompt += ' ' + english
      }
    }
  }
  finish()
  return qs
}

const qa103 = parseQa103(
  process.argv[3] ||
    'content/raw/QA&AC/Exmas/حل ال103 سؤال ضبط وتوكيد الجودة مع شرح الاجابه الصحيحه 1.1.pdf.txt',
)

// ---------- helpers ----------
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff ]/g, ' ')
    .replace(/\b(the|a|an|of|in|to|is|are|which|what|following|statement|true|false)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const tokens = (s) => new Set(norm(s).split(' ').filter(Boolean))

function similarity(a, b) {
  if (!a || !b) return 0
  if (a === b) return 1
  const ta = tokens(a)
  const tb = tokens(b)
  let inter = 0
  for (const t of ta) if (tb.has(t)) inter++
  const j = inter / (ta.size + tb.size - inter)
  const contain = a.includes(b) || b.includes(a) ? 0.9 : 0
  return Math.max(j, contain)
}

// Bundle the app data *without* the generated bank file so re-running the
// importer stays idempotent: the bank is compared against the base chapters
// plus hand-written extras only.
const baseEntry = `${root}/src/data/.__bank-base.ts`
fs.writeFileSync(
  baseEntry,
  `import { database } from './database'
import { dataStructureLectures } from './data-structure-lectures'
import { linearAlgebra } from './linear-algebra'
import { logicalProgramming } from './logical-programming'
import { microprocessor } from './microprocessor'
import { qaAc } from './qa-ac'
import { web } from './web'
import { extraQuestions } from './extra-questions'

const subjects = [
  database,
  dataStructureLectures,
  linearAlgebra,
  logicalProgramming,
  microprocessor,
  qaAc,
  web,
].map((subject) => ({
  ...subject,
  chapters: subject.chapters.map((chapter) => {
    const key = \`\${subject.id}/\${chapter.id}\`
    const extra = extraQuestions[key]
    return extra ? { ...chapter, questions: [...chapter.questions, ...extra] } : chapter
  }),
}))

export { subjects }
`,
)
try {
  execFileSync(
    'npx',
    [
      'esbuild',
      baseEntry,
      '--bundle',
      '--format=esm',
      `--outfile=${cache}/subjects.mjs`,
      '--log-level=error',
    ],
    { cwd: root, stdio: 'inherit' },
  )
} finally {
  fs.rmSync(baseEntry, { force: true })
}
const mod = await import(`${pathToFileURL(`${cache}/subjects.mjs`).href}?t=${Date.now()}`)

const existingBySubject = {}
for (const s of mod.subjects) {
  existingBySubject[s.id] = []
  for (const c of s.chapters) for (const q of c.questions) existingBySubject[s.id].push(q.prompt)
}

// ---------- chapter classifiers ----------
const DS_MAP = {
  1: 'overview',
  2: 'pointers',
  3: 'linked-lists',
  4: 'stacks',
  5: 'queue',
}

function classifyDs(prompt) {
  const p = prompt.toLowerCase()
  if (/\b(graph|vertex|edge|adjacency|dfs|bfs)\b/.test(p)) return 'graphs'
  if (/\bbst\b|binary search tree/.test(p)) return 'bst'
  if (/\btree|leaf|inorder|preorder|postorder|height of/.test(p)) return 'trees'
  if (/\bqueue|enqueue|dequeue|fifo|circular/.test(p)) return 'queue'
  if (/\bstack|push|pop|lifo|postfix|prefix|infix|recursion/.test(p)) return 'stacks'
  if (/\blinked list|node|head|traverse.*list|null pointer/.test(p)) return 'linked-lists'
  if (/\bpointer|address|reference|dereference|indirection/.test(p)) return 'pointers'
  return 'overview'
}

function classifyMp(prompt) {
  const p = prompt.toLowerCase()
  if (/\b(number system|binary|octal|hex|hexadecimal|decimal|bcd|ascii|unsigned|signed|two'?s complement|1'?s complement|sign[- ]magnitude|range of)\b/.test(p)) return 'c1'
  if (/\b(addressing|mov\s|direct|indirect|based|indexed|immediate|db\b|dw\b|dd\b|assume|segment|lea\b|offset|procedure|call\b|ret\b|int\b|interrupt|assembly directive)\b/.test(p)) return 'c3'
  if (/\b(register|ax\b|bx\b|cx\b|dx\b|sp\b|bp\b|si\b|di\b|cs\b|ds\b|ss\b|es\b|ip\b|flag|physical address|8086|architecture|biu|eu\b|stack pointer)\b/.test(p)) return 'c2'
  return 'c4'
}

function classifyLa(prompt, n, isTf) {
  if (!isTf) return n <= 10 ? 'c1' : n <= 20 ? 'c2' : 'c3'
  const p = prompt.toLowerCase()
  if (/\bdeterminant|det\(|triangular|cofactor|row swap|swapping|singular|invertible\b/.test(p)) return 'c3'
  if (/\bmatrix|matrices|inverse|subspace|rank|nullity|null space|column space|row space|basis|transpose|symmetric|product\b/.test(p)) return 'c2'
  return 'c1'
}

function classifyQa(prompt) {
  const p = prompt.toLowerCase()
  const scores = { c1: 0, c2: 0, c3: 0, c4: 0 }
  const add = (c, words) => {
    for (const w of words) if (p.includes(w)) scores[c]++
  }
  add('c1', ['qa', 'qc', 'quality assurance', 'quality control', 'verification', 'validation', 'testing', 'black-box', 'white-box', 'defect', 'bug', 'test case', 'regression', 'unit test', 'integration test', 'acceptance', 'static', 'dynamic testing'])
  add('c2', ['pareto', 'fishbone', 'ishikawa', 'control chart', 'histogram', 'scatter', 'check sheet', 'flow chart', 'spc', 'statistical process', 'cpk', 'cp ', 'sampling', 'aql', 'ltpd', 'variation', 'cost of quality', 'appraisal', 'prevention cost'])
  add('c3', ['lean', 'six sigma', 'dmaic', 'dmadv', 'kaizen', '5s', 'kanban', 'just-in-time', 'jit', 'poka', 'value stream', 'benchmarking', 'pdca', 'continuous improvement', 'waste', 'downtime'])
  add('c4', ['tqm', 'total quality management', 'deming', 'juran', 'crosby', 'taguchi', 'feigenbaum', 'shewhart', 'iso 9001', 'iso 9000', 'quality guru', 'quality culture', 'empowerment', 'quality circle'])
  let best = 'c1'
  for (const c of ['c2', 'c3', 'c4']) if (scores[c] > scores[best]) best = c
  return best
}

// ---------- DS answers ----------
const TF85_KEY = [
  // Overview 1-35 (0=true, 1=false)
  1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1,
  // Pointers 36-40
  0, 1, 0, 1, 0,
  // Linked lists 41-58
  1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0,
  // Stacks 59-75
  1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0,
  // Queue 76-85
  1, 0, 0, 0, 0, 1, 1, 0, 0, 0,
]

const DS85_CHAPTER = {
  'Overview in Data Structures': 'overview',
  Pointers: 'pointers',
  'Linked Lists': 'linked-lists',
  Stacks: 'stacks',
  Queue: 'queue',
}

// ---------- build candidate list ----------
const candidates = []
const push = (subject, chapter, type, prompt, options, answer, explanation, source) => {
  if (!prompt || answer < 0) return
  if (type === 'mcq' && (!options || options.length !== 4 || options.some((o) => !o))) return
  candidates.push({ subject, chapter, type, prompt: prompt.trim(), options, answer, explanation, source })
}

// Prolog
for (const q of prolog.mcq) {
  push('logical-programming', `c${q.chapter}`, 'mcq', q.prompt, q.options, q.answer,
    `The correct answer is **${q.options[q.answer]}**.`, 'Prolog_Solved')
}
for (const q of prolog.tf) {
  push('logical-programming', `c${q.chapter}`, 'tf', q.prompt, ['True', 'False'], q.answer,
    q.explanation ? `**${q.answer === 0 ? 'True' : 'False'}.** ${q.explanation}` : `This statement is **${q.answer === 0 ? 'True' : 'False'}**.`, 'Prolog_Solved')
}

// Microprocessor
for (const q of mp) {
  const ch = classifyMp(q.prompt)
  push('microprocessor', ch, 'mcq', q.prompt, q.options, q.answer,
    `The correct answer is **${q.options[q.answer]}**.`, 'Microprocessor_Final_MCQ_105')
}

// Linear Algebra
for (const q of la.mcq) {
  const ch = classifyLa(q.prompt, q.num, false)
  push('linear-algebra', ch, 'mcq', q.prompt, q.options, q.answer,
    q.explanation || `The correct answer is **${q.options[q.answer]}**.`, 'LA_Question_Bank')
}
for (const q of la.tf) {
  const ch = classifyLa(q.prompt, q.num, true)
  push('linear-algebra', ch, 'tf', q.prompt, ['True', 'False'], q.answer,
    `This statement is **${q.answer === 0 ? 'True' : 'False'}**.`, 'LA_Question_Bank')
}

// DS solved 145: map chapter by matching the 247 bank
const ds247Map = new Map(ds247.map((q) => [norm(q.prompt), q.chapter]))
for (const q of ds125.qs) {
  const chNum = ds247Map.get(norm(q.prompt))
  const ch = chNum ? DS_MAP[chNum] : classifyDs(q.prompt)
  push('data-structure', ch, 'mcq', q.prompt, q.options, q.answer,
    `The correct answer is **${q.options[q.answer]}**.`, 'DS_Review_145')
}

// DS 85 T/F
ds85.forEach((q, i) => {
  const answer = TF85_KEY[i]
  if (answer === undefined) return
  const ch = DS85_CHAPTER[q.chapter] || 'overview'
  push('data-structure', ch, 'tf', q.prompt, ['True', 'False'], answer,
    `This statement is **${answer === 0 ? 'True' : 'False'}**.`, 'DS_TF_85')
})

// QA 83 is questions-only: the trailing A/B/C/D is a set tag, not an answer.

// QA solved 103 bank (English text recovered from the bilingual PDF).
for (const q of qa103) {
  const ch = classifyQa(q.prompt)
  push('qa-ac', ch, 'mcq', q.prompt, q.options, q.answer,
    `The correct answer is **${q.options[q.answer]}**.`, 'QA_Solved_103')
}

// ---------- dedupe ----------
const seen = {}
const kept = []
let dropped = 0
for (const c of candidates) {
  const key = c.subject
  if (!seen[key]) seen[key] = [...existingBySubject[key]]
  const n = norm(c.prompt)
  let dup = false
  for (const old of seen[key]) {
    if (similarity(n, norm(old)) >= 0.82) { dup = true; break }
  }
  if (dup) { dropped++; continue }
  seen[key].push(c.prompt)
  kept.push(c)
}

// ---------- generate TS ----------
const byKey = {}
for (const c of kept) {
  const k = `${c.subject}/${c.chapter}`
  ;(byKey[k] ||= []).push(c)
}

const esc = (s) => JSON.stringify(s)
let out = `import type { Question } from '../types'\n\n`
out += `function mcq(id: string, prompt: string, options: string[], answer: number, explanation: string): Question {\n`
out += `  return { id, type: 'mcq', prompt, options, answer, explanation, difficulty: 'medium' }\n}\n\n`
out += `function tf(id: string, prompt: string, answer: number, explanation: string): Question {\n`
out += `  return { id, type: 'tf', prompt, options: ['True', 'False'], answer, explanation, difficulty: 'easy' }\n}\n\n`
out += `/** Question-bank imports from the course PDFs. Generated by tools/import-banks.mjs. */\n`
out += `export const bankQuestions: Record<string, Question[]> = {\n`
const subjectPrefix = {
  'logical-programming': 'lp',
  microprocessor: 'mp',
  'linear-algebra': 'la',
  'data-structure': 'ds',
  'qa-ac': 'qa',
}
for (const key of Object.keys(byKey).sort()) {
  const [subject, chapter] = key.split('/')
  const prefix = subjectPrefix[subject] || subject
  out += `  ${esc(key)}: [\n`
  byKey[key].forEach((q, i) => {
    const id = `${prefix}-${chapter}-bnk${String(i + 1).padStart(3, '0')}`
    if (q.type === 'tf') {
      out += `    tf(${esc(id)}, ${esc(q.prompt)}, ${q.answer}, ${esc(q.explanation)}),\n`
    } else {
      out += `    mcq(${esc(id)}, ${esc(q.prompt)}, ${esc(q.options)}, ${q.answer}, ${esc(q.explanation)}),\n`
    }
  })
  out += `  ],\n`
}
out += `}\n`

fs.writeFileSync(`${root}/src/data/bank-questions.ts`, out)

const totals = {}
for (const c of kept) totals[c.subject] = (totals[c.subject] || 0) + 1
console.log('candidates', candidates.length, 'kept', kept.length, 'dropped', dropped)
console.log('by subject', totals)
const byChapter = {}
for (const c of kept) byChapter[`${c.subject}/${c.chapter}`] = (byChapter[`${c.subject}/${c.chapter}`] || 0) + 1
console.log(byChapter)
