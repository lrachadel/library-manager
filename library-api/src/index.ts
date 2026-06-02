import express from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import { swaggerSpec } from './swagger.js'
import { booksRouter } from './routes/books.js'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.get('/api-docs.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/json')
  res.send(swaggerSpec)
})

/**
 * @openapi
 * /:
 *   get:
 *     summary: Root endpoint
 *     description: Returns the application name and running status
 *     responses:
 *       200:
 *         description: Application info
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 name:
 *                   type: string
 *                   example: Library Manager
 *                 status:
 *                   type: string
 *                   example: running
 */
app.get('/', (_req, res) => {
  res.json({ name: 'Library Manager', status: 'running' })
})

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Health check
 *     description: Returns the API health status
 *     responses:
 *       200:
 *         description: Health status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 */
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/books', booksRouter)

app.listen(PORT, () => {
  console.log(`Library API running at http://localhost:${PORT}`)
})
