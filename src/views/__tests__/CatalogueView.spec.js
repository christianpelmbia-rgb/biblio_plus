import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import CatalogueView from '../CatalogueView.vue'

const books = [
  { id: 1, title: 'Livre B', author: 'Auteur B', category: 'Roman', year: 2000, available: true, cover: '' },
  { id: 2, title: 'Livre A', author: 'Auteur A', category: 'Roman', year: 1980, available: true, cover: '' },
  { id: 3, title: 'Livre C', author: 'Auteur C', category: 'Roman', year: 2020, available: true, cover: '' },
]

describe('CatalogueView', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => books,
      })
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  async function mountCatalogue() {
    const wrapper = mount(CatalogueView, {
      global: {
        stubs: {
          RouterLink: { template: '<a><slot /></a>' },
        },
      },
    })
    await flushPromises()
    return wrapper
  }

  it('trie les livres de l’année la plus ancienne à la plus récente', async () => {
    const wrapper = await mountCatalogue()

    await wrapper.find('#catalog-sort').setValue('year-asc')

    expect(wrapper.findAll('.book-card__title').map(title => title.text())).toEqual([
      'Livre A',
      'Livre B',
      'Livre C',
    ])
  })

  it('trie les livres de l’année la plus récente à la plus ancienne', async () => {
    const wrapper = await mountCatalogue()

    await wrapper.find('#catalog-sort').setValue('year-desc')

    expect(wrapper.findAll('.book-card__title').map(title => title.text())).toEqual([
      'Livre C',
      'Livre B',
      'Livre A',
    ])
  })
})
