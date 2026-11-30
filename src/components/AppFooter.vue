<template>
  <footer class="app-footer">
    <div class="app-footer__content">
      <p class="app-footer__brand">
        <strong>Biblio+</strong> — Bibliothèque municipale
      </p>
      <p class="app-footer__hours">
        Ouvert du mardi au samedi de 9h à 18h (fermé dimanche et lundi)
      </p>
      <p class="app-footer__contact">
        12 rue des Livres, 75000 Paris • <RouterLink to="/contact">Nous contacter</RouterLink>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: linear-gradient(180deg, var(--color-surface), var(--color-bg));
  color: var(--color-text);
  border-top: 1px solid var(--color-border);
  padding: var(--space-6) var(--space-4);
  margin-top: var(--space-6);
  text-align: center;
}

.app-footer__content {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.app-footer p {
  margin: 0;
  font-size: var(--fs-400);
}

.app-footer__brand strong {
  color: var(--color-primary);
  font-size: 1.05rem;
}

.app-footer__hours,
.app-footer__contact {
  color: var(--color-muted);
}

.app-footer a {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}
</style>
