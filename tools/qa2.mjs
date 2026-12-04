import puppeteer from 'puppeteer-core'

const BASE = 'http://localhost:4173/#'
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
  await sleep(600)
}

const clickByText = (text) =>
  page.evaluate((needle) => {
    const b = [...document.querySelectorAll('button, a')].find((x) => x.textContent?.includes(needle))
    if (!b) return false
    b.click()
    return true
  }, text)

await go('/')
console.log('initial dir:', await page.evaluate(() => document.documentElement.dir))

// Language toggle
const langBtn = await page.evaluate(() => {
  const b = document.querySelector('button[title="Language"], button[title="اللغة"]')
  if (!b) return false
  b.click()
  return true
})
await sleep(500)
console.log('lang toggled:', langBtn, '| dir:', await page.evaluate(() => document.documentElement.dir))
console.log('EN h1:', await page.$eval('h1', (el) => el.textContent?.trim()))

// Theme toggle
const themeBtn = await page.evaluate(() => {
  const b = document.querySelector('button[title="Theme"], button[title="المظهر"]')
  if (!b) return false
  b.click()
  return true
})
await sleep(400)
console.log('theme toggled:', themeBtn, '| dark:', await page.evaluate(() => document.documentElement.classList.contains('dark')))
await page.screenshot({ path: '/tmp/qa-en-dark.png' })

// Back to Arabic light for the rest
await page.evaluate(() => {
  document.querySelector('button[title="Theme"]')?.click()
  document.querySelector('button[title="Language"]')?.click()
})
await sleep(400)

// Flashcards
await go('/subject/database/chapter/c1/flashcards')
console.log('FLASHCARDS cards:', await page.evaluate(() => document.querySelector('.flashcard') !== null))
await page.click('.flashcard')
await sleep(700)
console.log('FLIPPED:', await page.evaluate(() => document.querySelector('.flashcard-inner')?.classList.contains('is-flipped')))
await page.screenshot({ path: '/tmp/qa-flashcard.png' })

// Tools
await go('/tools')
await clickByText('محول')
await sleep(300)
console.log('BASE 10→ results:', await page.evaluate(() => document.body.textContent?.includes('1010')))

await clickByText('العنوان')
await sleep(300)
console.log('ADDRESS result:', await page.evaluate(() => document.body.textContent?.includes('0x12350') || document.body.textContent?.includes('12350')))

await clickByText('جدول')
await sleep(300)
console.log('TRUTH table rows:', await page.$$eval('tbody tr', (r) => r.length))

await clickByText('مؤقت التركيز')
await sleep(300)
console.log('POMODORO shown:', await page.evaluate(() => document.body.textContent?.includes('25:00')))

// Mobile home
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
await go('/')
await page.screenshot({ path: '/tmp/qa-mobile-home.png', fullPage: false })
console.log('MOBILE h1:', await page.$eval('h1', (el) => el.textContent?.trim()))

// Subject page desktop
await page.setViewport({ width: 1440, height: 1000 })
await go('/subject/database')
await page.screenshot({ path: '/tmp/qa-subject.png' })

console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
