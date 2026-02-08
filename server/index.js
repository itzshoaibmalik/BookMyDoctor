import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())

// Health / API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'BookMyDoctor API' })
})

// Serve built React app in production (when client/dist exists)
const clientBuild = path.join(__dirname, '..', 'client', 'dist')
if (fs.existsSync(clientBuild)) {
  app.use(express.static(clientBuild))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next()
    res.sendFile(path.join(clientBuild, 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
