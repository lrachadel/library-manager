export interface Book {
  id: string
  title: string
  author: string
  year: number
}

export type CreateBookPayload = Omit<Book, 'id'>
