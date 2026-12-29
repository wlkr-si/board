import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const [, , playwright, browserPath] = process.argv
if (!playwright || !browserPath) throw new Error('Usage: node scripts/sheets.mjs <path to playwright-core> <path to Chromium>')
const { chromium } = createRequire(import.meta.url)(playwright)
const root = new URL('../public/', import.meta.url)
const board = JSON.parse(await readFile(new URL('../data/board.json', import.meta.url), 'utf8'))
const image = (path) => new URL(path, root).href
const cell = (path, label, ratio) => `<figure style="flex:${ratio} 1 0"><img style="aspect-ratio:${ratio}" src="${image(path)}"><figcaption>${label}</figcaption></figure>`
const row = (...cells) => `<div class="row">${cells.join('')}</div>`
const page = (dark, title, body) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Geist; src: url("${image('fonts/geist.woff2')}"); font-weight: 100 900 }
* { box-sizing: border-box } body { margin: 0; width: 1600px; padding: 36px; background: ${dark ? '#010101' : '#fff'}; color: ${dark ? '#f7f7f7' : '#010101'}; font: 500 17px/1.3 Geist }
h1 { margin: 0 0 24px; font-size: 34px; letter-spacing: -.04em; font-weight: 600 } h2 { margin: 26px 0 10px; font-size: 20px; letter-spacing: -.02em; font-weight: 600 }
.row { display: flex; gap: 14px; margin-bottom: 14px } figure { margin: 0; min-width: 0 } img { display: block; width: 100%; object-fit: cover } figcaption { padding-top: 6px }
</style><h1>${title}</h1>${body}`
const seen = (slug) => board.pictures.find((item) => item.slug === slug)
const shape = { 'nocturne': 1.4, 'pine-trees': 2.2, 'fogbow': 1.5, 'fog-bridge': 1.5 }
const ideas = (ids, dark) => ids.map((id) => {
  const { title } = board.ideas.find((item) => item.id === id)
  const items = board.pictures.filter((item) => item.idea === id)
  const half = items.length > 5 ? Math.ceil(items.length / 2) : items.length
  const line = (part, rest = '') => row(...part.map((item) => cell(`pictures/${item.slug}.jpg`, item.title, shape[item.slug] ?? 1)), rest)
  const units = items.slice(0, half).reduce((sum, item) => sum + (shape[item.slug] ?? 1), 0)
  const rest = units < 4 ? `<i style="flex:${4 - units} 1 0"></i>` : ''
  return `<h2>${title}</h2>${line(items.slice(0, half), rest)}${items.length > half ? line(items.slice(half)) : ''}`
}).join('')
const pair = (path, label, ratio) => cell(path, label, ratio)
const mark = ({ slug, title }, theme) => pair(`icons/${slug}-${theme}.jpg`, title + (theme === 'night' ? ', by night' : ''), 1)
const sheets = {
  ours: page(false, 'Prism, our own work', [
    row(pair('glass/name-day.jpg', 'The name, by day', 2.214), pair('glass/name-night.jpg', 'The name, by night', 2.214)),
    row(...board.ways.map((item) => pair(`ways/${item.slug}-day.jpg`, item.title + ', no glass', 1.6))),
    row(...board.ways.map((item) => pair(`ways/${item.slug}-night.jpg`, item.title + ', by night', 1.6))),
    row(...board.products.map((item) => mark(item, 'day')), pair('glass/symbol-day.jpg', 'The symbol', 1)),
    row(...board.products.map((item) => mark(item, 'night')), pair('glass/symbol-night.jpg', 'The symbol, by night', 1)),
    row(...board.light.map((item) => pair(`light/${item.slug}-light.webp`, item.title + ', light only, no glass', 3))),
    row(...board.light.map((item) => pair(`light/${item.slug}-dark.webp`, item.title + ', by night', 3))),
    row(...board.astral.pieces.map((item) => pair(`astral/${item.slug}-day.webp`, item.title + ', light in grains', 3))),
    row(...board.astral.pieces.map((item) => pair(`astral/${item.slug}-night.webp`, item.title + ', by night', 3))),
    row(...board.astral.levels.map((item) => pair(`astral/level-${item.level}-night.webp`, `Astral ${item.level}, ${item.title}`, 1.5))),
    row(pair('screens/wlkr-ui-light.jpg', 'wlkr/ui, the interface', 1.6), pair('screens/wlkr-ui-dark.jpg', 'wlkr/ui, by night', 1.6), pair('screens/wlkr-si-light.jpg', 'wlkr.si, the home page', 1.6), pair('screens/wlkr-si-dark.jpg', 'wlkr.si, by night', 1.6)),
  ].join('')),
  day: page(false, 'Prism, references by day', ideas(['cast', 'bend', 'haze', 'line', 'bare'], false)),
  night: page(true, 'Prism, references by night', ideas(['night'], true)),
}
if (!seen('prism')) throw new Error('The board data has changed shape')
const browser = await chromium.launch({ executablePath: browserPath, headless: true, args: ['--allow-file-access-from-files'] })
const tab = await browser.newPage({ viewport: { width: 1600, height: 900 } })
await tab.goto(new URL('404.html', root).href)
for (const [name, content] of Object.entries(sheets)) {
  await tab.setContent(content, { waitUntil: 'load' })
  await tab.waitForTimeout(500)
  await tab.screenshot({ path: fileURLToPath(new URL(`sheets/${name}.jpg`, root)), type: 'jpeg', quality: 88, fullPage: true })
}
await browser.close()
