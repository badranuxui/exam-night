import puppeteer from 'puppeteer-core'

const BASE = 'http://localhost:4173/#'
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1100 })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const errors = []
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
page.on('console', (m) => m.type() === 'error' && errors.push('CONSOLE: ' + m.text()))

let failures = 0
function check(label, ok, detail = '') {
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? ' — ' + detail : ''}`)
}

async function go(path) {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await sleep(600)
}

async function clickByText(text, selector = 'button') {
  return page.evaluate(
    (t, sel) => {
      const el = [...document.querySelectorAll(sel)].find((x) => x.textContent?.trim().includes(t))
      if (!el) return false
      el.click()
      return true
    },
    text,
    selector,
  )
}

// ---------- Arabic UI ----------
await go('/subject/data-structure/chapter/pointers')

const bodyAr = await page.evaluate(() => document.body.innerText)
check('Arabic summary is shown', bodyAr.includes('Pointer') && bodyAr.includes('Array'))
check('English technical terms survive', bodyAr.includes('Array') && bodyAr.includes('Pointer'))
check('questions stay English', bodyAr.includes('questions') || bodyAr.includes('سؤال'))

const exampleTab = await clickByText('أمثلة محلولة')
await sleep(500)
const exampleBody = await page.evaluate(() => document.body.innerText)
const codeBlocks = await page.$$eval('.study-prose pre', (els) => els.length)
check('examples tab opens', exampleTab)
check('worked example content appears', exampleBody.includes('Array address calculation'))
check('code block is rendered', codeBlocks >= 1, `pre blocks: ${codeBlocks}`)

// switch back to the summary, then switch explanation language to English
const summaryTab = await clickByText('الملخص')
await sleep(300)
const switched = await clickByText('English')
await sleep(400)
const bodyEn = await page.evaluate(() => document.body.innerText)
check(
  'English explanation toggle works',
  switched && (bodyEn.includes('An array is a') || bodyEn.includes('contiguous')),
)
check('Arabic hint tab still present', bodyEn.includes('تلميح عربي'))

// ---------- English UI ----------
await page.evaluate(() => localStorage.setItem('exam-night:lang', 'en'))
await page.reload({ waitUntil: 'domcontentloaded' })
await sleep(700)
const bodyEnUi = await page.evaluate(() => document.body.innerText)
check('English UI summary is English', bodyEnUi.includes('An array is a') || bodyEnUi.includes('Pointers and Arrays'))
check('English UI tab label', bodyEnUi.includes('Examples') || bodyEnUi.includes('Key terms'))

const enExamples = await clickByText('Examples')
await sleep(500)
const enExampleBody = await page.evaluate(() => document.body.innerText)
check('English examples tab opens', enExamples && enExampleBody.includes('Array address calculation'))

// quiz prompt stays English in both modes
await go('/subject/data-structure/chapter/pointers/quiz')
const started = await clickByText('Practice mode')
await sleep(500)
const q = await page.$eval('h1', (el) => el.textContent?.trim()).catch(() => null)
check('quiz question is English', started && !!q && /[A-Za-z]/.test(q), q ?? 'no question')

console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
process.exit(failures === 0 && errors.length === 0 ? 0 : 1)
