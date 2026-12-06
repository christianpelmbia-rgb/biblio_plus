<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'
import { useReservationsStore } from '@/stores/reservations'
import { useTheme } from '@/composables/useTheme'
import NavDropdown from '@/components/NavDropdown.vue'

const favorites = useFavoritesStore()
const reservations = useReservationsStore()
const { isDarkActive, toggleTheme } = useTheme()
const route = useRoute()

const mobileOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  }
)
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__brand">
        <span class="app-header__mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M2 6.5C2 5.1 3.1 4 4.5 4H11a2 2 0 0 1 2 2v13a1.5 1.5 0 0 0-1.5-1.5H4.5A2.5 2.5 0 0 0 2 20V6.5z" />
            <path d="M22 6.5C22 5.1 20.9 4 19.5 4H13a2 2 0 0 0-2 2v13a1.5 1.5 0 0 1 1.5-1.5h7A2.5 2.5 0 0 1 22 20V6.5z" />
          </svg>
        </span>
        <span class="app-header__brand-text">
          <span class="app-header__logo">Biblio+</span>
          <span class="app-header__tagline">Médiathèque municipale</span>
        </span>
      </RouterLink>

      <div class="app-header__controls">
        <nav
          id="primary-navigation"
          aria-label="Navigation principale"
          class="app-header__nav-wrap"
          :class="{ 'is-open': mobileOpen }"
        >
          <ul class="app-header__nav">
            <li><RouterLink to="/">Accueil</RouterLink></li>
            <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
            <NavDropdown />
            <li>
              <RouterLink to="/favoris" class="app-header__fav-link">
                Favoris
                <span class="badge" aria-label="nombre de favoris">
                  {{ favorites.count }}
                </span>
              </RouterLink>
            </li>
            <li v-if="reservations.count > 0">
              <RouterLink to="/favoris#reservations" class="app-header__fav-link">
                Réservations
                <span class="badge badge--accent" aria-label="nombre de réservations">
                  {{ reservations.count }}
                </span>
              </RouterLink>
            </li>
            <li><RouterLink to="/contact">Contact</RouterLink></li>
          </ul>
        </nav>

        <button
          type="button"
          class="icon-btn"
          :aria-label="isDarkActive() ? 'Passer au thème clair' : 'Passer au thème sombre'"
          :title="isDarkActive() ? 'Thème clair' : 'Thème sombre'"
          @click="toggleTheme"
        >
          <svg v-if="isDarkActive()" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
          </svg>
        </button>

        <button
          type="button"
          class="icon-btn mobile-toggle"
          aria-controls="primary-navigation"
          :aria-expanded="mobileOpen"
          :aria-label="mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="6" y1="18" x2="18" y2="6" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: linear-gradient(115deg, rgba(11, 47, 34, 0.96), rgba(20, 90, 65, 0.95));
  backdrop-filter: blur(12px);
  color: #ffffff;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: 0 6px 24px rgba(10, 20, 16, 0.14);
}

.app-header__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0.75rem clamp(1rem, 3vw, 2rem);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
}

.app-header a {
  color: inherit;
  text-decoration: none;
}

.app-header__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  white-space: nowrap;
}

.app-header__mark {
  display: grid;
  place-items: center;
  width: 2.45rem;
  height: 2.45rem;
  border-radius: 0.7rem;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.28);
  color: #f8f7f3;
}

.app-header__mark svg {
  width: 1.3rem;
  height: 1.3rem;
}

.app-header__brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.app-header__logo {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.app-header__tagline {
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.76);
  font-weight: 500;
}

.app-header__controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.app-header__nav {
  display: flex;
  gap: 0.2rem;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: center;
}

.app-header__nav > li > a,
.app-header__nav :deep(.nav__btn) {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.8rem;
  border-radius: 0.6rem;
  color: rgba(255, 255, 255, 0.92);
  font: inherit;
  font-size: 0.92rem;
  font-weight: 500;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.app-header__nav > li > a:hover,
.app-header__nav > li > a:focus-visible,
.app-header__nav :deep(.nav__btn:hover),
.app-header__nav :deep(.nav__btn:focus-visible) {
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  text-decoration: none;
}

.app-header__nav > li > a.router-link-active {
  font-weight: 700;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.2);
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  color: #145a41;
  font-size: 0.72rem;
  font-weight: 700;
  border-radius: 999px;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  margin-left: 0.4rem;
  line-height: 1;
}

.badge--accent {
  background: #fbbf24;
  color: #1e293b;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.6rem;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.18s ease;
}

.icon-btn:hover,
.icon-btn:focus-visible {
  background: rgba(255, 255, 255, 0.2);
}

.icon-btn svg {
  width: 1.1rem;
  height: 1.1rem;
}

.mobile-toggle {
  display: none;
}

@media (max-width: 820px) {
  .mobile-toggle {
    display: inline-flex;
  }

  .app-header__nav-wrap {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #0d3a2a;
    border-bottom: 1px solid rgba(255, 255, 255, 0.16);
    padding: var(--space-4);
    box-shadow: 0 14px 28px rgba(0, 0, 0, 0.25);
  }

  .app-header__nav-wrap.is-open {
    display: block;
  }

  .app-header__nav {
    flex-direction: column;
    align-items: stretch;
    gap: 0.35rem;
  }

  .app-header__nav > li > a,
  .app-header__nav :deep(.nav__btn) {
    width: 100%;
    justify-content: space-between;
    padding: 0.65rem 0.9rem;
  }
}
</style>
