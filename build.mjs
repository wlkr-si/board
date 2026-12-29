import { readFile, writeFile, readdir, access } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const site = 'https://board.wlkr.si'
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
const save = (path, text) => writeFile(new URL('public/' + path, import.meta.url), text)
const board = JSON.parse(await read('data/board.json'))
const [css, guide, index] = await Promise.all(['src/page.css', 'src/guide.md', 'src/llms.txt'].map(read))
const symbol = await read('public/brand/wlkr-si-symbol.svg')
const name = await read('public/brand/wlkr-si-name.svg')
const html = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const picture = Object.fromEntries(board.pictures.map((item) => [item.slug, item]))
const idea = Object.fromEntries(board.ideas.map((item) => [item.id, item]))

const tile = (ratio, src, title, by, alt, href, focus, pale) =>
  `<a class="p${pale ? ' pale' : ''}" style="--a:${ratio}" href="${href}"><img src="${src}" alt="${html(alt)}" loading="lazy"${focus ? ` style="object-position:${focus}"` : ''}><span>${html(title)}${by ? `<i>${html(by)}</i>` : ''}</span></a>`
const ref = (slug, ratio, focus) => {
  const item = picture[slug]
  if (!item) throw new Error('No picture called ' + slug)
  return tile(ratio, `/pictures/${slug}.jpg`, item.title, item.maker, `${item.title}, ${item.maker}. ${item.why}`, `/credits#${slug}`, focus)
}
const own = (slug, theme, ratio) => {
  const item = board.light.find((each) => each.slug === slug)
  return tile(ratio, `/light/${slug}-${theme}.webp`, item.title, 'WLKR.SI', `${item.title}. ${item.why}`, `/light/${slug}-${theme}.png`, '', theme === 'light')
}
const screen = (page, theme, ratio) =>
  page === 'ui'
    ? tile(ratio, `/screens/wlkr-ui-${theme}.jpg`, 'wlkr/ui', 'the ground everything stands on', `The wlkr/ui home page in ${theme} mode`, 'https://ui.wlkr.si', '', theme === 'light')
    : tile(ratio, `/screens/wlkr-si-${theme}.jpg`, 'wlkr.si', 'one line, one glass name', `The wlkr.si home page in ${theme} mode`, 'https://wlkr.si', '', theme === 'light')
const way = (slug, theme, ratio, focus) => {
  const item = board.ways.find((each) => each.slug === slug)
  return tile(ratio, `/ways/${slug}-${theme}.jpg`, item.title, item.note, `${item.title}, by ${theme}: ${item.note}`, item.see, focus, theme === 'day')
}
const grain = (slug, theme, ratio) => {
  const item = board.astral.pieces.find((each) => each.slug === slug)
  return tile(ratio, `/astral/${slug}-${theme}.webp`, item.title, 'light in grains', `${item.title}, by ${theme}. ${item.why}`, `${board.astral.see}?piece=${slug}&amp;mode=${theme}`, '', theme === 'day')
}
const levels = (theme) => board.astral.levels.map(({ level, title, is }) => tile(1.5, `/astral/level-${level}-${theme}.webp`, title, '', `${title}. ${is}`, `${board.astral.see}?piece=kite&amp;level=${level}&amp;mode=${theme}`, '', theme === 'day'))
const say = (id, ratio) => `<h2 class="p say" style="--a:${ratio}">${idea[id].title}</h2>`
const wall = (rows) => `<div class="wall">\n${rows.map((row) => `<div class="row">${row.join('')}</div>`).join('\n')}\n</div>`

const day = wall([
  [own('river', 'light', 1.9), say('cast', 0.82), ref('prism', 0.9)],
  [ref('jellyfish-model', 0.8), ref('dew-web', 1), ref('glasswing', 0.949), say('bend', 0.95)],
  [ref('fogbow', 1.55), ref('norham-sunrise', 1.3), ref('rock-crystal-lily', 0.75)],
  [screen('ui', 'light', 1.6), say('bare', 0.8), ref('porcelain-jar', 1.049)],
  [ref('nocturne', 2.7, '50% 14%')],
  [say('line', 0.85), ref('kings-college-vault', 1.333), ref('scissor-arch', 0.75), ref('lily-comb', 0.716)],
  [ref('haiku', 1.332), ref('tassel-stair', 1), ref('sunbeams', 0.84)],
  [ref('pine-trees', 2.1), say('haze', 0.75), ref('landscape', 1.05), ref('fog-bridge', 1.3)],
  [way('sunlight', 'day', 1.6), '<h2 class="p say" style="--a:0.72">Light without glass</h2>', way('cloud', 'day', 1.5)],
  [way('line', 'day', 2.7, '50% 72%')],
  [own('ribbon', 'light', 3)],
  [grain('kite', 'day', 2.4), '<h2 class="p say" style="--a:0.6">Light in grains</h2>'],
  [own('veil', 'light', 2), screen('si', 'light', 1.6)],
])
const night = wall([
  [own('ribbon', 'dark', 3)],
  [ref('moon-jellyfish', 1.5), ref('snowflake', 1), ref('himanthalia', 0.728), ref('kagoshima', 0.749)],
  [screen('si', 'dark', 1.6), screen('ui', 'dark', 1.6)],
  [ref('ice-and-atmosphere', 1), ref('ferns', 0.775), own('veil', 'dark', 2), ref('spumellaria', 0.705)],
  [way('sunlight', 'night', 1.6), way('cloud', 'night', 1.5)],
  [way('line', 'night', 2.7, '50% 72%')],
  [grain('trail', 'night', 3)],
  levels('night'),
  [grain('swoop', 'night', 3)],
  [own('river', 'dark', 3)],
])
const family = (theme) =>
  `<div class="fam">${board.products.map(({ slug, title, object }) => `<figure><a href="/icons/${slug}-${theme}.jpg"><img src="/icons/${slug}-${theme}.jpg" width="1080" height="1080" alt="${html(`${title}: ${object}`)}" loading="lazy"></a><figcaption>${title}</figcaption></figure>`).join('')}</div>`
const word = (theme) =>
  `<img src="/glass/name-${theme}.jpg" alt="" width="2480" height="1120"><wlkr-glass shape="name"></wlkr-glass>`
const inline = (svg, attributes) => svg.replace(/^<svg /, `<svg ${attributes} `).replace(/ (width|height|role|aria-label)="[^"]*"/g, (match, key) => (attributes.includes(key + '=') && attributes.includes(match.trim()) ? match : '')).replace(/<title>.*?<\/title>/, '')
const footer = '<wlkr-footer github="https://github.com/wlkr-si/board"></wlkr-footer>'
const head = (title, description) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${site}/sheets/ours.jpg">
<link rel="icon" href="/favicon.svg">
<link rel="alternate" type="text/markdown" href="/guide.md" title="Guide for agents">
<link rel="preload" href="/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<title>${title}</title>
<script type="module" src="/site-footer.js"></script>
<style>
${css}</style>
</head>
`

await save('index.html', `${head('Prism, the WLKR.SI design system', 'How things from WLKR.SI look and feel. Agents: read /guide.md first.')}<body>
<main>
<header class="hero">
  <h1 aria-label="WLKR.SI">${word('day')}</h1>
  <p><strong>Prism</strong> Take away until the light gets in.</p>
  <nav aria-label="Prism"><a href="/guide.md">Guide for agents</a><a href="/sheets/ours.jpg">On one page</a><a href="/credits">Credits</a></nav>
</header>
${day}
${family('day')}
<section class="mark" aria-label="The name and its symbol">
  ${inline(name, 'class="name" role="img" aria-label="WLKR.SI, each letter made of a few pointed cuts"')}
  <img class="w" src="/glass/symbol-day.jpg" width="1380" height="1260" alt="The symbol: a W made of four slivers of glass" loading="lazy">
</section>
</main>
<div class="dusk"><h2 class="say">${idea.night.title}</h2></div>
<section class="night" aria-label="Night">
${night}
${family('night')}
<div class="hero" style="min-height:0"><h1 aria-hidden="true">${word('night')}</h1></div>
${footer}
</section>
<script type="module" src="/kit/cut-glass.js"></script>
</body>
</html>
`)

const credit = (item) => `${item.licenceUrl ? `<a href="${item.licenceUrl}">${item.licence}</a>` : item.licence}`
await save('credits.html', `${head('Credits, Prism', 'Who made every picture on the Prism board, and its licence.')}<body>
<main class="credits">
<a href="/" aria-label="Prism">${inline(symbol, 'height="22" aria-hidden="true"')}</a>
<h1>Credits</h1>
<p>These pictures belong to the people who made them. They are resized here, and some are cropped. Adapted Creative Commons pictures keep the licence they came with.</p>
${board.ideas.map(({ id, title }) => `<h2>${title}</h2><ul>${board.pictures.filter((item) => item.idea === id).map((item) => `<li id="${item.slug}"><a href="/pictures/${item.slug}.jpg"><img src="/pictures/${item.slug}.jpg" alt="" loading="lazy" width="64" height="64"></a><div><a href="${html(item.page)}">${html(item.title)}</a>, ${html(item.maker)}<small>${html(item.why)} ${item.photo ? `Photo: ${html(item.photo)}. ` : ''}${credit(item)}.</small></div></li>`).join('')}</ul>`).join('\n')}
<h2>Also worth seeing</h2>
<p>Their owners keep the rights, so these are links only.</p>
<ul>${board.also.map((item) => `<li class="plain"><a href="${html(item.url)}">${html(item.title)}</a>, ${html(item.maker)}<small>${html(item.why)}</small></li>`).join('')}</ul>
<h2>Made by WLKR.SI</h2>
<p>The product marks, the light pieces, the name and the symbol. Geist is by Vercel, under the <a href="/fonts/LICENSE.txt">SIL Open Font License</a>.</p>
</main>
${footer}
</body>
</html>
`)

const fill = (text) =>
  text
    .replace('{{ideas}}', () => board.ideas.map(({ title, note, screen }) => `### ${title}\n\n${note} ${screen}`).join('\n\n'))
    .replace('{{ways}}', () => board.ways.map(({ slug, title, is, use, see }) => `| **${title}** | ${is} [Day](${site}/ways/${slug}-day.jpg), [night](${site}/ways/${slug}-night.jpg), [live](${see.startsWith('/') ? site + see : see}) | ${use} |`).join('\n'))
    .replace('{{levels}}', () => board.astral.levels.map(({ level, title, is, use }) => `| **${level} ${title}** | ${is} [Day](${site}/astral/level-${level}-day.webp), [night](${site}/astral/level-${level}-night.webp) | ${use} |`).join('\n'))
    .replace('{{grains}}', () => board.astral.pieces.map(({ slug, title, why }) => `- **${title}.** ${why} [Day](${site}/astral/${slug}-day.webp), [night](${site}/astral/${slug}-night.webp)`).join('\n'))
    .replace('{{products}}', () => board.products.map(({ slug, title, is, object, url }) => `| [${title}](${url}) | ${is[0].toUpperCase() + is.slice(1)} | ${object[0].toUpperCase() + object.slice(1)}. [Day](${site}/icons/${slug}-day.jpg), [night](${site}/icons/${slug}-night.jpg) |`).join('\n'))
    .replace('{{references}}', () => board.ideas.map(({ id, title }) => `**${title}**\n\n${board.pictures.filter((item) => item.idea === id).map((item) => `- [${item.title}](${site}/pictures/${item.slug}.jpg), ${item.maker}. ${item.why}`).join('\n')}`).join('\n\n'))
    .replace('{{also}}', () => board.also.map((item) => `- [${item.title}](${item.url}), ${item.maker}. ${item.why}`).join('\n'))
    .replaceAll('{{site}}', site)
await save('guide.md', fill(guide))
await save('llms.txt', fill(index))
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
for (const page of ['index.html', 'credits.html', 'guide.md', 'llms.txt', 'board.json']) {
  const text = await read('public/' + page)
  const local = page.endsWith('.html') ? [...text.matchAll(/(?:src|href)="(\/[^"#?]*)|url\("(\/[^"]+)"\)/g)].map((match) => match[1] ?? match[2]) : [...text.matchAll(/https:\/\/board\.wlkr\.si(\/[^\s)"]*)/g)].map((match) => match[1])
  for (const path of local) if (path !== '/' && !files.has(path) && !files.has(path + '.html')) wrong.push(`${page} points to ${path}, which is missing`)
  if (page.endsWith('.html')) for (const [, url] of text.matchAll(/(?:src="|url\(")(https?:[^"]+)/g)) wrong.push(`${page} loads ${url} from another site`)
  if (/\{\{/.test(text)) wrong.push(page + ' has an empty slot')
}
for (const item of board.pictures) {
  if (!item.licence || !item.maker || !item.page || !item.why) wrong.push(item.slug + ' has no full credit')
  await access(new URL(`public/pictures/${item.slug}.jpg`, import.meta.url)).catch(() => wrong.push(item.slug + ' has no picture'))
}
for (const file of await readdir(new URL('public/pictures/', import.meta.url))) if (!picture[file.replace('.jpg', '')]) wrong.push(file + ' has no credit')
if (wrong.length) throw new Error(wrong.join('\n'))
console.log(`Built ${board.pictures.length} pictures, ${files.size} files.`)
