<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'
import { useDebounce } from '@/composables/useDebounce'
import BookList from '@/components/BookList.vue'
import BaseButton from '@/components/BaseButton.vue'

const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()
onMounted(load)

const initialCategory =
  typeof window !== 'undefined'
    ? new URLSearchParams(window.location.search).get('category') || ''
    : ''

const rawQuery = ref('')
const query = useDebounce(rawQuery, 300)
const category = ref(initialCategory)
const onlyAvailable = ref(false)
const sort = ref('title')
const page = ref(1)
const PER_PAGE = 8

const categories = computed(() => [...new Set(books.value.map((b) => b.category))])

const filtered = computed(() =>
  books.value
    .filter((b) => !category.value || b.category === category.value)
    .filter((b) => !onlyAvailable.value || b.available)
    .filter((b) =>
      (b.title + ' ' + b.author)
        .toLowerCase()
        .includes(query.value.trim().toLowerCase())
    )
    .sort((a, b) => {
      if (sort.value === 'year-asc') {
        return a.year - b.year || a.title.localeCompare(b.title, 'fr')
      }

      if (sort.value === 'year-desc') {
        return b.year - a.year || a.title.localeCompare(b.title, 'fr')
      }

      return a.title.localeCompare(b.title, 'fr', { sensitivity: 'base' })
    })
)

const pageCount = computed(() => Math.max(1, Math.ceil(filtered.value.length / PER_PAGE)))

const visible = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
)

const hasActiveFilters = computed(
  () => Boolean(rawQuery.value.trim() || category.value || onlyAvailable.value)
)

function resetFilters() {
  rawQuery.value = ''
  category.value = ''
  onlyAvailable.value = false
}

watch([query, category, onlyAvailable, sort], () => {
  page.value = 1
})
</script>

<template>
  <div class="catalogue-view">
    <header class="catalogue-view__header">
      <p class="catalogue-view__eyebrow">Collections Biblio+</p>
      <h1 class="catalogue-view__title">Catalogue des ouvrages</h1>
      <p class="catalogue-view__subtitle">
        Consultez l'ensemble de nos collections, filtrez par genre ou disponibilité et réservez votre exemplaire.
      </p>
    </header>

    <section class="catalogue-controls" aria-label="Filtres et tri du catalogue">
      <div class="catalogue-controls__top">
        <div class="catalogue-controls__field catalogue-controls__field--search">
          <label for="catalog-search" class="sr-only">Rechercher par titre ou auteur</label>
          <div class="search-wrap">
            <svg class="search-wrap__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              id="catalog-search"
              v-model="rawQuery"
              type="search"
              placeholder="Rechercher par titre, auteur…"
              class="control-input"
            />
          </div>
        </div>

        <div class="catalogue-controls__field">
          <label for="catalog-category" class="control-label">Catégorie :</label>
          <select id="catalog-category" v-model="category" class="control-select">
            <option value="">Toutes</option>
            <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
          </select>
        </div>

        <div class="catalogue-controls__field">
          <label for="catalog-sort" class="control-label">Trier par :</label>
          <select id="catalog-sort" v-model="sort" class="control-select">
            <option value="title">Titre (A à Z)</option>
            <option value="year-asc">Année (plus ancienne)</option>
            <option value="year-desc">Année (plus récente)</option>
          </select>
        </div>
      </div>

      <div class="catalogue-controls__bottom">
        <div class="category-pills" role="group" aria-label="Filtres rapides par catégorie">
          <button
            type="button"
            class="pill"
            :class="{ 'is-active': category === '' }"
            @click="category = ''"
          >
            Toutes
          </button>
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            class="pill"
            :class="{ 'is-active': category === c }"
            @click="category = c"
          >
            {{ c }}
          </button>
        </div>

        <label class="availability-toggle">
          <input v-model="onlyAvailable" type="checkbox" />
          <span>Disponibles uniquement</span>
        </label>
      </div>
    </section>

    <div v-if="!loading && !error" class="catalogue-meta">
      <p>
        <strong>{{ filtered.length }}</strong> livre{{ filtered.length > 1 ? 's' : '' }}
        <span v-if="hasActiveFilters"> dans la sélection filtrée</span>
        <span v-else> au catalogue</span>
      </p>
      <button
        v-if="hasActiveFilters"
        type="button"
        class="clear-filters-btn"
        @click="resetFilters"
      >
        Réinitialiser les filtres
      </button>
    </div>

    <div v-if="loading" class="status-card" role="status">
      <p>Chargement du catalogue en cours…</p>
    </div>

    <div v-else-if="error" class="status-card status-card--error" role="alert">
      <p>{{ error }}</p>
      <BaseButton variant="primary" @click="load">Réessayer</BaseButton>
    </div>

    <div v-else-if="!filtered.length" class="status-card">
      <p>Aucun résultat ne correspond à votre recherche.</p>
      <button type="button" class="reset-btn" @click="resetFilters">
        Réinitialiser les critères
      </button>
    </div>

    <div v-else>
      <BookList
        :books="visible"
        :favorites="favorites.ids"
        @toggle-favorite="favorites.toggle"
      />

      <nav v-if="pageCount > 1" class="pagination" aria-label="Pagination">
        <button
          type="button"
          class="pagination__btn"
          :disabled="page === 1"
          @click="page--"
        >
          ← Précédent
        </button>

        <div class="pagination__pages">
          <button
            v-for="p in pageCount"
            :key="p"
            type="button"
            class="pagination__num"
            :class="{ 'is-active': p === page }"
            :aria-current="p === page ? 'page' : undefined"
            @click="page = p"
          >
            {{ p }}
          </button>
        </div>

        <button
          type="button"
          class="pagination__btn"
          :disabled="page === pageCount"
          @click="page++"
        >
          Suivant →
        </button>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.catalogue-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-6) var(--space-4);
}

.catalogue-view__header {
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-4);
}

.catalogue-view__eyebrow {
  margin: 0 0 0.25rem;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent);
}

.catalogue-view__title {
  margin: 0 0 var(--space-2) 0;
  font-size: clamp(1.75rem, 3.2vw, 2.25rem);
  color: var(--color-primary);
}

.catalogue-view__subtitle {
  margin: 0;
  color: var(--color-muted);
  font-size: var(--fs-400);
}

.catalogue-controls {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  background: var(--color-surface);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  margin-bottom: var(--space-4);
}

.catalogue-controls__top {
  display: flex;
  gap: var(--space-4);
  align-items: center;
  flex-wrap: wrap;
}

.catalogue-controls__field {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.catalogue-controls__field--search {
  flex: 1;
  min-width: 240px;
}

.search-wrap {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
}

.search-wrap__icon {
  position: absolute;
  left: 0.85rem;
  width: 1.05rem;
  height: 1.05rem;
  color: var(--color-muted);
  pointer-events: none;
}

.control-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text);
  white-space: nowrap;
}

.control-input,
.control-select {
  padding: 0.55rem 0.9rem;
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
  font-family: inherit;
  font-size: 0.95rem;
}

.control-input {
  width: 100%;
  padding-left: 2.4rem;
}

.control-input:focus,
.control-select:focus {
  outline: 3px solid var(--color-primary);
  outline-offset: 1px;
}

.catalogue-controls__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
  padding-top: var(--space-2);
  border-top: 1px solid var(--color-border);
}

.category-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.pill {
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: var(--color-surface-alt);
  color: var(--color-text-secondary);
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
}

.pill:hover {
  border-color: var(--color-primary-border);
  color: var(--color-primary);
}

.pill.is-active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-primary-contrast);
}

.availability-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text);
  cursor: pointer;
}

.availability-toggle input {
  width: 1.05rem;
  height: 1.05rem;
  accent-color: var(--color-primary);
}

.catalogue-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-4);
  color: var(--color-muted);
  font-size: 0.92rem;
}

.catalogue-meta p {
  margin: 0;
}

.clear-filters-btn {
  background: transparent;
  border: none;
  color: var(--color-primary);
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.status-card {
  text-align: center;
  padding: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin: var(--space-6) 0;
  color: var(--color-muted);
}

.status-card--error {
  color: var(--color-danger);
  background: var(--color-danger-soft);
  border-color: rgba(179, 38, 30, 0.25);
}

.reset-btn {
  margin-top: var(--space-2);
  background: transparent;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
  padding: var(--space-2) var(--space-4);
  border-radius: 999px;
  cursor: pointer;
  font-weight: 600;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: var(--space-6);
  padding: var(--space-4) 0;
}

.pagination__pages {
  display: flex;
  gap: 0.35rem;
}

.pagination__btn,
.pagination__num {
  padding: 0.45rem 0.9rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  border-radius: 999px;
  cursor: pointer;
  font-weight: 600;
  font-family: inherit;
  font-size: 0.9rem;
  transition: all 0.18s ease;
}

.pagination__num {
  min-width: 2.3rem;
  padding: 0.45rem 0.65rem;
}

.pagination__btn:hover:not(:disabled),
.pagination__num:hover:not(.is-active) {
  background: var(--color-primary-soft);
  border-color: var(--color-primary-border);
  color: var(--color-primary);
}

.pagination__num.is-active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-primary-contrast);
}

.pagination__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
