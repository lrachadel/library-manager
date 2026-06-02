import { nanoid } from 'nanoid'
import type { Book, CreateBookPayload } from '../types.js'

const books: Book[] = []

export function getAll(): Book[] {
  return books
}

export function getById(id: string): Book | undefined {
  return books.find((b) => b.id === id)
}

export function create(payload: CreateBookPayload): Book {
  const book: Book = { id: nanoid(), ...payload }
  books.push(book)
  return book
}

export function remove(id: string): boolean {
  const index = books.findIndex((b) => b.id === id)
  if (index === -1) return false
  books.splice(index, 1)
  return true
}
