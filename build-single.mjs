// Builds one self-contained HTML file that runs by double-click on Windows
// (no server, no install). Inlines lessons.js into index.html.
import fs from 'node:fs';

let html = fs.readFileSync('index.html', 'utf8');
let lessons = fs.readFileSync('lessons.js', 'utf8').replace(/^\s*export\s+/m, '');

html = html.replace(/^\s*import \{ LESSONS \} from '\.\/lessons\.js';\s*$/m, '');
html = html.replace('<script type="module">', '<script type="module">\n' + lessons);

fs.writeFileSync('PythonABC.html', html);
console.log('built PythonABC.html', (html.length / 1024).toFixed(1) + ' KB');
