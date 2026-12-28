import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'

const PORT = 8080
const site = join(import.meta.dirname, '../../site')

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
}

/** Local preview only; GitHub Pages serves the published website. */
createServer(async ({ url = '/' }, response) => {
  const { pathname } = new URL(url, 'http://localhost')
  // normalize() on an absolute path removes "..", so requests cannot leave the site folder
  const file = pathname.endsWith('/') ? `${pathname}index.html` : pathname
  const path = join(site, normalize(file))
  try {
    const content = await readFile(path)
    const type = CONTENT_TYPES[extname(path)] ?? 'application/octet-stream'
    response.writeHead(200, { 'Content-Type': type }).end(content)
  } catch {
    response.writeHead(404).end('Not found')
  }
}).listen(PORT, 'localhost', () => console.log(`http://localhost:${PORT}`))
