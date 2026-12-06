/**
 * Arabic/English content parity test.
 *
 * The Arabic tab must be a complete explanation of the same chapter, not a
 * short recap. For every chapter we compare the English summary with its
 * Arabic summary and require:
 *   - the same number of section headings (## / ### / ####)
 *   - at least the same number of tables
 *   - at least the same number of code fences
 *   - an Arabic word count that is at least 70% of the English one
 *   - every worked example has an Arabic caption and an Arabic solution of at
 *     least 60% of the English solution length.
 *
 * Run: node tools/language-parity-test.mjs
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const tmp = mkdtempSync(join(tmpdir(), 'exam-parity-'))
const npx = existsSync('/usr/bin/npx') ? '/usr/bin/npx' : 'npx'

try {
  execFileSync(
    npx,
    [
      'esbuild',
      'src/data/subjects.ts',
      '--bundle',
      '--format=esm',
      '--outfile=' + join(tmp, 'subjects.mjs'),
      '--log-level=error',
    ],
    { cwd: root, stdio: 'inherit' },
  )
  execFileSync(
    npx,
    [
      'esbuild',
      'src/data/enrichment/index.ts',
      '--bundle',
      '--format=esm',
      '--outfile=' + join(tmp, 'enrichment.mjs'),
      '--log-level=error',
    ],
    { cwd: root, stdio: 'inherit' },
  )

  const { subjects } = await import(pathToFileURL(join(tmp, 'subjects.mjs')).href)
  const { chapterExtras } = await import(pathToFileURL(join(tmp, 'enrichment.mjs')).href)

  const words = (text) => (text || '').trim().split(/\s+/).filter(Boolean).length
  const headings = (text) => ((text || '').match(/^#{2,4}\s+\S/gm) || []).length
  const tableBlocks = (text) =>
    ((text || '').split('\n').reduce((count, line, i, all) => {
      const next = all[i + 1] || ''
      const isHeader = line.trim().startsWith('|')
      const isDivider = /^\s*\|[\s:|-]+\|\s*$/.test(next)
      return isHeader && isDivider ? count + 1 : count
    }, 0))
  const fences = (text) => ((text || '').match(/^```/gm) || []).length

  const failures = []
  const rows = []

  for (const subject of subjects) {
    for (const chapter of subject.chapters) {
      const key = `${subject.id}/${chapter.id}`
      const extra = chapterExtras[key]
      const en = chapter.summary || ''
      const ar = extra?.summaryAr || ''
      const enWords = words(en)
      const arWords = words(ar)
      const ratio = enWords === 0 ? 1 : arWords / enWords
      const reasons = []

      if (!ar.trim()) reasons.push('missing summaryAr')
      if (headings(ar) < headings(en))
        reasons.push(`headings ${headings(ar)} < ${headings(en)}`)
      if (tableBlocks(ar) < tableBlocks(en))
        reasons.push(`tables ${tableBlocks(ar)} < ${tableBlocks(en)}`)
      if (fences(ar) < fences(en)) reasons.push(`code blocks ${fences(ar)} < ${fences(en)}`)
      if (ratio < 0.7) reasons.push(`word ratio ${(ratio * 100).toFixed(0)}% < 70%`)

      for (const [i, example] of (extra?.examples || []).entries()) {
        if (!example.captionAr?.trim()) reasons.push(`example ${i + 1} missing captionAr`)
        const enSolution = words(example.solution)
        const arSolution = words(example.solutionAr)
        if (!example.solutionAr?.trim()) {
          reasons.push(`example ${i + 1} missing solutionAr`)
        } else if (enSolution > 12 && arSolution / enSolution < 0.6) {
          reasons.push(
            `example ${i + 1} solution ratio ${((arSolution / enSolution) * 100).toFixed(0)}% < 60%`,
          )
        }
      }

      rows.push({ key, enWords, arWords, ratio, reasons })
      if (reasons.length) failures.push({ key, reasons })
    }
  }

  rows.sort((a, b) => a.ratio - b.ratio)
  console.log('key'.padEnd(32), 'en', 'ar', 'ratio')
  for (const row of rows) {
    const flag = row.reasons.length ? 'FAIL' : 'ok'
    console.log(
      row.key.padEnd(32),
      String(row.enWords).padStart(4),
      String(row.arWords).padStart(4),
      `${(row.ratio * 100).toFixed(0)}%`.padStart(5),
      flag,
    )
  }

  if (failures.length) {
    console.log(`\n${failures.length} chapter(s) below parity:\n`)
    for (const failure of failures) {
      console.log(`- ${failure.key}: ${failure.reasons.join('; ')}`)
    }
    console.log('\nARABIC PARITY FAILED')
    process.exitCode = 1
  } else {
    console.log('\nALL CHAPTERS AT ARABIC PARITY')
  }
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
