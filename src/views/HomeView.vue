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

const availableCount = computed(() => books.value.filter((b) => b.available).length)
const categories = computed(() => [...new Set(books.value.map((b) => b.category))])

const featured = computed(() =>
  books.value
    .filter(
      (b) =>
        b.title.toLowerCase().includes(query.value.toLowerCase()) ||
        b.author.toLowerCase().includes(query.value.toLowerCase())
    )
    .slice(0, 8)
)

const spotlightBooks = computed(() => books.value.slice(0, 5))

onMounted(load)
</script>

<template>
  <div class="home-view">
    <section class="hero">
      <div class="hero__content">
        <p class="hero__eyebrow">Biblio+ · Lecture, culture, partage</p>
        <h1 class="hero__title">Bienvenue à la bibliothèque municipale</h1>
        <p class="hero__desc">
          Explorez nos collections littéraires, vérifiez la disponibilité en temps réel et réservez vos prochains coups de cœur en quelques clics.
        </p>

        <SearchBar v-model="query" />

        <div v-if="categories.length" class="hero__categories" aria-label="Accès rapide par catégorie">
          <span class="hero__categories-label">Explorer :</span>
          <RouterLink
            v-for="cat in categories"
            :key="cat"
            :to="{ path: '/catalogue', query: { category: cat } }"
            class="hero__chip"
          >
            {{ cat }}
          </RouterLink>
        </div>

        <div class="hero__actions">
          <BaseButton variant="primary" to="/catalogue">Explorer le catalogue</BaseButton>
          <BaseButton variant="light" to="/contact">Horaires &amp; Contact</BaseButton>
        </div>
      </div>
    </section>

    <section class="metrics-strip" aria-label="Chiffres clés de la bibliothèque">
      <div class="metric-card">
        <span class="metric-card__value">{{ books.length || 12 }}</span>
        <span class="metric-card__label">Ouvrages référencés</span>
      </div>
      <div class="metric-card">
        <span class="metric-card__value">{{ availableCount || '—' }}</span>
        <span class="metric-card__label">Disponibles aujourd'hui</span>
      </div>
      <div class="metric-card">
        <span class="metric-card__value">21 jours</span>
        <span class="metric-card__label">Durée d'emprunt standard</span>
      </div>
      <div class="metric-card">
        <span class="metric-card__value">Gratuit</span>
        <span class="metric-card__label">Inscription municipale</span>
      </div>
    </section>

    <section v-if="!loading && !error && spotlightBooks.length && !query" class="home-section">
      <BookCarousel :items="spotlightBooks" />
    </section>

    <section aria-labelledby="coeur" class="section-featured">
      <div class="section-featured__header">
        <div>
          <p class="section-featured__kicker">Catalogue sélectionné</p>
          <h2 id="coeur">Coups de cœur</h2>
        </div>
        <div class="section-featured__aside">
          <span v-if="!loading && !error" class="section-featured__count">
            {{ featured.length }} livre{{ featured.length > 1 ? 's' : '' }} affiché{{ featured.length > 1 ? 's' : '' }}
          </span>
          <RouterLink to="/catalogue" class="section-featured__more">
            Tout voir →
          </RouterLink>
        </div>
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
        <BaseButton variant="ghost" @click="query = ''">Réinitialiser la recherche</BaseButton>
      </div>

      <BookList
        v-else
        :books="featured"
        :favorites="favorites.ids"
        @toggle-favorite="favorites.toggle"
      />
    </section>

    <section class="services-section" aria-labelledby="services-title">
      <div class="services-section__header">
        <p class="section-featured__kicker">Vos services en ligne</p>
        <h2 id="services-title">Une médiathèque pensée pour tous les lecteurs</h2>
      </div>

      <div class="services-grid">
        <article class="service-card">
          <div class="service-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
          </div>
          <h3>Réservation &amp; retrait</h3>
          <p>Réservez vos ouvrages disponibles en ligne et venez les retirer directement à l'accueil à la date souhaitée.</p>
        </article>

        <article class="service-card">
          <div class="service-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <h3>Liste de lecture personnelle</h3>
          <p>Enregistrez vos livres préférés dans vos favoris pour préparer vos prochaines visites à la bibliothèque.</p>
        </article>

        <article class="service-card">
          <div class="service-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <h3>Accueil du mardi au samedi</h3>
          <p>Nos bibliothécaires vous conseillent sur place de 9h à 18h ou répondent à vos demandes via le formulaire de contact.</p>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.hero {
  position: relative;
  text-align: center;
  min-height: 410px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(2rem, 5vw, 3.75rem) var(--space-4);
  background:
    linear-gradient(125deg, rgba(7, 24, 18, 0.78), rgba(11, 44, 32, 0.62)),
    url('/library-hero.jpg') center / cover no-repeat;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: calc(var(--radius-lg) * 1.2);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.hero__content {
  position: relative;
  z-index: 1;
  max-width: 760px;
  width: 100%;
}

.hero__eyebrow {
  display: inline-block;
  margin: 0 0 var(--space-4);
  padding: 0.4rem 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #f8f7f3;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  backdrop-filter: blur(8px);
}

.hero__title {
  margin: 0 0 var(--space-2) 0;
  font-size: clamp(2rem, 4.8vw, 3.15rem);
  line-height: 1.12;
  color: #ffffff;
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.35);
}

.hero__desc {
  margin: 0 auto var(--space-2) auto;
  color: rgba(248, 247, 243, 0.92);
  max-width: 58ch;
  font-size: 1.05rem;
}

.hero__categories {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: var(--space-4);
}

.hero__categories-label {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.78);
  margin-right: 0.2rem;
}

.hero__chip {
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.18s ease;
}

.hero__chip:hover,
.hero__chip:focus-visible {
  background: rgba(255, 255, 255, 0.24);
}

.hero__actions {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  margin-top: var(--space-6);
  flex-wrap: wrap;
}

.metrics-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-4);
}

.metric-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  padding: 1rem 1.25rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.metric-card__value {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.2;
}

.metric-card__label {
  font-size: 0.85rem;
  color: var(--color-muted);
  font-weight: 500;
}

.section-featured {
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
}

.section-featured__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-4);
}

.section-featured__kicker {
  margin: 0 0 0.25rem;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent);
}

.section-featured__header h2 {
  margin: 0;
  font-size: 1.65rem;
  color: var(--color-primary);
}

.section-featured__aside {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.section-featured__count {
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.84rem;
  font-weight: 600;
}

.section-featured__more {
  color: var(--color-primary);
  font-weight: 700;
  font-size: 0.92rem;
  text-decoration: none;
}

.section-featured__more:hover,
.section-featured__more:focus-visible {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.services-section {
  padding: var(--space-4) 0;
}

.services-section__header {
  margin-bottom: var(--space-4);
}

.services-section__header h2 {
  margin: 0;
  font-size: 1.55rem;
  color: var(--color-text);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.service-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
}

.service-card__icon {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.7rem;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  display: grid;
  place-items: center;
  margin-bottom: var(--space-4);
}

.service-card__icon svg {
  width: 1.25rem;
  height: 1.25rem;
}

.service-card h3 {
  margin: 0 0 0.45rem;
  font-size: 1.15rem;
  color: var(--color-text);
}

.service-card p {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.92rem;
}

.status-box {
  text-align: center;
  padding: var(--space-6);
  background: var(--color-surface-alt);
  border-radius: var(--radius);
  color: var(--color-muted);
}

.status-box--error {
  color: var(--color-danger);
  background: var(--color-danger-soft);
  border: 1px solid rgba(179, 38, 30, 0.25);
}

@media (max-width: 860px) {
  .metrics-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .services-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .hero {
    min-height: 360px;
  }

  .section-featured {
    padding: var(--space-4);
  }

  .section-featured__header {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
