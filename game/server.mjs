import './build.mjs'
import { createServer } from 'node:http'
import { networkInterfaces } from 'node:os'
import { readFile } from 'node:fs/promises'
const port = Number(process.env.PORT || 4173)
createServer(async (req, res) => {
  if (!['/', '/index.html'].includes(req.url.split('?')[0])) return res.writeHead(404).end()
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(await readFile('../index.html'))
}).listen(port, '0.0.0.0', () => {
  for (const addr of Object.values(networkInterfaces()).flat())
    if (addr.family === 'IPv4') console.log('http://' + addr.address + ':' + port)
})
