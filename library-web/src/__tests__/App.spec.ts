import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('mounts renders Library Manager heading', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Library Manager')
  })
})
