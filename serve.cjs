// Запуск из папки проекта: node serve.cjs
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon'
}
const files = new Set([
  'index.html', 'watch-format.js', 'sw.js', 'manifest.json', 'site.webmanifest',
  'apple-touch-icon.png', 'favicon-96x96.png', 'favicon.ico', 'favicon.svg', 'icon.svg',
  'web-app-manifest-192x192.png', 'web-app-manifest-512x512.png'
])
const port = Number(process.argv[2] || 4173)
http.createServer((req, res) => {
  const name = req.url.split('?')[0].slice(1) || 'index.html'
  if (!['GET', 'HEAD'].includes(req.method) || !files.has(name)) {
    res.writeHead(404).end()
    return
  }
  fs.readFile(path.join(__dirname, name), (error, data) => {
    if (error) return res.writeHead(404).end()
    res.writeHead(200, {
      'Content-Type': types[path.extname(name)], 'Content-Length': data.length,
      'Cache-Control': 'no-store'
    })
    res.end(req.method === 'HEAD' ? undefined : data)
  })
}).listen(port, '127.0.0.1', () => console.log('Tutor   http://127.0.0.1:' + port + '/'))
