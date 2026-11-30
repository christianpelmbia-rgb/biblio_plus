<script setup>
import { useFavoritesStore } from '@/stores/favorites'
import NavDropdown from '@/components/NavDropdown.vue'

const favorites = useFavoritesStore()
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="app-header__logo">Biblio+</RouterLink>
    <nav aria-label="Navigation principale">
      <ul class="app-header__nav">
        <li><RouterLink to="/">Accueil</RouterLink></li>
        <NavDropdown />
        <li>
          <RouterLink to="/favoris" class="app-header__fav-link">
            Favoris
            <span class="badge" aria-label="nombre de favoris">
              {{ favorites.count }}
            </span>
          </RouterLink>
        </li>
        <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
        <li><RouterLink to="/contact">Contact</RouterLink></li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  padding: 0.85rem clamp(1rem, 4vw, 3rem);
  background: linear-gradient(115deg, #124b38, #207657);
  color: var(--color-primary-contrast);
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.14);
}

.app-header a {
  color: inherit;
  text-decoration: none;
}

.app-header__logo {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.app-header__logo::before {
  content: 'B+';
  display: grid;
  width: 2.2rem;
  height: 2.2rem;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 0.7rem;
  background: rgba(255, 255, 255, 0.13);
  font-size: 0.8rem;
}

.app-header__nav {
  display: flex;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: center;
}

.app-header__nav > li > a,
.app-header__nav :deep(.nav__btn) {
  padding: 0.55rem 0.75rem;
  border-radius: 0.65rem;
  color: inherit;
  font: inherit;
  font-size: 0.94rem;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.app-header__nav > li > a {
  display: inline-flex;
  align-items: center;
}

.app-header__nav > li > a:hover,
.app-header__nav > li > a:focus-visible,
.app-header__nav :deep(.nav__btn:hover),
.app-header__nav :deep(.nav__btn:focus-visible) {
  background: rgba(255, 255, 255, 0.14);
  text-decoration: none;
}

.app-header__nav > li > a.router-link-active {
  font-weight: 700;
  background: rgba(255, 255, 255, 0.18);
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface);
  color: var(--color-primary);
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: 999px;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  margin-left: 0.35rem;
  line-height: 1;
}

@media (max-width: 760px) {
  .app-header {
    position: relative;
    flex-direction: column;
    padding: var(--space-4);
  }

  .app-header__nav {
    justify-content: center;
    flex-wrap: wrap;
  }
}

@media (max-width: 420px) {
  .app-header__nav > li > a,
  .app-header__nav :deep(.nav__btn) {
    padding: 0.45rem 0.55rem;
    font-size: 0.88rem;
  }
}
</style>
