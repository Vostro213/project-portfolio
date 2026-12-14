import { createServer } from 'vite'
import { renderToString } from 'react-dom/server'
import { createElement } from 'react'
import { readFile, writeFile } from 'node:fs/promises'

const sections = [
  ['Home', './src/components/Hero.jsx', {}],
  ['Web Notes', './src/components/WebNotes.jsx', {}],
  ['Story', './src/components/StorySequence.jsx', {}],
  ['About', './src/components/About.jsx', {}],
  ['Journey', './src/components/Timeline.jsx', {}],
  ['Skills', './src/components/Skills.jsx', {}],
  ['Approach', './src/components/Approach.jsx', {}],
  ['Work', './src/components/Projects.jsx', {}],
  ['Footer', './src/components/Footer.jsx', { contactPage: false }],
]

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

const { PreferencesProvider } = await server.ssrLoadModule('./src/lib/preferences.jsx')

let body = ''
let rendered = 0

for (const [name, path, props] of sections) {
  const mod = await server.ssrLoadModule(path)
  const Component = mod.default
  if (typeof Component !== 'function') throw new Error(`${name}: no default export`)

  body += renderToString(
    createElement(
      PreferencesProvider,
      null,
      createElement(Component, { onNavigate: () => {}, ...props })
    )
  )
  rendered++
}

await server.close()

const indexPath = 'dist/index.html'
const html = await readFile(indexPath, 'utf8')
const marker = '<div id="root"></div>'

if (!html.includes(marker)) {
  throw new Error('Empty root container not found in dist/index.html')
}

const replacement = `<div id="root"><div class="shell" data-theme="dark">${body}</div></div>`
await writeFile(indexPath, html.replace(marker, replacement))

console.log(`Prerendered ${rendered} sections into dist/index.html`)
