/*
 * Post-build step: inline the bundled JS and CSS into dist/index.html.
 *
 * Browsers refuse to load <script type="module" src="..."> from file:// pages,
 * so a normal Vite build shows a blank page when index.html is double-clicked.
 * With everything inlined, dist/index.html works both when opened straight from
 * disk and when served by GitHub Pages.
 */
import { readFileSync, writeFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const htmlPath = join(dist, 'index.html');
let html = readFileSync(htmlPath, 'utf8');
const used = [];

html = html.replace(
  /<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/g,
  (_, file) => {
    used.push(file);
    return '';
  }
);

// Put the script at the end of <body> so #root exists when it runs.
const scripts = used.map((file) => {
  const js = readFileSync(join(dist, file), 'utf8').replace(/<\/script/gi, '<\\/script');
  return `<script type="module">${js}</script>`;
});
html = html.replace('</body>', () => `${scripts.join('\n')}\n  </body>`);

html = html.replace(
  /<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/g,
  (_, file) => {
    used.push(file);
    const css = readFileSync(join(dist, file), 'utf8').replace(/<\/style/gi, '<\\/style');
    return `<style>${css}</style>`;
  }
);

if (!used.some((f) => f.endsWith('.js'))) {
  throw new Error('inline-build: no bundled script found in dist/index.html');
}

writeFileSync(htmlPath, html);
used.forEach((file) => rmSync(join(dist, file)));
const assets = join(dist, 'assets');
if (existsSync(assets) && readdirSync(assets).length === 0) rmSync(assets, { recursive: true });

console.log(`inline-build: inlined ${used.join(', ')} into dist/index.html`);
