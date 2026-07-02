/**
 * Empaqueta el build de Vite (dist/) en UN solo HTML autocontenido:
 *   condor-analytics-standalone.html
 *
 * - CSS -> inline en <style>
 * - JS  -> inline como módulo en data-URI base64 (funciona al abrir el archivo
 *          con doble clic / file:// y evita el problema de "</script>" en el código)
 * - favicon -> data-URI (evita un 404 al abrir offline)
 *
 * Uso: `npm run build:standalone`
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

// ── JS como módulo en data-URI base64 ──
const jsMatch = html.match(/<script[^>]*src="([^"]+\.js)"[^>]*><\/script>/)
const jsRel = jsMatch[1].replace(/^\//, '')
const js = fs.readFileSync(path.join(dist, jsRel))
html = html.replace(
  jsMatch[0],
  `<script type="module" src="data:text/javascript;base64,${js.toString('base64')}"></script>`,
)

// ── CSS en <style> ──
const cssMatch = html.match(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/)
const cssRel = cssMatch[1].replace(/^\//, '')
const css = fs.readFileSync(path.join(dist, cssRel), 'utf8')
html = html.replace(cssMatch[0], `<style>${css}</style>`)

// ── favicon como data-URI ──
const favMatch = html.match(/<link[^>]*rel="icon"[^>]*href="([^"]+)"[^>]*\/?>/)
if (favMatch) {
  try {
    const favRel = favMatch[1].replace(/^\//, '')
    const svg = fs.readFileSync(path.join(dist, favRel))
    html = html.replace(
      favMatch[0],
      `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,${svg.toString('base64')}">`,
    )
  } catch {
    html = html.replace(favMatch[0], '')
  }
}

const out = path.join(root, 'condor-analytics-standalone.html')
fs.writeFileSync(out, html)
console.log('✓ Generado:', path.basename(out), '·', (fs.statSync(out).size / 1024 / 1024).toFixed(2), 'MB')
