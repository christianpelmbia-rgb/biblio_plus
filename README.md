# Biblio+ — Portail Web de la Bibliothèque Municipale

Projet d'application web moderne réalisé dans le cadre de la certification **RNCP 39608 BC01 (Vue.js)**.  
Dépôt GitHub : **[https://github.com/christianpelmbia-rgb/tp_vue_js-](https://github.com/christianpelmbia-rgb/tp_vue_js-)**

## Séances couvertes

### Séance 1 : Cadrage, maquettage et initialisation du projet
- Cadrage du besoin usager & contraintes techniques.
- Backlog priorisé (12 User Stories méthode MoSCoW) : voir [`CADRAGE.md`](./CADRAGE.md).
- Initialisation avec Vite + Vue 3 (Composition API).
- Données structurées [books.json](./public/data/books.json) (12 ouvrages variés) & couvertures SVG vectorielles dans [public/covers/](./public/covers/).
- Règle de redirection SPA pour hébergement Netlify (`public/_redirects`).
- Démonstrateur de réactivité et directives (`ref`, `v-model`, `v-for`, `v-if`).

### Séance 2 : Composants et intégration HTML/CSS
- Design Tokens CSS centralisés ([tokens.css](./src/assets/tokens.css)) avec support thème clair / sombre (`prefers-color-scheme`).
- Remise à zéro CSS et classe utilitaire accessibilité `.sr-only` ([base.css](./src/assets/base.css)).
- Composants monofichiers réutilisables en architecture BEM :
  - [AppHeader.vue](./src/components/AppHeader.vue) : En-tête sémantique avec navigation principale.
  - [AppFooter.vue](./src/components/AppFooter.vue) : Pied de page sémantique avec horaires et contact.
  - [BaseButton.vue](./src/components/BaseButton.vue) : Bouton polymorphe (`button` ou `RouterLink`, variantes `primary` / `ghost`).
  - [BookCard.vue](./src/components/BookCard.vue) : Carte d'ouvrage accessible avec statut et bouton favori.
  - [BookList.vue](./src/components/BookList.vue) : Grille adaptative CSS Grid sans breakpoint rigide.
  - [SearchBar.vue](./src/components/SearchBar.vue) : Champ de recherche avec `defineModel` et label masqué accessible.
  - [BaseCard.vue](./src/components/BaseCard.vue) : Carte générique avec slots nommés.
- Page d'accueil intégrée [HomeView.vue](./src/views/HomeView.vue).
- Audit d'accessibilité (Score 100/100 Lighthouse & zéro violation axe) : voir [`AUDIT-ACCESSIBILITE.md`](./AUDIT-ACCESSIBILITE.md).
- Revue de code croisée : voir [`REVUE.md`](./REVUE.md).

### Séance 3 : Routage, données asynchrones et pages du site
- **Vue Router 5 monopage (SPA) avec 5 routes fonctionnelles et un fallback 404 :**
  1. `/` : Accueil ([HomeView.vue](./src/views/HomeView.vue))
  2. `/catalogue` : Catalogue complet avec filtres et pagination ([CatalogueView.vue](./src/views/CatalogueView.vue)) — *chargement à la demande (lazy loading)*
  3. `/livres/:id` : Page détail d'un livre ([BookView.vue](./src/views/BookView.vue)) avec paramètre dynamique sous forme de prop et redirection automatique vers la 404 si l'id n'existe pas.
  4. `/favoris` : Liste des ouvrages favoris ([FavoritesView.vue](./src/views/FavoritesView.vue)).
  5. `/contact` : Formulaire de contact avec validation réactive ([ContactView.vue](./src/views/ContactView.vue)). Les soumissions sont traitées par les formulaires Netlify; configurez une notification e-mail dans le tableau de bord Netlify pour les recevoir par e-mail.
- `/:pathMatch(.*)*` : Page 404 dédiée ([NotFoundView.vue](./src/views/NotFoundView.vue)).
- **Navigation active et scroll behavior :**
  - Liens actifs soulignés automatiquement via la classe `.router-link-active`.
  - Remontée en haut de page systématique lors du changement de route (`scrollBehavior: () => ({ top: 0 })`).
  - Guard global `router.afterEach` mettant à jour dynamiquement la balise `<title>` du document.
- **Logique métier déportée dans un Composable :**
  - [useBooks.js](./src/composables/useBooks.js) expose de façon réutilisable les états `{ books, loading, error, load }` sans aucun appel `fetch` dispersé dans les composants de présentation.
- **Catalogue interactif :**
  - Recherche combinée (titre ou auteur), filtre dynamique par catégorie, tri (titre alphabétique ou année) et pagination à 8 éléments par page.
  - Retour automatique à la première page au moindre changement de filtre (`watch([query, category, sort], ...)`).
  - Traitement rigoureux des 4 états d'interface : Chargement (`loading`), Erreur (`error`), Vide (`!filtered.length`) et Affichage des données.
- **Formulaire accessible (RGAA) :**
  - Validation réactive à la perte de focus (`@blur`) et à l'envoi (`@submit.prevent`).
  - Liaison ARIA complète (`aria-describedby` reliant l'erreur au champ, `:aria-invalid` reflétant l'état, `role="status"` et `role="alert"`).
- **Suite de tests unitaires Vitest :** tests unitaires des composants et stores exécutés avec Vitest.

### Séance 4 : État global, interactions et animations
- **Stores Pinia & Persistance localStorage :**
  - [favorites.js](./src/stores/favorites.js) : Partage des favoris dans toute l'application avec persistance automatique sous la clé `biblio:favorites`.
  - [reservations.js](./src/stores/reservations.js) : Enregistrement et persistance des réservations d'ouvrages avec date et statut sous `biblio:reservations`.
  - Badge dynamique en temps réel dans l'en-tête [AppHeader.vue](./src/components/AppHeader.vue) indiquant le nombre de favoris (`favorites.count`).
  - Page dédiée [FavoritesView.vue](./src/views/FavoritesView.vue) listant les favoris ou affichant un état vide invitant à explorer le catalogue.
- **Interactions et Accessibilité Clavier :**
  - [BookCarousel.vue](./src/components/BookCarousel.vue) : Carrousel accessible au clavier (flèches gauche/droite, boutons explicites, `aria-roledescription="carrousel"` et annonce vocale `aria-live="polite"`).
  - [NavDropdown.vue](./src/components/NavDropdown.vue) : Menu déroulant « Services » accessible au clic, survol et fermeture touche Échap avec attributs `aria-haspopup` et `aria-expanded`.
  - [useDebounce.js](./src/composables/useDebounce.js) : Composable de temporisation à 300 ms pour optimiser la recherche dans le catalogue sans recalculer à chaque frappe, avec nettoyage automatique `onScopeDispose`.
- **Modale accessible et Animations :**
  - [BaseModal.vue](./src/components/BaseModal.vue) : Fenêtre modale rendue hors de la hiérarchie grâce à `<Teleport to="body">`, animée avec `<Transition name="fade">`, piège/focus automatique sur la boîte de dialogue (`role="dialog"`, `aria-modal="true"`) et triple fermeture (bouton, clic sur fond et touche Échap).
  - Formulaire de réservation dans [BookView.vue](./src/views/BookView.vue) avec validation complète et confirmation immédiate.
  - Prise en charge des utilisateurs sensibles aux animations via `@media (prefers-reduced-motion: reduce)` dans [base.css](./src/assets/base.css).
- **Suite de tests Vitest :** tests unitaires sur composants et stores, lancés avec `npm run test:unit`.

---

## Commandes du projet

```bash
# Installation des dépendances
npm install

# Démarrage du serveur de développement (Vite)
npm run dev

# Build de production
npm run build

# Prévisualisation du build de production
npm run preview

# Lancement de la suite de tests unitaires Vitest
npm run test:unit

# Linter et formateur de code
npm run lint
npm run format
```

## Déploiement Netlify
- **Build command :** `npm run build`
- **Publish directory :** `dist`
- **Fallback SPA :** configuré via `public/_redirects` (`/* /index.html 200`)
- Après le déploiement, configurez au besoin une notification e-mail dans les paramètres Forms de Netlify.
