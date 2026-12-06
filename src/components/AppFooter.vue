<template>
  <footer class="app-footer">
    <div class="app-footer__grid">
      <div class="app-footer__col">
        <p class="app-footer__brand">
          <strong>Biblio+</strong>
        </p>
        <p class="app-footer__lead">
          Portail numérique de la bibliothèque municipale : découvrez nos collections, vérifiez la disponibilité en rayon et réservez vos lectures en ligne.
        </p>
        <span class="app-footer__badge">Accessibilité RGAA / WCAG AA</span>
      </div>

      <nav class="app-footer__col" aria-label="Liens rapides">
        <h2 class="app-footer__heading">Navigation</h2>
        <ul class="app-footer__links">
          <li><RouterLink to="/">Accueil</RouterLink></li>
          <li><RouterLink to="/catalogue">Catalogue complet</RouterLink></li>
          <li><RouterLink to="/favoris">Mes favoris & réservations</RouterLink></li>
          <li><RouterLink to="/contact">Contact & renseignements</RouterLink></li>
        </ul>
      </nav>

      <div class="app-footer__col">
        <h2 class="app-footer__heading">Informations pratiques</h2>
        <p class="app-footer__info">
          <strong>Horaires :</strong><br />
          Mardi – Samedi : 9h00 – 18h00<br />
          Dimanche &amp; Lundi : Fermé
        </p>
        <p class="app-footer__info">
          <strong>Adresse :</strong><br />
          12 rue des Livres, 75000 Paris<br />
          <a href="tel:+33142000000">01 42 00 00 00</a>
        </p>
      </div>
    </div>

    <div class="app-footer__bottom">
      <p>© {{ new Date().getFullYear() }} Biblio+ — Bibliothèque municipale. Tous droits réservés.</p>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: var(--color-surface);
  color: var(--color-text);
  border-top: 1px solid var(--color-border);
  margin-top: var(--space-8);
}

.app-footer__grid {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-8) var(--space-4) var(--space-6);
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: var(--space-6);
}

.app-footer__brand {
  margin: 0 0 var(--space-2);
}

.app-footer__brand strong {
  font-family: var(--font-display);
  color: var(--color-primary);
  font-size: 1.4rem;
}

.app-footer__lead {
  margin: 0 0 var(--space-4);
  color: var(--color-muted);
  font-size: 0.92rem;
  max-width: 36ch;
}

.app-footer__badge {
  display: inline-flex;
  align-items: center;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: var(--color-primary-soft);
  border: 1px solid var(--color-primary-border);
  color: var(--color-primary);
  font-size: 0.78rem;
  font-weight: 600;
}

.app-footer__heading {
  margin: 0 0 var(--space-4);
  font-family: var(--font-base);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text);
}

.app-footer__links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.app-footer__links a,
.app-footer__info a {
  color: var(--color-muted);
  text-decoration: none;
  font-size: 0.92rem;
  transition: color 0.15s ease;
}

.app-footer__links a:hover,
.app-footer__links a:focus-visible,
.app-footer__info a:hover,
.app-footer__info a:focus-visible {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.app-footer__info {
  margin: 0 0 var(--space-4);
  font-size: 0.9rem;
  color: var(--color-muted);
}

.app-footer__info strong {
  color: var(--color-text);
}

.app-footer__bottom {
  border-top: 1px solid var(--color-border);
  background: var(--color-surface-alt);
  padding: var(--space-4);
  text-align: center;
}

.app-footer__bottom p {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}

@media (max-width: 780px) {
  .app-footer__grid {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }
}
</style>
