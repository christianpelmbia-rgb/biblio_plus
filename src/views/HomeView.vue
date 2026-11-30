<script setup>
import { ref, computed, onMounted } from 'vue'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'
import SearchBar from '@/components/SearchBar.vue'
import BookList from '@/components/BookList.vue'
import BookCarousel from '@/components/BookCarousel.vue'
import BaseButton from '@/components/BaseButton.vue'

const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()
const query = ref('')

const featured = computed(() =>
  books.value
    .filter(b =>
      b.title.toLowerCase().includes(query.value.toLowerCase()) ||
      b.author.toLowerCase().includes(query.value.toLowerCase())
    )
    .slice(0, 8)
)

onMounted(load)
</script>

<template>
  <div class="home-view">
    <section class="hero">
      <p class="hero__eyebrow">Biblio+ · Lecture, culture, partage</p>
      <h1 class="hero__title">Bienvenue à la bibliothèque</h1>
      <p class="hero__desc">
        Découvrez notre sélection d'ouvrages, réservez vos lectures et explorez le catalogue municipal.
      </p>
      <SearchBar v-model="query" />
      <div class="hero__actions">
        <BaseButton variant="primary" to="/catalogue">Explorer le catalogue</BaseButton>
        <BaseButton variant="ghost" to="/contact">Informations & Contact</BaseButton>
      </div>
    </section>

    <section aria-labelledby="coeur" class="section-featured">
      <div v-if="!loading && !error && books.length" class="home-carousel-block">
        <BookCarousel :items="books.slice(0, 5)" />
      </div>

      <div class="section-featured__header">
        <h2 id="coeur">Coups de cœur</h2>
        <span v-if="!loading && !error" class="section-featured__count">
          {{ featured.length }} livres affichés
        </span>
      </div>

      <div v-if="loading" class="status-box" role="status">
        <p>Chargement des coups de cœur…</p>
      </div>

      <div v-else-if="error" class="status-box status-box--error" role="alert">
        <p>{{ error }}</p>
        <BaseButton variant="primary" @click="load">Réessayer</BaseButton>
      </div>

      <div v-else-if="featured.length === 0" class="status-box">
        <p>Aucun livre ne correspond à votre recherche.</p>
      </div>

      <BookList
        v-else
        :books="featured"
        :favorites="favorites.ids"
        @toggle-favorite="favorites.toggle"
      />
    </section>
  </div>
</template>

<style scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

.hero {
  position: relative;
  text-align: center;
  min-height: 380px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-6);
  background:
    linear-gradient(90deg, rgba(8, 24, 18, 0.78), rgba(8, 24, 18, 0.42)),
    url('/library-background.svg') center / cover no-repeat;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: calc(var(--radius) * 1.5);
  margin-top: var(--space-4);
  margin-bottom: var(--space-6);
  overflow: hidden;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.18);
}

.hero__eyebrow {
  margin: 0 0 var(--space-4);
  padding: 0.45rem 0.85rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  backdrop-filter: blur(6px);
}

.hero__title {
  margin: 0 0 var(--space-2) 0;
  font-size: clamp(2rem, 5vw, 3rem);
  color: #ffffff;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
}

.hero__desc {
  margin: 0 auto var(--space-4) auto;
  color: #f1f5f9;
  max-width: 600px;
  font-size: var(--fs-400);
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
}

.hero__actions {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  margin-top: var(--space-4);
  flex-wrap: wrap;
}

.section-featured {
  padding: var(--space-4);
  margin-bottom: var(--space-6);
  border: 1px solid rgba(31, 111, 84, 0.1);
  border-radius: calc(var(--radius) * 1.25);
  background: var(--color-surface);
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
}

.section-featured__header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: var(--space-4);
  border-bottom: 2px solid rgba(31, 111, 84, 0.15);
  padding-bottom: var(--space-2);
}

.section-featured__header h2 {
  position: relative;
  margin: 0;
  font-size: 1.5rem;
  color: var(--color-primary);
}

.section-featured__header h2::after {
  content: '';
  display: block;
  width: 2.5rem;
  height: 3px;
  margin-top: 0.35rem;
  border-radius: 999px;
  background: var(--color-primary);
}

.section-featured__count {
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: rgba(31, 111, 84, 0.08);
  color: #64748b;
  font-size: 0.875rem;
  font-weight: 600;
}

@media (max-width: 520px) {
  .hero {
    min-height: 340px;
    padding: var(--space-4);
  }

  .section-featured {
    padding: var(--space-2);
  }

  .section-featured__header {
    align-items: flex-start;
    gap: var(--space-2);
    flex-direction: column;
  }
}

.status-box {
  text-align: center;
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius);
  color: #64748b;
}

.status-box--error {
  color: var(--color-danger);
  border: 1px solid rgba(179, 38, 30, 0.2);
}
</style>
