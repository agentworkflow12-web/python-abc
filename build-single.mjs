// Builds one self-contained HTML file that runs by double-click on Windows
// (no server, no install). Reads the same sources the PWA uses.
import { readFileSync, writeFileSync } from 'node:fs'

const html = readFileSync('docs/index.html', 'utf8')
const lessons = readFileSync('docs/lessons.js', 'utf8').replace(/^export\s+/m, '')

let out = html.replace(/^\s*import\s*\{[^}]*\}\s*from\s*['"]\.\/lessons\.js['"];?\s*$/m, '')
out = out.replace('<script type="module">', `<script type="module">\n${lessons}`)
out = out.replace(/<link rel="manifest"[^>]*>/, '')
out = out.replace(/<script>\s*if \('serviceWorker' in navigator\)[\s\S]*?<\/script>/, '')

writeFileSync('PythonABC.html', out)
console.log(`built PythonABC.html ${(out.length / 1024).toFixed(1)} KB`)
