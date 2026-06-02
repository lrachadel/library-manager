import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BookForm from '@/components/BookForm.vue'

describe('BookForm', () => {
  it('emits submit event with form data', async () => {
    const wrapper = mount(BookForm)

    await wrapper.find('input[placeholder="Title"]').setValue('Dom Casmurro')
    await wrapper.find('input[placeholder="Author"]').setValue('Machado de Assis')
    await wrapper.find('input[placeholder="Year"]').setValue(1899)
    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.emitted('submit')).toHaveLength(1)
    expect(wrapper.emitted('submit')![0]).toEqual([
      { title: 'Dom Casmurro', author: 'Machado de Assis', year: 1899 },
    ])
  })
})
