// Puts the server-rendered page into dist/index.html, then removes the temporary SSR build.
// Runs as the last step of `npm run build`.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const { render } = await import(`${root}dist-ssr/entry-server.js`)
const file = `${root}dist/index.html`
const html = await readFile(file, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('prerender: <div id="root"></div> not found in dist/index.html')
await writeFile(file, html.replace(marker, `<div id="root">${render()}</div>`))
await rm(`${root}dist-ssr`, { recursive: true, force: true })
console.log('prerender: page content written into dist/index.html')
