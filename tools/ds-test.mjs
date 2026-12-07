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
  await sleep(700)
}

await go('/subjects')
console.log('SUBJECTS ready chips:', await page.$$eval('.chip-primary', (els) => els.length))
console.log('SUBJECTS shows DS:', await page.evaluate(() => document.body.textContent?.includes('هياكل البيانات')))

await go('/subject/data-structure')
console.log('DS h1:', await page.$eval('h1', (el) => el.textContent?.trim()))
console.log('DS chapters listed:', await page.$$eval('a.surface', (els) => els.length))

await go('/subject/data-structure/chapter/trees')
console.log('DS TREE h1:', await page.$eval('h1', (el) => el.textContent?.trim()))
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('المصطلحات'))
  b?.click()
})
await sleep(300)
console.log('DS TREE terms:', await page.evaluate(() => document.body.textContent?.includes('Preorder')))

await go('/subject/data-structure/chapter/graphs/quiz')
const started = await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent?.includes('وضع التدريب'))
  if (!b) return false
  b.click()
  return true
})
await sleep(400)
console.log('DS quiz started:', started, '| Q1:', await page.evaluate(() => document.querySelector('h1')?.textContent?.trim()))

await go('/subject/data-structure/flashcards')
console.log('DS flashcards:', await page.evaluate(() => document.querySelector('.flashcard') !== null))
console.log('DS cards count text:', await page.evaluate(() => document.body.textContent?.match(/كارت \d+ من \d+/)?.[0] ?? null))

await go('/')
console.log('HOME stats:', await page.evaluate(() => {
  const t = document.body.textContent ?? ''
  return { subjects: t.includes('2') && t.includes('المواد'), text: t.slice(0, 0) }
}))
console.log('HOME total questions:', await page.evaluate(() => document.body.textContent?.includes('1313')))
await page.screenshot({ path: '/tmp/ds-home.png' })

await go('/subject/data-structure')
await page.screenshot({ path: '/tmp/ds-subject.png' })

console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
