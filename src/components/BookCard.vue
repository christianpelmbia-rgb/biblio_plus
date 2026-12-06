<script setup>
import { coverUrl, handleCoverError } from '@/composables/useBookCover'

defineProps({
  book: { type: Object, required: true },
  favorite: { type: Boolean, default: false },
})
const emit = defineEmits(['toggle-favorite'])
</script>

<template>
  <article class="book-card">
    <RouterLink
      :to="{ name: 'book', params: { id: book.id } }"
      class="book-card__media"
      tabindex="-1"
      aria-hidden="true"
    >
      <img
        class="book-card__cover"
        :src="coverUrl(book.cover)"
        width="200"
        height="300"
        :alt="'Couverture de ' + book.title"
        loading="lazy"
        @error="handleCoverError"
      />
      <span v-if="book.category" class="book-card__category">
        {{ book.category }}
      </span>
    </RouterLink>

    <div class="book-card__body">
      <div class="book-card__top-meta">
        <p
          class="book-card__status"
          :class="{ 'book-card__status--off': !book.available }"
        >
          <span class="book-card__dot" aria-hidden="true"></span>
          {{ book.available ? 'Disponible' : 'Emprunté' }}
        </p>
        <span v-if="book.year" class="book-card__year">{{ book.year }}</span>
      </div>

      <h3 class="book-card__title">
        <RouterLink :to="{ name: 'book', params: { id: book.id } }">
          {{ book.title }}
        </RouterLink>
      </h3>
      <p class="book-card__author">{{ book.author }}</p>

      <div class="book-card__footer">
        <button
          class="book-card__fav"
          :class="{ 'book-card__fav--active': favorite }"
          type="button"
          :aria-pressed="favorite"
          @click="emit('toggle-favorite', book.id)"
        >
          {{ favorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
        </button>
        <slot name="actions" />
      </div>
    </div>
  </article>
</template>

<style scoped>
.book-card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid var(--color-border);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.book-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-primary-border);
  box-shadow: var(--shadow-md);
}

.book-card__media {
  position: relative;
  display: block;
  overflow: hidden;
  background: var(--color-surface-alt);
  border-bottom: 1px solid var(--color-border);
}

.book-card__cover {
  width: 100%;
  height: 270px;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}

.book-card:hover .book-card__cover {
  transform: scale(1.03);
}

.book-card__category {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  background: rgba(12, 19, 29, 0.76);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.book-card__body {
  padding: 1.1rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.45rem;
}

.book-card__top-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.15rem;
}

.book-card__status {
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  background: var(--color-primary-soft);
  font-weight: 600;
  font-size: 0.78rem;
  color: var(--color-primary);
}

.book-card__dot {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 999px;
  background: currentColor;
}

.book-card__status--off {
  background: var(--color-danger-soft);
  color: var(--color-danger);
}

.book-card__year {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-muted);
}

.book-card__title {
  font-size: var(--fs-300);
  margin: 0;
  font-weight: 700;
  line-height: 1.3;
}

.book-card__title a {
  color: var(--color-text);
  text-decoration: none;
  transition: color 0.18s ease;
}

.book-card__title a:hover,
.book-card__title a:focus-visible {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.book-card__author {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.88rem;
}

.book-card__footer {
  margin-top: auto;
  padding-top: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.book-card__fav {
  width: 100%;
  background: transparent;
  border: 1px solid var(--color-border);
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--color-text);
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}

.book-card__fav:hover {
  background-color: var(--color-primary-soft);
  border-color: var(--color-primary-border);
  color: var(--color-primary);
}

.book-card__fav--active {
  background-color: var(--color-accent-soft);
  border-color: rgba(183, 121, 31, 0.35);
  color: var(--color-accent);
}
</style>
