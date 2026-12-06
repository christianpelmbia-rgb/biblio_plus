<script setup>
import BaseButton from '@/components/BaseButton.vue'
</script>

<template>
  <div class="not-found">
    <div class="not-found__card">
      <span class="not-found__code">404</span>
      <h1 class="not-found__title">Page introuvable</h1>
      <p class="not-found__desc">
        La page ou l'ouvrage que vous recherchez n'existe pas, a été déplacé ou retiré du catalogue.
      </p>
      <div class="not-found__actions">
        <BaseButton variant="primary" to="/">Retourner à l'accueil</BaseButton>
        <BaseButton variant="ghost" to="/catalogue">Consulter le catalogue</BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  padding: var(--space-6) var(--space-4);
  text-align: center;
}

.not-found__card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: var(--space-8) var(--space-6);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  max-width: 520px;
  width: 100%;
}

.not-found__code {
  display: block;
  font-family: var(--font-display);
  font-size: 4.25rem;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1;
  margin-bottom: var(--space-2);
}

.not-found__title {
  margin: 0 0 var(--space-4) 0;
  font-size: 1.75rem;
  color: var(--color-text);
}

.not-found__desc {
  color: var(--color-muted);
  margin: 0 0 var(--space-6);
  line-height: 1.6;
}

.not-found__actions {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}
</style>
