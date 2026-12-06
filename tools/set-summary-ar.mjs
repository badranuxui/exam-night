/**
 * Replace one chapter's Arabic summary inside an enrichment file.
 *
 * The enrichment files use template literals. Editing a 300-word Arabic block
 * through a normal editor diff is error-prone, so this helper finds the
 * `summaryAr: \`...\`` block for a given chapter key and swaps in a Markdown
 * file. Backticks, `${` and backslashes in the Markdown are escaped so the
 * template literal stays valid.
 *
 * Usage:
 *   node tools/set-summary-ar.mjs <enrichment-file> <subjectId/chapterId> <markdown-file>
 */
import { readFileSync, writeFileSync } from 'node:fs'

const [file, key, markdownFile] = process.argv.slice(2)

if (!file || !key || !markdownFile) {
  console.error('usage: node tools/set-summary-ar.mjs <file> <subject/chapter> <markdown-file>')
  process.exit(1)
}

const source = readFileSync(file, 'utf8')
const keyIndex = source.indexOf(`'${key}': {`)
if (keyIndex === -1) {
  console.error(`chapter key not found: ${key}`)
  process.exit(1)
}

const property = source.indexOf('summaryAr:', keyIndex)
if (property === -1) {
  console.error(`summaryAr not found for ${key}`)
  process.exit(1)
}

const valueStart = property + 'summaryAr:'.length
let cursor = valueStart
while (cursor < source.length && /\s/.test(source[cursor])) cursor += 1

let end
let inlineLiteral = false
if (source[cursor] === '`') {
  inlineLiteral = true
  end = cursor + 1
  while (end < source.length) {
    const char = source[end]
    if (char === '\\') {
      end += 2
      continue
    }
    if (char === '`') break
    end += 1
  }
  if (end >= source.length) {
    console.error(`unterminated summaryAr for ${key}`)
    process.exit(1)
  }
} else {
  // Reference form such as `summaryAr: old['data-structure/c2'].summaryAr,`.
  end = source.indexOf('\n', property)
  if (end === -1) end = source.length
}

const markdown = readFileSync(markdownFile, 'utf8').trim()
const escaped = markdown
  .replace(/\\/g, '\\\\')
  .replace(/`/g, '\\`')
  .replace(/\$\{/g, '\\${')

const next = inlineLiteral
  ? source.slice(0, cursor + 1) + '\n' + escaped + source.slice(end)
  : source.slice(0, property) + 'summaryAr: `\n' + escaped + '`,' + source.slice(end)
writeFileSync(file, next)
console.log(`updated ${key} in ${file} (${markdown.split(/\s+/).length} words)`)
