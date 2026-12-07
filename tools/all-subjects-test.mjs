import puppeteer from 'puppeteer-core'

const BASE = 'http://localhost:4173/#'
const SUBJECTS = [
  { id: 'database', name: 'Database Systems', chapters: 4, questions: 109, cards: 40, first: 'c1' },
  { id: 'data-structure', name: 'Data Structures', chapters: 8, questions: 368, cards: 50, first: 'overview' },
  { id: 'linear-algebra', name: 'Linear Algebra', chapters: 3, questions: 95, cards: 28, first: 'c1' },
  { id: 'logical-programming', name: 'Logical Programming', chapters: 3, questions: 379, cards: 26, first: 'c1' },
  { id: 'microprocessor', name: 'Microprocessor & Assembly', chapters: 4, questions: 147, cards: 33, first: 'c1' },
  { id: 'qa-ac', name: 'Quality Assurance & Control', chapters: 4, questions: 146, cards: 39, first: 'c1' },
  { id: 'web', name: 'Web Technology', chapters: 4, questions: 69, cards: 38, first: 'c1' },
]

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000 })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const errors = []
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
page.on('console', (m) => m.type() === 'error' && errors.push('CONSOLE: ' + m.text()))

async function go(path) {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await sleep(500)
}

let failures = 0
function check(label, ok, detail = '') {
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? ' — ' + detail : ''}`)
}

await go('/subjects')
const readyChips = await page.$$eval('.chip-primary', (els) => els.length)
check('subjects page shows 7 ready subjects', readyChips === 7, `got ${readyChips}`)

for (const s of SUBJECTS) {
  await go(`/subject/${s.id}`)
  const h1 = await page.$eval('h1', (el) => el.textContent?.trim()).catch(() => null)
  check(`${s.id}: subject page loads`, !!h1, h1 ?? 'no h1')
  const chapterLinks = await page.$$eval('a.surface', (els) => els.length)
  check(`${s.id}: ${s.chapters} chapters listed`, chapterLinks === s.chapters, `got ${chapterLinks}`)

  // Chapter 1 summary
  await go(`/subject/${s.id}/chapter/${s.first}`)
  const chapterH1 = await page.$eval('h1', (el) => el.textContent?.trim()).catch(() => null)
  check(`${s.id}: chapter ${s.first} loads`, !!chapterH1, chapterH1 ?? 'no h1')

  // Quiz practice mode
  await go(`/subject/${s.id}/chapter/${s.first}/quiz`)
  const started = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('وضع التدريب'))
    if (!b) return false
    b.click()
    return true
  })
  await sleep(300)
  const questionText = await page.$eval('h1', (el) => el.textContent?.trim()).catch(() => null)
  check(`${s.id}: quiz starts`, started && !!questionText, questionText ?? 'no question')

  // Answer the first option and check the answer
  const picked = await page.evaluate(() => {
    const opt = document.querySelector('div[dir="ltr"].grid > button')
    if (!opt) return false
    opt.click()
    return true
  })
  await sleep(200)
  const checked = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('تحقق من الإجابة'))
    if (!b || b.disabled) return false
    b.click()
    return true
  })
  await sleep(300)
  const feedback = await page.evaluate(() => {
    const next = [...document.querySelectorAll('button')].some((x) => x.textContent?.trim() === 'التالي')
    const exp = document.querySelector('section.surface-raised')?.textContent ?? ''
    return next || exp.includes('الإجابة الصحيحة') || exp.includes('شرح')
  })
  check(`${s.id}: quiz accepts an answer and shows feedback`, picked && checked && feedback)

  // Flashcards
  await go(`/subject/${s.id}/flashcards`)
  const hasCard = await page.evaluate(() => document.querySelector('.flashcard') !== null)
  const countText = await page.evaluate(() => document.body.textContent?.match(/كارت \d+ من (\d+)/)?.[1] ?? null)
  check(`${s.id}: flashcards load (${s.cards})`, hasCard && Number(countText) === s.cards, `got ${countText}`)
}

await go('/')
const totalQ = await page.evaluate(() => {
  const t = document.body.textContent ?? ''
  return t.includes('1313')
})
check('home shows total questions 1313', totalQ)

await go('/progress')
const progressHeadings = await page.$$eval('h1, h2', (els) => els.length)
check('progress page loads', progressHeadings > 0, `${progressHeadings} headings`)

console.log('\nERRORS:', errors.length ? errors : 'none')
console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`)
await browser.close()
process.exit(failures === 0 && errors.length === 0 ? 0 : 1)
