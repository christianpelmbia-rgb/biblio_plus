<script setup>
import { computed, onMounted } from 'vue'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'
import { useReservationsStore } from '@/stores/reservations'
import BookList from '@/components/BookList.vue'
import BaseButton from '@/components/BaseButton.vue'

const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()
const reservations = useReservationsStore()

onMounted(load)

const list = computed(() =>
  books.value.filter((b) => favorites.has(b.id))
)
</script>

<template>
  <div class="favorites-view">
    <header class="favorites-view__header">
      <p class="favorites-view__eyebrow">Espace lecteur</p>
      <h1 class="favorites-view__title">Mes Livres Favoris</h1>
      <p class="favorites-view__subtitle">
        Retrouvez ici votre liste de lecture personnelle ainsi que vos réservations en cours.
      </p>
    </header>

    <section aria-label="Liste des favoris">
      <div v-if="loading" class="status-card" role="status">
        <p>Chargement de vos favoris…</p>
      </div>

      <div v-else-if="error" class="status-card status-card--error" role="alert">
        <p>{{ error }}</p>
        <BaseButton variant="primary" @click="load">Réessayer</BaseButton>
      </div>

      <div v-else-if="list.length === 0" class="status-card">
        <p class="status-card__empty-title">Vous n'avez pas encore de favoris.</p>
        <p class="status-card__empty-text">
          Explorez notre catalogue et cliquez sur « ☆ Ajouter aux favoris » pour composer votre liste de lecture.
        </p>
        <BaseButton variant="primary" to="/catalogue">
          Explorer le catalogue
        </BaseButton>
      </div>

      <div v-else>
        <div class="favorites-meta">
          <p>
            Vous avez <strong>{{ list.length }}</strong> ouvrage{{ list.length > 1 ? 's' : '' }} dans vos favoris.
          </p>
        </div>

        <BookList
          :books="list"
          :favorites="favorites.ids"
          @toggle-favorite="favorites.toggle"
        />
      </div>
    </section>

    <section id="reservations" class="reservations-section" aria-labelledby="reservations-title">
      <div class="reservations-section__header">
        <div>
          <p class="favorites-view__eyebrow">Suivi des retraits</p>
          <h2 id="reservations-title" class="reservations-section__title">Mes réservations</h2>
        </div>
        <span class="reservations-count">
          {{ reservations.count }} réservation{{ reservations.count > 1 ? 's' : '' }}
        </span>
      </div>

      <div v-if="reservations.items.length === 0" class="status-card">
        <p class="status-card__empty-title">Aucune réservation active.</p>
        <p class="status-card__empty-text">
          Ouvrez la fiche d'un livre disponible et cliquez sur « Réserver ce livre » pour programmer un retrait à l'accueil.
        </p>
      </div>

      <ul v-else class="reservations-list">
        <li
          v-for="(res, idx) in reservations.items"
          :key="`${res.bookId}-${idx}`"
          class="reservation-card"
        >
          <div class="reservation-card__info">
            <h3 class="reservation-card__title">
              <RouterLink :to="{ name: 'book', params: { id: res.bookId } }">
                {{ res.bookTitle }}
              </RouterLink>
            </h3>
            <p class="reservation-card__meta">
              Retrait prévu le <strong>{{ res.pickupDate }}</strong> · Au nom de <strong>{{ res.name }}</strong>
            </p>
          </div>
          <div class="reservation-card__actions">
            <BaseButton variant="ghost" :to="{ name: 'book', params: { id: res.bookId } }">
              Voir le livre
            </BaseButton>
            <BaseButton variant="danger" type="button" @click="reservations.remove(res.bookId)">
              Annuler
            </BaseButton>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.favorites-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-6) var(--space-4);
}

.favorites-view__header {
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-4);
}

.favorites-view__eyebrow {
  margin: 0 0 0.25rem;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent);
}

.favorites-view__title {
  margin: 0 0 var(--space-2) 0;
  font-size: clamp(1.75rem, 3.2vw, 2.25rem);
  color: var(--color-primary);
}

.favorites-view__subtitle {
  margin: 0;
  color: var(--color-muted);
  font-size: var(--fs-400);
}

.favorites-meta {
  margin-bottom: var(--space-4);
  color: var(--color-muted);
  font-size: 0.95rem;
}

.status-card {
  text-align: center;
  padding: var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  margin: var(--space-4) 0;
  color: var(--color-muted);
}

.status-card__empty-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 var(--space-2);
}

.status-card__empty-text {
  margin: 0 auto var(--space-4);
  max-width: 52ch;
}

.status-card--error {
  color: var(--color-danger);
  background: var(--color-danger-soft);
  border-color: rgba(179, 38, 30, 0.25);
}

.reservations-section {
  margin-top: var(--space-8);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);
}

.reservations-section__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

.reservations-section__title {
  margin: 0;
  font-size: 1.55rem;
  color: var(--color-text);
}

.reservations-count {
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 0.85rem;
  font-weight: 700;
}

.reservations-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.reservation-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
  padding: var(--space-4) var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.reservation-card__title {
  margin: 0 0 0.25rem;
  font-size: 1.15rem;
}

.reservation-card__title a {
  color: var(--color-text);
  text-decoration: none;
}

.reservation-card__title a:hover,
.reservation-card__title a:focus-visible {
  color: var(--color-primary);
  text-decoration: underline;
}

.reservation-card__meta {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.92rem;
}

.reservation-card__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}
</style>
