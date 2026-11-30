<script setup>
defineProps({
  book: { type: Object, required: true },
  favorite: { type: Boolean, default: false },
})
const emit = defineEmits(['toggle-favorite'])

function coverUrl(cover) {
  if (!cover) return import.meta.env.BASE_URL + 'covers/default.svg'
  return cover.startsWith('/')
    ? import.meta.env.BASE_URL + cover.slice(1)
    : cover
}

function handleCoverError(event) {
  event.currentTarget.src = import.meta.env.BASE_URL + 'covers/default.svg'
}
</script>

<template>
  <article class="book-card">
    <RouterLink
      :to="{ name: 'book', params: { id: book.id } }"
      tabindex="-1"
      aria-hidden="true"
    >
      <img
        class="book-card__cover"
        :src="coverUrl(book.cover)"
        width="200"
        height="300"
        :alt="'Couverture de ' + book.title"
        @error="handleCoverError"
      />
    </RouterLink>

    <div class="book-card__body">
      <h3 class="book-card__title">
        <RouterLink :to="{ name: 'book', params: { id: book.id } }">
          {{ book.title }}
        </RouterLink>
      </h3>
      <p class="book-card__author">{{ book.author }}</p>
      <p
        class="book-card__status"
        :class="{ 'book-card__status--off': !book.available }"
      >
        {{ book.available ? 'Disponible' : 'Emprunté' }}
      </p>
      <button
        class="book-card__fav"
        type="button"
        :aria-pressed="favorite"
        @click="emit('toggle-favorite', book.id)"
      >
        {{ favorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
      </button>
      <slot name="actions" />
    </div>
  </article>
</template>

<style scoped>
.book-card {
  background: var(--color-surface);
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 5px 16px rgba(15, 23, 42, 0.07);
  display: flex;
  flex-direction: column;
  border: 1px solid var(--color-border);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.book-card:hover {
  transform: translateY(-4px);
  border-color: rgba(23, 98, 71, 0.28);
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.13);
}

.book-card__cover {
  width: 100%;
  height: 260px;
  object-fit: cover;
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  display: block;
  transition: transform 0.35s ease;
}

.book-card:hover .book-card__cover {
  transform: scale(1.025);
}

.book-card__body {
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: var(--space-2);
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
  transition: color 0.2s;
}

.book-card__title a:hover,
.book-card__title a:focus-visible {
  color: var(--color-primary);
  text-decoration: underline;
}
.book-card__author {
  margin: 0;
  color: var(--color-muted);
  font-size: 0.9rem;
}
.book-card__status {
  margin: 0;
  display: inline-flex;
  align-self: flex-start;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  background: rgba(23, 98, 71, 0.09);
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--color-primary);
}
.book-card__status--off {
  background: rgba(179, 38, 30, 0.09);
  color: var(--color-danger);
}

.book-card__fav {
  margin-top: auto;
  background: transparent;
  border: 1px solid var(--color-border);
  padding: var(--space-2);
  border-radius: var(--radius);
  cursor: pointer;
  font-family: inherit;
  font-size: 0.875rem;
  color: var(--color-text);
  transition: background-color 0.2s;
}
.book-card__fav:hover {
  background-color: rgba(23, 98, 71, 0.08);
  border-color: rgba(23, 98, 71, 0.35);
}
</style>
