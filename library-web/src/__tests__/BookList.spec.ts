import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BookList from '@/components/BookList.vue'
import type { Book } from '@/api/books'

const books: Book[] = [
  { id: '1', title: 'Dom Casmurro', author: 'Machado de Assis', year: 1899 },
  { id: '2', title: '1984', author: 'George Orwell', year: 1949 },
]

describe('BookList', () => {
  it('renders book cards with title, author and year', () => {
    const wrapper = mount(BookList, { props: { books } })
    expect(wrapper.text()).toContain('Dom Casmurro')
    expect(wrapper.text()).toContain('Machado de Assis')
    expect(wrapper.text()).toContain('1899')
    expect(wrapper.text()).toContain('1984')
    expect(wrapper.text()).toContain('George Orwell')
    expect(wrapper.text()).toContain('1949')
  })

  it('emits delete event with book id', async () => {
    const wrapper = mount(BookList, { props: { books } })
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.emitted('delete')).toHaveLength(1)
    expect(wrapper.emitted('delete')![0]).toEqual(['1'])
  })
})
