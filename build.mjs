import { readFile, writeFile, readdir, access, rm } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const site = 'https://board.wlkr.si'
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
const save = (path, text) => writeFile(new URL('public/' + path, import.meta.url), text)
const board = JSON.parse(await read('data/board.json'))
const [look, light, index] = await Promise.all(['src/look.md', 'src/light.md', 'src/llms.txt'].map(read))
const picture = Object.fromEntries(board.pictures.map((item) => [item.slug, item]))

await Promise.all(['index.html', 'credits.html'].map((path) => rm(new URL('public/' + path, import.meta.url), { force: true })))
await save('guide.md', look.trim() + '\n\n' + light.trim() + '\n')
await save('llms.txt', index)
await save('robots.txt', 'User-agent: *\nAllow: /\n')
const themes = (folder, slug, pair, end) => Object.fromEntries(pair.map((theme) => [theme, `${site}/${folder}/${slug}-${theme}.${end}`]))
await save('board.json', JSON.stringify({
  title: 'Prism, the WLKR.SI design system',
  updated: board.updated,
  idea: 'Take away until the light gets in.',
  guide: site + '/guide.md',
  sheets: { ours: site + '/sheets/ours.jpg', day: site + '/sheets/day.jpg', night: site + '/sheets/night.jpg' },
  ideas: board.ideas,
  ours: {
    use: 'Free to use in WLKR.SI work.',
    light: board.light.map((item) => ({ ...item, images: themes('light', item.slug, ['light', 'dark'], 'png') })),
    astral: { ...board.astral, see: site + board.astral.see, even: { is: board.astral.even, images: themes('astral', 'even', ['day', 'night'], 'png') }, pieces: board.astral.pieces.map((item) => ({ ...item, images: themes('astral', item.slug, ['day', 'night'], 'webp') })), levels: board.astral.levels.map((item) => ({ ...item, images: themes('astral', 'level-' + item.level, ['day', 'night'], 'webp') })) },
    ways: board.ways.map((item) => ({ ...item, images: themes('ways', item.slug, ['day', 'night'], 'jpg') })),
    products: board.products.map((item) => ({ ...item, images: themes('icons', item.slug, ['day', 'night'], 'jpg') })),
    name: themes('glass', 'name', ['day', 'night'], 'jpg'),
    symbol: themes('glass', 'symbol', ['day', 'night'], 'jpg'),
    screens: { 'wlkr/ui': themes('screens', 'wlkr-ui', ['light', 'dark'], 'jpg'), 'wlkr.si': themes('screens', 'wlkr-si', ['light', 'dark'], 'jpg') },
  },
  references: { use: 'For inspiration. They belong to other people, so keep them out of products.', shown: board.pictures.map((item) => ({ ...item, image: `${site}/pictures/${item.slug}.jpg` })), linked: board.also },
}, null, 2) + '\n')
const git = (...words) => execFileSync('git', words, { encoding: 'utf8', cwd: fileURLToPath(new URL('.', import.meta.url)) }).trim()
let commit = 'uncommitted'
try { if (!git('status', '--porcelain')) commit = git('rev-parse', 'HEAD') } catch {}
await save('build-info.json', JSON.stringify({ commit, built: new Date().toISOString() }) + '\n')

const files = new Set((await readdir(new URL('public/', import.meta.url), { recursive: true })).map((path) => '/' + path))
const wrong = []
for (const page of ['guide.md', 'llms.txt', 'board.json']) {
  const text = await read('public/' + page)
  for (const [, path] of text.matchAll(/https:\/\/board\.wlkr\.si(\/[^\s)"]*)/g)) if (path !== '/' && !files.has(path) && !files.has(path + '.html')) wrong.push(`${page} points to ${path}, which is missing`)
  if (/\{\{/.test(text)) wrong.push(page + ' has an empty slot')
}
for (const item of board.pictures) {
  if (!item.licence || !item.maker || !item.page || !item.why) wrong.push(item.slug + ' has no full credit')
  await access(new URL(`public/pictures/${item.slug}.jpg`, import.meta.url)).catch(() => wrong.push(item.slug + ' has no picture'))
}
for (const file of await readdir(new URL('public/pictures/', import.meta.url))) if (!picture[file.replace('.jpg', '')]) wrong.push(file + ' has no credit')
if (wrong.length) throw new Error(wrong.join('\n'))
console.log(`Built ${board.pictures.length} pictures, ${files.size} files.`)
