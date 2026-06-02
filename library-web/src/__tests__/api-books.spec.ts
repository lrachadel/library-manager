import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchBooks } from '@/api/books'

beforeEach(() => {
  vi.restoreAllMocks()
})

describe('api/books', () => {
  it('fetchBooks throws on non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, { status: 500 }),
    )

    await expect(fetchBooks()).rejects.toThrow('Failed to fetch books')
  })

  it('fetchBooks returns books on ok response', async () => {
    const data = [{ id: '1', title: 'Dom Casmurro', author: 'Machado de Assis', year: 1899 }]
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(data), { status: 200 }),
    )

    const result = await fetchBooks()
    expect(result).toEqual(data)
  })
})
