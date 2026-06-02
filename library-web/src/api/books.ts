export interface Book {
  id: string
  title: string
  author: string
  year: number
}

export type CreateBookPayload = Omit<Book, 'id'>

const BASE_URL = 'http://localhost:3001/api/books'

export async function fetchBooks(): Promise<Book[]> {
  const res = await fetch(BASE_URL)
  if (!res.ok) throw new Error('Failed to fetch books')
  return res.json()
}

export async function createBook(payload: CreateBookPayload): Promise<Book> {
  console.log('call create')
  const res = await fetch(`${BASE_URL}/add-book`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('Failed to create book')
  return res.json()
}

export async function deleteBook(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete book')
}
