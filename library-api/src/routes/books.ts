import { Router, type Request, type Response } from 'express'
import * as booksService from '../services/books.js'

export const booksRouter = Router()

/**
 * @openapi
 * /api/books/add-book:
 *   post:
 *     summary: Create a new book
 *     description: Adds a new book to the library
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, author, year]
 *             properties:
 *               title:
 *                 type: string
 *                 example: Dom Casmurro
 *               author:
 *                 type: string
 *                 example: Machado de Assis
 *               year:
 *                 type: integer
 *                 example: 1899
 *     responses:
 *       201:
 *         description: Book created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
booksRouter.post('/add-book', (req: Request, res: Response) => {
  const { title, author, year } = req.body

  if (!title || !author || year == null) {
    res.status(400).json({ error: 'Missing required fields: title, author, year' })
    return
  }

  const book = booksService.create({ title, author, year: Number(year) })
  res.status(201).json(book)
})

/**
 * @openapi
 * /api/books:
 *   get:
 *     summary: List all books
 *     description: Returns an array of all books in the library
 *     responses:
 *       200:
 *         description: List of books
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 */
booksRouter.get('/', (_req: Request, res: Response) => {
  const books = booksService.getAll()
  res.json(books)
})

/**
 * @openapi
 * /api/books/{id}:
 *   delete:
 *     summary: Delete a book
 *     description: Removes a book from the library by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The book ID
 *     responses:
 *       204:
 *         description: Book deleted
 *       404:
 *         description: Book not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
booksRouter.delete('/:id', (req: Request, res: Response) => {
  const id = req.params.id as string
  const deleted = booksService.remove(id)

  if (!deleted) {
    res.status(404).json({ error: 'Book not found' })
    return
  }

  res.status(204).send()
})
