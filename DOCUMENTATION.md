# Documentation Technique & Fonctionnelle — Biblio+

**Biblio+** est une application web monopage (SPA) de bibliothèque municipale développée avec **Vue 3** (Composition API), **Vue Router 5**, **Pinia 4** et **Vite 8**.

---

## 1. Pile technique et outils

| Domaine | Outil / Bibliothèque | Version (`package.json`) | Rôle |
| :--- | :--- | :--- | :--- |
| Framework UI | `vue` | `^3.5.42` | Interface réactive (`<script setup>`, Composition API) |
| Routage SPA | `vue-router` | `^5.3.1` | Navigation client, lazy loading, fallback 404 |
| État global | `pinia` | `^4.0.3` | Stores persistants (`favorites`, `reservations`) |
| Bundler | `vite` + `@vitejs/plugin-vue` | `^8.2.2` / `^6.0.8` | Serveur de développement et build de production |
| Tests unitaires | `vitest` + `@vue/test-utils` + `jsdom` | `^4.1.11` / `^2.5.0` | Suite de tests composants, vues et stores |
| Qualité / Lint | `oxlint`, `eslint`, `prettier` | `~1.82.0` / `^10.10.0` / `3.9.6` | Analyse statique et formatage du code |
| Hébergement | Netlify (`netlify.toml`, `_redirects`) | Node 20 | Build statique, redirections SPA et Netlify Forms |

---

## 2. Commandes disponibles

```bash
npm install          # Installer les dépendances
npm run dev          # Lancer le serveur de développement Vite
npm run build        # Générer le build de production dans dist/
npm run preview      # Prévisualiser le build de production
npm run test:unit    # Lancer les tests unitaires Vitest (ajouter -- --run pour exécution unique)
npm run lint         # Exécuter oxlint --fix puis eslint --fix --cache
npm run format       # Formater src/ avec Prettier
```

---

## 3. Architecture et inventaire complet des fichiers

### 3.1 Racine du projet

| Fichier | Rôle |
| :--- | :--- |
| `index.html` | Point d'entrée HTML (`lang="fr"`), chargement des polices (`Fraunces`, `Plus Jakarta Sans`), métadonnées SEO et formulaire caché Netlify (`name="contact"`) |
| `package.json` | Dépendances, scripts npm et contrainte Node (`^22.18.0 \|\| >=24.12.0`) |
| `package-lock.json` | Verrouillage exact de l'arbre des dépendances npm |
| `vite.config.js` | Configuration Vite avec plugin Vue, Vue DevTools et alias `@` pointant vers `src/` |
| `vitest.config.js` | Configuration Vitest héritant de `vite.config.js` avec environnement `jsdom` |
| `eslint.config.js` | Configuration Flat ESLint (JS, Vue essential, Vitest, Oxlint, Prettier) |
| `.oxlintrc.json` | Règles Oxlint |
| `.prettierrc.json` | Options de formatage Prettier |
| `jsconfig.json` | Résolution d'alias `@/*` pour l'éditeur |
| `.editorconfig` | Conventions d'indentation et fins de ligne |
| `.gitattributes` | Règles de fin de ligne Git |
| `.gitignore` | Fichiers ignorés (`node_modules`, `dist`, caches, etc.) |
| `netlify.toml` | Configuration de déploiement Netlify (`npm run build`, dossier `dist`, Node 20, fallback `/* -> /index.html` statut 200) |
| `README.md` | Présentation générale du projet et suivi des séances |
| `CADRAGE.md` | Dossier de cadrage, backlog MoSCoW et wireframes |
| `AUDIT-ACCESSIBILITE.md` | Rapport d'audit Lighthouse et axe DevTools |
| `REVUE.md` | Rapport de revue de code croisée |
| `DOCUMENTATION.md` | Documentation technique et fonctionnelle complète (ce fichier) |
| `.vscode/extensions.json` | Extensions VS Code recommandées |
| `.vscode/settings.json` | Paramètres éditeur recommandés |

### 3.2 Dossier `public/` (ressources statiques servies telles quelles)

| Fichier | Rôle |
| :--- | :--- |
| `public/data/books.json` | Catalogue JSON des 12 ouvrages (`id`, `title`, `author`, `category`, `year`, `available`, `cover`, `summary`) |
| `public/library-hero.jpg` | Photographie éditoriale de bibliothèque utilisée en arrière-plan du bandeau d'accueil |
| `public/library-background.svg` | Illustration architecturale vectorielle complémentaire dans `public/` |
| `public/covers/default.svg` | Couverture SVG de secours affichée lorsqu'une couverture distante est indisponible |
| `public/covers/*.svg` | 12 couvertures vectorielles locales (`petit-prince.svg`, `germinal.svg`, `1984.svg`, `sapiens.svg`, `harry-potter.svg`, `letranger.svg`, `monde-sans-fin.svg`, `les-miserables.svg`, `ile-tresor.svg`, `100-objets.svg`, `anne-frank.svg`, `matilda.svg`) |
| `public/_redirects` | Règle de redirection Netlify SPA (`/* /index.html 200`) |
| `public/favicon.ico` | Icône d'onglet du navigateur |

### 3.3 Point d'entrée & Styles (`src/`)

| Fichier | Rôle |
| :--- | :--- |
| `src/main.js` | Montage de l'application Vue, enregistrement de Pinia et du routeur, import des feuilles CSS globales |
| `src/App.vue` | Coquille applicative globale : lien d'évitement `.skip-link`, `AppHeader`, `<main id="contenu">`, `AppFooter` |
| `src/assets/tokens.css` | Design tokens CSS (`--color-*`, `--shadow-*`, `--font-base`, `--font-display`, `--space-*`, `--radius*`), thème sombre système et `[data-theme="dark"]` / `[data-theme="light"]` |
| `src/assets/base.css` | Reset CSS, typographie de base, classe d'accessibilité `.sr-only`, anneau `:focus-visible` et support `prefers-reduced-motion` |
| `src/assets/logo.svg` | Logo SVG issu du template initial |

### 3.4 Routeur (`src/router/`)

| Fichier | Rôle |
| :--- | :--- |
| `src/router/index.js` | Définition des 6 routes SPA (`home`, `catalogue`, `book`, `favorites`, `contact`, `not-found`), lazy loading des vues secondaires, mise à jour automatique de `document.title` via `router.afterEach` et `scrollBehavior` avec support des ancres (`#reservations`) |

### 3.5 Stores Pinia (`src/stores/`)

| Fichier | Rôle |
| :--- | :--- |
| `src/stores/storage.js` | Helper `readStoredArray(key, isValidItem)` sécurisant la lecture et le filtrage des données JSON dans `localStorage` |
| `src/stores/favorites.js` | Store `useFavoritesStore` : gestion de `ids`, `count`, `has(id)`, `toggle(id)` avec persistance sous `biblio:favorites` |
| `src/stores/reservations.js` | Store `useReservationsStore` : gestion de `items`, `count`, `add(reservation)`, `remove(bookId)`, `has(bookId)` avec persistance sous `biblio:reservations` |
| `src/stores/counter.js` | Store d'exemple issu du template initial Vite |

### 3.6 Composables (`src/composables/`)

| Fichier | Rôle |
| :--- | :--- |
| `src/composables/useBooks.js` | Chargement asynchrone de `data/books.json` exposant `{ books, loading, error, load }` |
| `src/composables/useBookCover.js` | Helpers `coverUrl(cover)` et `handleCoverError(event)` avec repli sécurisé vers `covers/default.svg` |
| `src/composables/useDebounce.js` | Temporisation réactive (`300 ms` par défaut) avec nettoyage automatique via `onScopeDispose` |
| `src/composables/useTheme.js` | Gestion du thème clair/sombre (`auto`, `light`, `dark`) persistée sous `biblio:theme` via `data-theme` |

### 3.7 Composants (`src/components/`)

| Fichier | Rôle |
| :--- | :--- |
| `src/components/AppHeader.vue` | En-tête sticky glassmorphique : logo Biblio+, navigation principale, badges favoris/réservations, bascule de thème et menu mobile |
| `src/components/NavDropdown.vue` | Menu déroulant « Services » accessible au clavier (`aria-haspopup`, `aria-expanded`, fermeture `Esc`) |
| `src/components/AppFooter.vue` | Pied de page institutionnel en 3 colonnes (présentation + badge RGAA, navigation, horaires et contact) |
| `src/components/BaseButton.vue` | Bouton polymorphe (`<button>` ou `<RouterLink>`) avec variantes `primary`, `ghost`, `light` et `danger` |
| `src/components/BaseModal.vue` | Modale accessible (`Teleport`, `role="dialog"`, `aria-modal`, piège à focus clavier, restauration du focus, fermeture `Esc` / clic extérieur) |
| `src/components/BaseCard.vue` | Carte générique réutilisable avec slots `header`, défaut et `actions` |
| `src/components/SearchBar.vue` | Barre de recherche (`role="search"`, `defineModel`, bouton d'effacement rapide) |
| `src/components/BookCard.vue` | Carte d'ouvrage affichant couverture, catégorie, disponibilité, année, titre, auteur et bouton favori (`aria-pressed`) |
| `src/components/BookList.vue` | Grille responsive CSS Grid (`repeat(auto-fill, minmax(14rem, 1fr))`) affichant une liste de `BookCard` |
| `src/components/BookCarousel.vue` | Vitrine carrousel « Sélection du moment » navigable au clavier (flèches gauche/droite) et via indicateurs, avec annonce `aria-live="polite"` |
| `src/components/HelloWorld.vue`, `TheWelcome.vue`, `WelcomeItem.vue`, `icons/*.vue` | Composants résiduels issus du gabarit initial Vite/Vue |

### 3.8 Vues / Pages (`src/views/`)

| Fichier | Route | Rôle |
| :--- | :--- | :--- |
| `src/views/HomeView.vue` | `/` | Page d'accueil : bandeau héro avec recherche et raccourcis catégories, chiffres clés, vitrine carrousel, grille « Coups de cœur » et présentation des services |
| `src/views/CatalogueView.vue` | `/catalogue` | Catalogue complet avec recherche temporisée (300 ms), pilules et sélecteur de catégorie, filtre « Disponibles uniquement », tri (titre, année croissante/décroissante) et pagination |
| `src/views/BookView.vue` | `/livres/:id` | Fiche détaillée d'un ouvrage : fil d'Ariane, caractéristiques, résumé, ajout aux favoris, modale de réservation avec validation et suggestions de la même catégorie (redirection 404 si l'ID est introuvable) |
| `src/views/FavoritesView.vue` | `/favoris` | Espace lecteur regroupant la liste des livres favoris et la section `#reservations` permettant de consulter et annuler ses réservations |
| `src/views/ContactView.vue` | `/contact` | Page de contact à 2 colonnes : carte d'informations pratiques (adresse, horaires, téléphone) et formulaire accessible validé en temps réel (compatible Netlify Forms) |
| `src/views/NotFoundView.vue` | `/:pathMatch(.*)*` | Page d'erreur 404 avec liens de retour vers l'accueil et le catalogue |
| `src/views/AboutView.vue` | — | Vue résiduelle issue du template initial Vite (non routée) |

### 3.9 Tests unitaires (`__tests__/`)

| Fichier | Couverture |
| :--- | :--- |
| `src/stores/__tests__/favorites.spec.js` | Ajout/retrait par `toggle`, persistance `localStorage`, résilience face aux données corrompues (3 tests) |
| `src/components/__tests__/BookCard.spec.js` | Affichage titre/auteur/couverture/statut et émission de `toggle-favorite` (3 tests) |
| `src/components/__tests__/BaseModal.spec.js` | Piège de focus (`Tab` / `Shift+Tab`) et restauration du focus à la fermeture (1 test) |
| `src/components/__tests__/ContactView.spec.js` | Présence des champs, validation à vide, soumission Netlify Forms et gestion d'erreur HTTP (4 tests) |
| `src/views/__tests__/CatalogueView.spec.js` | Tri par année croissante et décroissante (2 tests) |
| `src/views/__tests__/BookView.spec.js` | Affichage de l'erreur réseau avec bouton « Réessayer » sans redirection 404 (1 test) |
| `src/components/__tests__/HelloWorld.spec.js` | Test du composant d'exemple initial (1 test) |

---

## 4. Architecture fonctionnelle & flux de données

```
public/data/books.json
        │
        ▼ (fetch via useBooks)
   Vues (Home, Catalogue, Book, Favorites)
        │
        ├──► Pinia: useFavoritesStore  ◄──► localStorage ("biblio:favorites")
        ├──► Pinia: useReservationsStore ◄──► localStorage ("biblio:reservations")
        └──► useTheme                    ◄──► localStorage ("biblio:theme") + data-theme
```

- **Séparation des responsabilités** : aucun appel `fetch` pour les livres n'est dispersé dans les composants ; tout passe par `useBooks()`.
- **Accessibilité (RGAA / WCAG 2.1 AA)** : lien d'évitement vers `#contenu`, balises sémantiques (`header`, `nav`, `main`, `section`, `article`, `footer`), gestion complète du focus dans `BaseModal`, attributs ARIA (`aria-pressed`, `aria-expanded`, `aria-invalid`, `aria-describedby`, `aria-live`), et respect de `prefers-reduced-motion`.
- **Déploiement Netlify** : le formulaire dans `ContactView.vue` envoie une requête `POST /` encodée en `application/x-www-form-urlencoded` avec `form-name=contact` et un champ pot-de-miel `bot-field`, correspondant au formulaire statique déclaré dans `index.html`.
