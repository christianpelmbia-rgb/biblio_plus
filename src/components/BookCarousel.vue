<script setup>
import { ref, computed } from 'vue'
import { coverUrl, handleCoverError } from '@/composables/useBookCover'
import BaseButton from '@/components/BaseButton.vue'

const props = defineProps({ items: { type: Array, required: true } })
const index = ref(0)
const current = computed(() => props.items[index.value])

const next = () => (index.value = (index.value + 1) % props.items.length)
const prev = () =>
  (index.value = (index.value - 1 + props.items.length) % props.items.length)
</script>

<template>
  <section
    class="spotlight"
    aria-roledescription="carrousel"
    aria-label="Sélection à la une"
    @keydown.left="prev"
    @keydown.right="next"
  >
    <div class="spotlight__topbar">
      <span class="spotlight__eyebrow">Sélection du moment</span>
      <div class="spotlight__controls">
        <button
          type="button"
          class="spotlight__btn"
          aria-label="Livre précédent"
          @click="prev"
        >
          ←
        </button>
        <span class="spotlight__counter" aria-hidden="true">
          {{ index + 1 }} / {{ items.length }}
        </span>
        <button
          type="button"
          class="spotlight__btn"
          aria-label="Livre suivant"
          @click="next"
        >
          →
        </button>
      </div>
    </div>

    <Transition name="spotlight-fade" mode="out-in">
      <article v-if="current" :key="current.id" class="spotlight__card">
        <RouterLink
          :to="{ name: 'book', params: { id: current.id } }"
          class="spotlight__media"
          tabindex="-1"
          aria-hidden="true"
        >
          <img
            :src="coverUrl(current.cover)"
            :alt="'Couverture de ' + current.title"
            class="spotlight__cover"
            width="200"
            height="300"
            @error="handleCoverError"
          />
        </RouterLink>

        <div class="spotlight__body">
          <div class="spotlight__tags">
            <span class="spotlight__tag">{{ current.category }}</span>
            <span class="spotlight__year">{{ current.year }}</span>
            <span
              class="spotlight__status"
              :class="{ 'spotlight__status--off': !current.available }"
            >
              {{ current.available ? 'Disponible en rayon' : 'Actuellement emprunté' }}
            </span>
          </div>

          <h3 class="spotlight__title">
            <RouterLink :to="{ name: 'book', params: { id: current.id } }">
              {{ current.title }}
            </RouterLink>
          </h3>
          <p class="spotlight__author">Par {{ current.author }}</p>
          <p class="spotlight__summary">{{ current.summary }}</p>

          <div class="spotlight__actions">
            <BaseButton
              variant="primary"
              :to="{ name: 'book', params: { id: current.id } }"
            >
              Consulter la fiche
            </BaseButton>
            <BaseButton variant="ghost" to="/catalogue">
              Voir tout le catalogue
            </BaseButton>
          </div>
        </div>
      </article>
    </Transition>

    <div class="spotlight__dots" role="tablist" aria-label="Choisir un livre mis en avant">
      <button
        v-for="(item, i) in items"
        :key="item.id"
        type="button"
        class="spotlight__dot"
        :class="{ 'is-active': i === index }"
        :aria-label="'Afficher ' + item.title"
        :aria-current="i === index ? 'true' : undefined"
        @click="index = i"
      />
    </div>

    <p class="sr-only" aria-live="polite">
      Livre {{ index + 1 }} sur {{ items.length }} : {{ current?.title }}
    </p>
  </section>
</template>

<style scoped>
.spotlight {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
}

.spotlight__topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--color-border);
}

.spotlight__eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent);
}

.spotlight__controls {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.spotlight__counter {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--color-muted);
  min-width: 2.75rem;
  text-align: center;
}

.spotlight__btn {
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: var(--color-surface-alt);
  color: var(--color-text);
  font-size: 1rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.spotlight__btn:hover,
.spotlight__btn:focus-visible {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-primary-contrast);
}

.spotlight__card {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: var(--space-6);
  align-items: center;
}

.spotlight__media {
  display: block;
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 14px 28px rgba(15, 23, 42, 0.18);
  border: 1px solid var(--color-border);
}

.spotlight__cover {
  width: 100%;
  height: 260px;
  object-fit: cover;
  display: block;
}

.spotlight__body {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.spotlight__tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.spotlight__tag {
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.spotlight__year {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-muted);
}

.spotlight__status {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--color-primary);
}

.spotlight__status--off {
  color: var(--color-danger);
}

.spotlight__title {
  margin: 0;
  font-size: clamp(1.4rem, 2.6vw, 1.85rem);
  line-height: 1.2;
}

.spotlight__title a {
  color: var(--color-text);
  text-decoration: none;
}

.spotlight__title a:hover,
.spotlight__title a:focus-visible {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.spotlight__author {
  margin: 0;
  font-weight: 600;
  color: var(--color-text-secondary);
}

.spotlight__summary {
  margin: 0;
  color: var(--color-muted);
  max-width: 62ch;
}

.spotlight__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.spotlight__dots {
  display: flex;
  justify-content: center;
  gap: 0.45rem;
  margin-top: var(--space-4);
}

.spotlight__dot {
  width: 0.6rem;
  height: 0.6rem;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: var(--color-border);
  cursor: pointer;
  transition: width 0.2s ease, background-color 0.2s ease;
}

.spotlight__dot.is-active {
  width: 1.6rem;
  background: var(--color-primary);
}

.spotlight-fade-enter-active,
.spotlight-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.spotlight-fade-enter-from {
  opacity: 0;
  transform: translateX(14px);
}

.spotlight-fade-leave-to {
  opacity: 0;
  transform: translateX(-14px);
}

@media (max-width: 680px) {
  .spotlight {
    padding: var(--space-4);
  }

  .spotlight__card {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }

  .spotlight__media {
    max-width: 180px;
    margin: 0 auto;
  }
}
</style>
