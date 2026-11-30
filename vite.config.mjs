import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function localContactApiPlugin() {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, message: 'Method Not Allowed' }))
          return
        }

        try {
          const chunks = []
          for await (const chunk of req) {
            chunks.push(chunk)
          }
          const rawBody = Buffer.concat(chunks).toString('utf8')

          const { POST } = await import('./api/contact.mjs')
          const webReq = new Request('http://localhost/api/contact', {
            method: 'POST',
            headers: { 'content-type': req.headers['content-type'] || 'application/json' },
            body: rawBody,
          })

          const webRes = await POST(webReq)
          res.statusCode = webRes.status
          webRes.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(await webRes.text())
        } catch (err) {
          console.error('Local /api/contact error:', err)
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, message: 'Internal server error' }))
        }
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  Object.assign(process.env, env)

  return {
    plugins: [react(), localContactApiPlugin()],
    base: './', // 👈 this fixes the blank page on deployment
  }
})
