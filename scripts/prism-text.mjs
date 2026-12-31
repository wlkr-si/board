import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const source = process.argv[2] ?? 'https://wlkr.si'
const slots = { web: 'https://wlkr.si/prism/web', webguide: 'https://wlkr.si/prism/web.md', desktop: 'https://github.com/wlkr-si/wlkr-blood-ui' }
const pages = [
  { name: 'look.md', address: '/prism/look.md', files: ['look.md'] },
  { name: 'light.md', address: '/prism/look/light.md', files: ['look/light.md', 'light.md'] },
]

async function text({ address, files }) {
  if (/^https?:/.test(source)) {
    const response = await fetch(new URL(address, source))
    if (!response.ok || !response.headers.get('Content-Type')?.startsWith('text/markdown')) throw new Error(`${response.url} did not answer with Markdown (HTTP ${response.status}).`)
    return response.text()
  }
  for (const file of files) {
    const found = await readFile(path.join(source, file), 'utf8').catch((error) => {
      if (error.code !== 'ENOENT') throw error
    })
    if (found !== undefined) return found
  }
  throw new Error(`${source} has no ${files.join(' or ')}.`)
}

const copies = await Promise.all(
  pages.map(async (page) => {
    const copy = (await text(page))
      .replace(/<!-- people -->[\s\S]*?<!-- \/people -->/g, '')
      .replace(/\{\{(\w+)\}\}/g, (slot, key) => slots[key] ?? slot)
      .replace(/\n{3,}/g, '\n\n')
      .trim()
    if (!copy.startsWith('# ') || copy.includes('{{')) throw new Error(`${page.name} has no title or has an unfilled slot.`)
    return { name: page.name, copy: copy + '\n' }
  }),
)

for (const { name, copy } of copies) await writeFile(new URL('../src/' + name, import.meta.url), copy)
console.log(`Copied ${copies.map(({ name }) => name).join(' and ')} from ${source}.`)
