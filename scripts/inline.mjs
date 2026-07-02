/**
 * Empaqueta el build de Vite (dist/) en UN solo HTML autocontenido:
 *   condor-analytics-standalone.html
 *
 * - CSS -> inline en <style>
 * - JS  -> inline como módulo en data-URI base64 (funciona al abrir el archivo
 *          con doble clic / file:// y evita el problema de "</script>" en el código)
 * - Chunks async (p. ej. el globo, cargado con import() dinámico) -> también
 *   se inlinean como data-URI, y la ruta relativa dentro del bundle principal
 *   se reescribe para apuntar a esa data-URI. Es necesario porque un import()
 *   con ruta RELATIVA no tiene base que resolver dentro de una data-URI
 *   (a diferencia de una URL absoluta como una data-URI, que sí funciona).
 * - favicon -> data-URI (evita un 404 al abrir offline)
 *
 * Uso: `npm run build:standalone`
 */
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

// ── JS principal ──
const jsMatch = html.match(/<script[^>]*src="([^"]+\.js)"[^>]*><\/script>/)
const jsRel = jsMatch[1].replace(/^\//, '')
let jsCode = fs.readFileSync(path.join(dist, jsRel), 'utf8')

// ── Inlinear chunks referenciados por import() dinámico dentro del JS ──
// Vite genera algo como: import(`./globe.gl-XXXX.js`) o import("./nombre.js")
const chunkRefRe = /import\((`|'|")\.\/([^`'"]+\.js)\1\)/g
let m
const seen = new Set()
while ((m = chunkRefRe.exec(jsCode))) {
  const [full, quote, chunkFile] = m
  if (seen.has(chunkFile)) continue
  seen.add(chunkFile)
  const chunkPath = path.join(dist, 'assets', chunkFile)
  if (!fs.existsSync(chunkPath)) continue
  const chunkB64 = fs.readFileSync(chunkPath).toString('base64')
  const dataUri = `data:text/javascript;base64,${chunkB64}`
  // Reemplaza únicamente esta referencia relativa por la data-URI absoluta.
  jsCode = jsCode.split(full).join(`import(${quote}${dataUri}${quote})`)
  console.log('  ↳ inlineado chunk async:', chunkFile)
}

html = html.replace(
  jsMatch[0],
  `<script type="module" src="data:text/javascript;base64,${Buffer.from(jsCode, 'utf8').toString('base64')}"></script>`,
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
