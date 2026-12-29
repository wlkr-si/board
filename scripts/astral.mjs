import { createRequire } from 'node:module'
import { createServer } from 'node:http'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { parseArgs } from 'node:util'

const { values, positionals } = parseArgs({ allowPositionals: true, options: { piece: { type: 'string', default: 'kite' }, level: { type: 'string', default: '3' }, theme: { type: 'string', default: 'night' }, width: { type: 'string', default: '3000' }, height: { type: 'string', default: '1000' }, svg: { type: 'string' }, out: { type: 'string' }, board: { type: 'boolean' } } })
const [playwright, browserPath] = positionals
if (!playwright || !browserPath || (!values.out && !values.board)) throw new Error('Usage: node scripts/astral.mjs <path to playwright-core> <path to Chromium> --board | --out <file.webp or .png> [--piece trail|swoop|kite] [--svg <file>] [--level 1-5] [--theme day|night] [--width 3000] [--height 1000]')
const { chromium } = createRequire(import.meta.url)(playwright)
const root = new URL('../public/', import.meta.url)
const server = createServer(async (request, response) => {
  if (request.url !== '/kit/astral.js') return response.setHeader('Content-Type', 'text/html').end('<!doctype html><title>Astral</title>')
  response.setHeader('Content-Type', 'text/javascript').end(await readFile(new URL('kit/astral.js', root)))
}).listen(0, '127.0.0.1')
await new Promise((ready) => server.once('listening', ready))
const browser = await chromium.launch({ executablePath: browserPath, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const tab = await browser.newPage()
await tab.goto(`http://127.0.0.1:${server.address().port}/`)
const draw = async ({ out, ...job }) => {
  const data = await tab.evaluate(async ({ piece, level, night, width, height, svg, type }) => {
    const { createAstral, pieces, readLevel } = await import('/kit/astral.js')
    const canvas = document.createElement('canvas'), astral = createAstral(canvas)
    if (!astral) throw new Error('This browser cannot draw Astral')
    if (!svg && !pieces[piece]) throw new Error('No piece called ' + piece)
    let shape
    if (svg) {
      const holder = document.createElement('div')
      holder.innerHTML = svg
      const { x, y, width, height } = holder.querySelector('svg').viewBox.baseVal
      shape = { x, y, width, height, paths: [...holder.querySelectorAll('path')].map((path) => path.getAttribute('d')) }
    }
    astral.lay({ piece: pieces[piece], shape, width: width / 2, height: height / 2, density: 2 })
    astral.expose(astral.wanted(readLevel(level)), readLevel(level))
    astral.show(night)
    const flat = new OffscreenCanvas(canvas.width, canvas.height), c = flat.getContext('2d')
    c.fillStyle = night ? '#010101' : '#ffffff'
    c.fillRect(0, 0, flat.width, flat.height)
    c.drawImage(canvas, 0, 0)
    astral.end()
    const blob = await flat.convertToBlob({ type, quality: 0.9 })
    return new Promise((done) => { const reader = new FileReader(); reader.onload = () => done(reader.result.split(',')[1]); reader.readAsDataURL(blob) })
  }, { ...job, type: out.pathname.endsWith('.png') ? 'image/png' : 'image/webp' })
  await mkdir(new URL('.', out), { recursive: true })
  await writeFile(out, Buffer.from(data, 'base64'))
  console.log(out.pathname)
}
try {
  if (values.board) {
    for (const night of [false, true]) {
      const theme = night ? 'night' : 'day'
      for (const piece of ['trail', 'swoop', 'kite']) await draw({ piece, level: 3, night, width: 3000, height: 1000, out: new URL(`astral/${piece}-${theme}.webp`, root) })
      for (const level of [1, 2, 3, 4, 5]) await draw({ piece: 'kite', level, night, width: 1500, height: 1000, out: new URL(`astral/level-${level}-${theme}.webp`, root) })
    }
  } else await draw({ piece: values.piece, level: values.level, night: values.theme !== 'day', width: Number(values.width), height: Number(values.height), svg: values.svg && await readFile(values.svg, 'utf8'), out: new URL(values.out, 'file://' + process.cwd() + '/') })
} finally {
  await browser.close()
  server.close()
}
