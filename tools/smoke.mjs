import puppeteer from 'puppeteer-core'

const BASE = 'http://localhost:4173/#'
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 })

const errors = []
page.on('console', (m) => {
  if (m.type() === 'error') errors.push('CONSOLE: ' + m.text())
})
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function go(path) {
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await sleep(600)
}

await go('/')
console.log('HOME title:', await page.title())
console.log('HOME h1:', await page.$eval('h1', (el) => el.textContent?.trim()))

await go('/subject/database')
console.log('SUBJECT h1:', await page.$eval('h1', (el) => el.textContent?.trim()))

await go('/subject/database/chapter/c1')
console.log('CHAPTER h1:', await page.$eval('h1', (el) => el.textContent?.trim()))

await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('المصطلحات'))
  b?.click()
})
await sleep(300)
console.log('TERMS visible:', await page.evaluate(() => document.body.textContent?.includes('Data dictionary')))

await go('/subject/database/chapter/c1/quiz')
await page.screenshot({ path: '/tmp/qa-quiz-start.png' })

const started = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('وضع التدريب'))
  if (!b) return false
  b.click()
  return true
})
console.log('QUIZ started:', started)
await sleep(400)
await page.screenshot({ path: '/tmp/qa-quiz-q1.png' })
console.log('QUIZ Q1:', await page.evaluate(() => document.querySelector('h1')?.textContent?.trim()))

const chose = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('Raw facts'))
  if (!b) return false
  b.click()
  return true
})
console.log('QUIZ chose option:', chose)

const checked = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('تحقق من الإجابة'))
  if (!b) return false
  b.click()
  return true
})
console.log('QUIZ checked:', checked)
await sleep(350)
await page.screenshot({ path: '/tmp/qa-quiz-checked.png' })

const next = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.trim() === 'التالي')
  if (!b) return false
  b.click()
  return true
})
console.log('QUIZ next:', next)
await sleep(350)
console.log('QUIZ Q2:', await page.evaluate(() => document.querySelector('h1')?.textContent?.trim()))

await go('/tools')
console.log('TOOLS headings:', await page.$$eval('h2', (els) => els.map((e) => e.textContent?.trim()).join(' | ')))

await go('/search?q=ERD')
console.log('SEARCH results:', await page.$$eval('a.surface', (els) => els.length))

await go('/progress')
console.log('PROGRESS headings:', await page.$$eval('h2', (els) => els.map((e) => e.textContent?.trim()).join(' | ')))

console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
