import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import BookView from '../BookView.vue'

const { replace } = vi.hoisted(() => ({ replace: vi.fn() }))

vi.mock('vue-router', async (importOriginal) => {
  const actual = await importOriginal()
  return { ...actual, useRouter: () => ({ replace }) }
})

describe('BookView', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    replace.mockReset()
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Erreur HTTP 503')))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('affiche une erreur de chargement au lieu de rediriger vers la 404', async () => {
    const wrapper = mount(BookView, {
      props: { id: '1' },
      global: { stubs: { RouterLink: true } },
    })

    await flushPromises()

    expect(wrapper.text()).toContain('Erreur HTTP 503')
    expect(wrapper.text()).toContain('Réessayer')
    expect(replace).not.toHaveBeenCalled()
  })
})
