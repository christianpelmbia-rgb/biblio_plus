import { defineComponent, nextTick, ref } from 'vue'
import { describe, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import BaseModal from '../BaseModal.vue'

const ModalHarness = defineComponent({
  components: { BaseModal },
  setup() {
    const open = ref(false)
    return {
      open,
      show: () => (open.value = true),
      close: () => (open.value = false),
    }
  },
  template: `
    <div>
      <button id="trigger" @click="show">Ouvrir</button>
      <BaseModal :open="open" title="Réservation" @close="close">
        <button id="modal-content">Continuer</button>
      </BaseModal>
    </div>
  `,
})

describe('BaseModal', () => {
  it('garde le focus dans la modale et le rend au déclencheur à la fermeture', async () => {
    const wrapper = mount(ModalHarness, { attachTo: document.body })

    wrapper.find('#trigger').element.focus()
    await wrapper.find('#trigger').trigger('click')
    await flushPromises()

    const modal = document.querySelector('.modal')
    const closeButton = document.querySelector('.modal__close')
    const contentButton = document.querySelector('#modal-content')

    expect(document.activeElement.className).toContain('modal__dialog')

    contentButton.focus()
    modal.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }))
    expect(document.activeElement).toBe(closeButton)

    closeButton.focus()
    modal.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true })
    )
    expect(document.activeElement).toBe(contentButton)

    closeButton.click()
    await nextTick()
    expect(document.activeElement).toBe(wrapper.find('#trigger').element)

    wrapper.unmount()
  })
})
