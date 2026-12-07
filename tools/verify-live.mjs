import puppeteer from 'puppeteer-core'

const BASE = 'https://badranuxui.github.io/exam-night/#'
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
  await sleep(1200)
}

await go('/')
const home = await page.evaluate(() => document.body.innerText)
console.log('home has 1313:', home.includes('1313'))

await go('/subject/data-structure')
const h1 = await page.$eval('h1', (el) => el.textContent?.trim())
const chapters = await page.$$eval('a.surface', (els) => els.length)
console.log('DS h1:', h1, '| chapters:', chapters)

await go('/subject/data-structure/chapter/stacks/quiz')
const started = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('وضع التدريب'))
  if (!b) return false
  b.click()
  return true
})
await sleep(500)
const q = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim())
console.log('DS quiz started:', started, '| Q1:', q)

const picked = await page.evaluate(() => {
  const opt = document.querySelector('div[dir="ltr"].grid > button')
  if (!opt) return false
  opt.click()
  return true
})
await sleep(300)
const checked = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('تحقق من الإجابة'))
  if (!b || b.disabled) return false
  b.click()
  return true
})
await sleep(400)
const feedback = await page.evaluate(() => {
  const next = [...document.querySelectorAll('button')].some((x) => x.textContent?.trim() === 'التالي')
  return next || (document.body.innerText.includes('الإجابة الصحيحة'))
})
console.log('DS quiz answer + feedback:', picked && checked && feedback)

console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
process.exit(errors.length === 0 && home.includes('1313') && chapters === 8 ? 0 : 1)
