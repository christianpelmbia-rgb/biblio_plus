import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

function createContactMiddleware() {
  return (req, res, next) => {
    const reqPath = (req.url || '').split('?')[0]
    if (req.method !== 'POST' || reqPath !== '/') {
      next()
      return
    }

    const chunks = []
    let totalLength = 0
    req.setEncoding('utf8')

    req.on('data', (chunk) => {
      totalLength += chunk.length
      if (totalLength <= 64 * 1024) {
        chunks.push(chunk)
      }
    })

    req.on('end', () => {
      const rawBody = chunks.join('')
      const params = new URLSearchParams(rawBody)

      if (params.get('form-name') !== 'contact') {
        next()
        return
      }

      if (params.get('bot-field')) {
        res.statusCode = 400
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ ok: false, error: 'Invalid submission' }))
        return
      }

      const name = (params.get('name') || '').trim()
      const email = (params.get('email') || '').trim()
      const message = (params.get('message') || '').trim()

      if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
        res.statusCode = 400
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ ok: false, error: 'Validation failed' }))
        return
      }

      console.info(`[Biblio+ Contact] Message reçu de ${name} <${email}> : ${message}`)

      res.statusCode = 200
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ ok: true }))
    })
  }
}

function localContactFormPlugin() {
  const middleware = createContactMiddleware()
  return {
    name: 'biblio-local-contact-form',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    localContactFormPlugin(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
