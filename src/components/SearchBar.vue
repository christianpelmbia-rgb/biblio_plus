<script setup>
const model = defineModel({ type: String, default: '' })
</script>

<template>
  <form class="search" role="search" @submit.prevent>
    <label for="q" class="sr-only">Rechercher un livre</label>
    <div class="search__box">
      <svg class="search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        id="q"
        v-model="model"
        type="search"
        placeholder="Rechercher un titre, un auteur…"
        class="search__input"
      />
      <button
        v-if="model"
        type="button"
        class="search__clear"
        aria-label="Effacer la recherche"
        @click="model = ''"
      >
        ✕
      </button>
    </div>
  </form>
</template>

<style scoped>
.search {
  width: 100%;
  max-width: 34rem;
  margin: var(--space-4) auto 0;
}

.search__box {
  position: relative;
  display: flex;
  align-items: center;
}

.search__icon {
  position: absolute;
  left: 1rem;
  width: 1.15rem;
  height: 1.15rem;
  color: var(--color-muted);
  pointer-events: none;
}

.search__input {
  width: 100%;
  padding: 0.85rem 2.75rem 0.85rem 2.75rem;
  font-family: inherit;
  font-size: var(--fs-400);
  border: 1.5px solid var(--color-input-border);
  border-radius: 999px;
  background-color: var(--color-surface);
  color: var(--color-text);
  box-shadow: 0 8px 24px rgba(10, 20, 16, 0.16);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.search__input::placeholder {
  color: var(--color-muted);
}

.search__input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.25), 0 8px 24px rgba(10, 20, 16, 0.2);
}

.search__clear {
  position: absolute;
  right: 0.75rem;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 999px;
  border: none;
  background: var(--color-surface-alt);
  color: var(--color-muted);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
}

.search__clear:hover {
  color: var(--color-text);
}
</style>
