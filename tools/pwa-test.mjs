import puppeteer from 'puppeteer-core'

const URL = 'http://localhost:4173/'
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 900 })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const errors = []
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))

await page.goto(URL, { waitUntil: 'networkidle0' })
await page.evaluate(async () => {
  await navigator.serviceWorker.ready
})
await sleep(1200)

const sw = await page.evaluate(async () => {
  const reg = await navigator.serviceWorker.getRegistration()
  return {
    scope: reg?.scope ?? null,
    active: reg?.active?.state ?? null,
    controller: Boolean(navigator.serviceWorker.controller),
  }
})
console.log('SW:', JSON.stringify(sw))

const manifest = await page.evaluate(async () => {
  const link = document.querySelector('link[rel="manifest"]')
  if (!link) return null
  const res = await fetch(link.getAttribute('href'))
  const json = await res.json()
  return { name: json.name, icons: json.icons?.length, start_url: json.start_url }
})
console.log('MANIFEST:', JSON.stringify(manifest))

const cachesBefore = await page.evaluate(async () => {
  const names = await caches.keys()
  let count = 0
  for (const n of names) count += (await (await caches.open(n)).keys()).length
  return { names, count }
})
console.log('CACHES:', JSON.stringify(cachesBefore))

// Reload so the page is controlled, then go offline and reload again.
await page.reload({ waitUntil: 'networkidle0' })
await sleep(500)
console.log('CONTROLLED:', await page.evaluate(() => Boolean(navigator.serviceWorker.controller)))

await page.setOfflineMode(true)
await page.reload({ waitUntil: 'domcontentloaded' }).catch(() => {})
await sleep(1500)
const offline = await page.evaluate(() => ({
  h1: document.querySelector('h1')?.textContent?.trim() ?? null,
  body: document.body.textContent?.length ?? 0,
}))
console.log('OFFLINE HOME:', JSON.stringify(offline))

await page.goto(URL + '#/subject/database/chapter/c1', { waitUntil: 'domcontentloaded' }).catch(() => {})
await sleep(1000)
const offlineChapter = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim() ?? null)
console.log('OFFLINE CHAPTER:', offlineChapter)

await page.setOfflineMode(false)
console.log('ERRORS:', errors.length ? errors : 'none')
await browser.close()
