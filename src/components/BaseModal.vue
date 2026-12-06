<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({ open: Boolean, title: String })
const emit = defineEmits(['close'])
const dialog = ref(null)
let previousFocus = null

function trapFocus(event) {
  const focusable = dialog.value?.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )

  if (!focusable?.length) {
    event.preventDefault()
    dialog.value?.focus()
    return
  }

  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      previousFocus = document.activeElement
      await nextTick()
      dialog.value?.focus()
    } else if (previousFocus instanceof HTMLElement) {
      previousFocus.focus()
      previousFocus = null
    }
  }
)
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="open"
        class="modal"
        @click.self="emit('close')"
        @keydown.esc="emit('close')"
        @keydown.tab="trapFocus"
      >
        <div
          ref="dialog"
          class="modal__dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          tabindex="-1"
        >
          <div class="modal__header">
            <h2 id="modal-title" class="modal__title">{{ title }}</h2>
            <button
              type="button"
              class="modal__close"
              aria-label="Fermer la boîte de dialogue"
              @click="emit('close')"
            >
              ✕
            </button>
          </div>

          <div class="modal__body">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.22s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  background: rgba(12, 19, 29, 0.64);
  backdrop-filter: blur(4px);
  padding: var(--space-4);
}

.modal__dialog {
  width: 100%;
  max-width: 32rem;
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--color-border);
  outline: none;
}

.modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-2);
}

.modal__title {
  margin: 0;
  font-size: 1.35rem;
  color: var(--color-primary);
}

.modal__close {
  background: transparent;
  border: 1px solid transparent;
  font-size: 1.1rem;
  cursor: pointer;
  color: var(--color-muted);
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.modal__close:hover,
.modal__close:focus-visible {
  color: var(--color-text);
  background: var(--color-surface-alt);
}
</style>
