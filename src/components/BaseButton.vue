<script setup>
defineProps({
  variant: { type: String, default: 'primary' }, // primary | ghost | light | danger
  to: { type: [String, Object], default: null },
})
</script>

<template>
  <component
    :is="to ? 'RouterLink' : 'button'"
    :to="to"
    :class="['btn', 'btn--' + variant]"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: 0.6rem 1.25rem;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: 999px;
  cursor: pointer;
  text-decoration: none;
  border: 1.5px solid transparent;
  transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease, border-color 0.18s ease;
}

.btn--primary {
  background: var(--color-primary);
  color: var(--color-primary-contrast);
  border-color: var(--color-primary);
  box-shadow: 0 4px 12px rgba(20, 90, 65, 0.22);
}

.btn--primary:hover:not(:disabled) {
  background: var(--color-primary-hover);
  border-color: var(--color-primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 7px 16px rgba(20, 90, 65, 0.28);
}

.btn--ghost {
  background: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary-border);
}

.btn--ghost:hover:not(:disabled) {
  background: var(--color-primary-soft);
  border-color: var(--color-primary);
  transform: translateY(-1px);
}

.btn--light {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.42);
  backdrop-filter: blur(6px);
}

.btn--light:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.22);
  border-color: #ffffff;
  transform: translateY(-1px);
}

.btn--danger {
  background: var(--color-danger-soft);
  color: var(--color-danger);
  border-color: rgba(179, 38, 30, 0.28);
}

.btn--danger:hover:not(:disabled) {
  background: var(--color-danger);
  color: #ffffff;
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.btn:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}
</style>
