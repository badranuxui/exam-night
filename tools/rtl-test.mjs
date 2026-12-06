import puppeteer from 'puppeteer-core'

const BASE = process.env.BASE ?? 'http://localhost:4173'
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})

const pages = [
  'web/c3',
  'web/c4',
  'qa-ac/c3',
  'qa-ac/c4',
  'microprocessor/c4',
  'linear-algebra/c3',
  'logical-programming/c3',
  'database/c2',
]

const failures = []
const results = []

for (const key of pages) {
  const [subjectId, chapterId] = key.split('/')
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push('CONSOLE: ' + m.text())
  })

  await page.goto(`${BASE}/#/subject/${subjectId}/chapter/${chapterId}`, {
    waitUntil: 'networkidle2',
    timeout: 60000,
  })
  await new Promise((r) => setTimeout(r, 600))

  const clicked = await page.evaluate(() => {
    const buttons = [...document.querySelectorAll('button')]
    const ar = buttons.find((x) => x.textContent?.trim() === 'العربية')
    if (ar) {
      ar.click()
      return true
    }
    return false
  })
  await new Promise((r) => setTimeout(r, 500))

  const info = await page.evaluate(() => {
    const prose = document.querySelector('.study-prose')
    const table = prose?.querySelector('table')
    const th = table?.querySelector('th')
    const h2 = prose?.querySelector('h2')
    const text = prose?.textContent || ''
    return {
      dir: prose?.getAttribute('dir') || getComputedStyle(prose).direction,
      tableDir: table ? getComputedStyle(table).direction : null,
      thAlign: th ? getComputedStyle(th).textAlign : null,
      h2Align: h2 ? getComputedStyle(h2).textAlign : null,
      tables: prose?.querySelectorAll('table').length ?? 0,
      headings: prose?.querySelectorAll('h2').length ?? 0,
      hasArabic: /[\u0600-\u06FF]/.test(text),
      doubleBackslashes: (text.match(/\\\\/g) || []).length,
      sample: text.slice(0, 100).replace(/\s+/g, ' '),
    }
  })

  const ok =
    info.dir === 'rtl' &&
    (info.tables === 0 || (info.tableDir === 'rtl' && info.thAlign === 'right')) &&
    info.h2Align === 'right' &&
    info.hasArabic &&
    info.doubleBackslashes === 0 &&
    errors.length === 0

  if (!ok) failures.push({ key, clicked, info, errors })
  results.push({ key, ok, tables: info.tables, headings: info.headings, doubleBackslashes: info.doubleBackslashes })

  await page.close()
}

await browser.close()

for (const r of results) {
  console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.key.padEnd(24)} tables=${r.tables} h2=${r.headings} doubleBackslashes=${r.doubleBackslashes}`)
}

if (failures.length) {
  console.log(JSON.stringify(failures, null, 2))
  process.exit(1)
}
console.log('RTL CHECK PASSED')
