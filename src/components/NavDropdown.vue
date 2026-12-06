<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <li
    class="nav__item"
    @mouseenter="open = true"
    @mouseleave="open = false"
    @keydown.esc="open = false"
  >
    <button
      type="button"
      class="nav__btn"
      aria-haspopup="true"
      :aria-expanded="open"
      @click="open = !open"
    >
      Services
      <svg class="nav__chevron" :class="{ 'is-open': open }" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z" clip-rule="evenodd" />
      </svg>
    </button>
    <Transition name="fade">
      <ul v-if="open" class="nav__submenu">
        <li>
          <RouterLink to="/catalogue" @click="open = false">
            <span class="nav__submenu-title">Catalogue complet</span>
            <span class="nav__submenu-desc">Rechercher et filtrer les ouvrages</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/favoris" @click="open = false">
            <span class="nav__submenu-title">Mes favoris</span>
            <span class="nav__submenu-desc">Liste de lecture enregistrée</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/favoris#reservations" @click="open = false">
            <span class="nav__submenu-title">Mes réservations</span>
            <span class="nav__submenu-desc">Suivre et gérer mes retraits</span>
          </RouterLink>
        </li>
        <li>
          <RouterLink to="/contact" @click="open = false">
            <span class="nav__submenu-title">Horaires & contact</span>
            <span class="nav__submenu-desc">Contacter les bibliothécaires</span>
          </RouterLink>
        </li>
      </ul>
    </Transition>
  </li>
</template>

<style scoped>
.nav__item {
  position: relative;
  list-style: none;
}

.nav__btn {
  background: transparent;
  border: none;
  color: inherit;
  font-family: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.nav__chevron {
  width: 1rem;
  height: 1rem;
  transition: transform 0.2s ease;
}

.nav__chevron.is-open {
  transform: rotate(180deg);
}

.nav__submenu {
  position: absolute;
  top: calc(100% + 0.45rem);
  left: 0;
  min-width: 16.5rem;
  background: var(--color-surface);
  color: var(--color-text);
  border-radius: var(--radius);
  box-shadow: var(--shadow-lg);
  list-style: none;
  padding: 0.45rem;
  margin: 0;
  z-index: 60;
  border: 1px solid var(--color-border);
}

.nav__submenu li a {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding: 0.6rem 0.75rem;
  border-radius: calc(var(--radius) - 0.2rem);
  color: var(--color-text);
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav__submenu li a:hover,
.nav__submenu li a:focus-visible {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.nav__submenu-title {
  font-size: 0.9rem;
  font-weight: 600;
}

.nav__submenu-desc {
  font-size: 0.78rem;
  color: var(--color-muted);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 820px) {
  .nav__submenu {
    position: static;
    margin-top: 0.25rem;
    box-shadow: none;
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.15);
  }

  .nav__submenu li a {
    color: #ffffff;
  }

  .nav__submenu-desc {
    color: rgba(255, 255, 255, 0.72);
  }
}
</style>
