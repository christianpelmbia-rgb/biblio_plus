<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'
import { useReservationsStore } from '@/stores/reservations'
import { coverUrl, handleCoverError } from '@/composables/useBookCover'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import BookList from '@/components/BookList.vue'

const props = defineProps({ id: String })
const router = useRouter()
const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()
const reservations = useReservationsStore()

const book = computed(() =>
  books.value.find((b) => b.id === Number(props.id))
)

const isReserved = computed(() =>
  book.value ? reservations.has(book.value.id) : false
)

const isFavorite = computed(() =>
  book.value ? favorites.has(book.value.id) : false
)

const relatedBooks = computed(() => {
  if (!book.value) return []
  return books.value
    .filter((b) => b.category === book.value.category && b.id !== book.value.id)
    .slice(0, 4)
})

const todayIso = new Date().toISOString().split('T')[0]

const openModal = ref(false)
const reservationSent = ref(false)

const resForm = reactive({
  name: '',
  email: '',
  pickupDate: '',
})

const resTouched = reactive({
  name: false,
  email: false,
  pickupDate: false,
})

const resErrors = computed(() => ({
  name: resForm.name.trim().length < 2 ? 'Votre nom est requis (au moins 2 caractères).' : '',
  email: /^\S+@\S+\.\S+$/.test(resForm.email) ? '' : 'Adresse e-mail valide requise.',
  pickupDate: !resForm.pickupDate ? 'Veuillez sélectionner une date de retrait.' : '',
}))

const isResValid = computed(() => Object.values(resErrors.value).every((e) => !e))

function submitReservation() {
  Object.keys(resTouched).forEach((k) => (resTouched[k] = true))
  if (!isResValid.value) return

  reservations.add({
    bookId: book.value.id,
    bookTitle: book.value.title,
    name: resForm.name,
    email: resForm.email,
    pickupDate: resForm.pickupDate,
  })

  reservationSent.value = true
}

function closeModal() {
  openModal.value = false
  if (reservationSent.value) {
    resForm.name = ''
    resForm.email = ''
    resForm.pickupDate = ''
    Object.keys(resTouched).forEach((k) => (resTouched[k] = false))
    reservationSent.value = false
  }
}

async function loadBook() {
  await load()
  if (!error.value && !book.value) {
    router.replace({ name: 'not-found' })
  }
}

watch(
  () => props.id,
  () => {
    if (!books.value.length) {
      loadBook()
    } else if (!error.value && !book.value) {
      router.replace({ name: 'not-found' })
    }
  }
)

onMounted(loadBook)
</script>

<template>
  <div class="book-view-page">
    <nav v-if="book" class="breadcrumb" aria-label="Fil d'Ariane">
      <RouterLink to="/">Accueil</RouterLink>
      <span aria-hidden="true">/</span>
      <RouterLink to="/catalogue">Catalogue</RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ book.title }}</span>
    </nav>

    <p v-if="loading" class="status-loading" role="status">
      Chargement des détails de l'ouvrage…
    </p>

    <div v-else-if="error" class="status-error" role="alert">
      <p>{{ error }}</p>
      <BaseButton variant="primary" @click="loadBook">Réessayer</BaseButton>
    </div>

    <template v-else-if="book">
      <article class="book-detail">
        <div class="book-detail__media">
          <img
            :src="coverUrl(book.cover)"
            :alt="'Couverture de ' + book.title"
            class="book-detail__cover"
            width="300"
            height="450"
            @error="handleCoverError"
          />
        </div>

        <div class="book-detail__body">
          <span class="book-detail__tag">{{ book.category }}</span>
          <h1 class="book-detail__title">{{ book.title }}</h1>
          <p class="book-detail__meta">
            Par <strong>{{ book.author }}</strong> · Parution : <strong>{{ book.year }}</strong>
          </p>

          <div class="book-detail__specs">
            <div class="spec-item">
              <span class="spec-item__label">Disponibilité</span>
              <span
                class="spec-item__value book-detail__status"
                :class="{ 'book-detail__status--off': !book.available }"
              >
                {{ book.available ? '● Exemplaire disponible' : '● Actuellement emprunté' }}
              </span>
            </div>
            <div class="spec-item">
              <span class="spec-item__label">Durée de prêt</span>
              <span class="spec-item__value">21 jours (renouvelable)</span>
            </div>
            <div class="spec-item">
              <span class="spec-item__label">Retrait</span>
              <span class="spec-item__value">Accueil — 12 rue des Livres</span>
            </div>
          </div>

          <div v-if="isReserved" class="reservation-badge" role="status">
            ✓ Vous avez réservé cet ouvrage. <RouterLink to="/favoris#reservations">Voir mes réservations</RouterLink>
          </div>

          <div class="book-detail__desc">
            <h2 class="book-detail__desc-title">Résumé de l'œuvre</h2>
            <p>{{ book.summary }}</p>
          </div>

          <div class="book-detail__actions">
            <RouterLink to="/catalogue" class="back-link">
              ← Retour au catalogue
            </RouterLink>

            <div class="book-detail__cta-group">
              <BaseButton
                variant="ghost"
                type="button"
                @click="favorites.toggle(book.id)"
              >
                {{ isFavorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
              </BaseButton>

              <BaseButton
                :disabled="!book.available"
                variant="primary"
                @click="openModal = true"
              >
                {{ isReserved ? 'Réserver à nouveau' : 'Réserver ce livre' }}
              </BaseButton>
            </div>
          </div>
        </div>
      </article>

      <section v-if="relatedBooks.length" class="related-section" aria-labelledby="related-heading">
        <h2 id="related-heading" class="related-section__title">
          Dans la même catégorie ({{ book.category }})
        </h2>
        <BookList
          :books="relatedBooks"
          :favorites="favorites.ids"
          @toggle-favorite="favorites.toggle"
        />
      </section>
    </template>

    <BaseModal
      :open="openModal"
      :title="book ? 'Réserver : ' + book.title : 'Réservation'"
      @close="closeModal"
    >
      <div v-if="reservationSent" class="modal-success" role="status">
        <h3 class="modal-success__title">✓ Réservation confirmée !</h3>
        <p>
          Merci <strong>{{ resForm.name }}</strong>, votre exemplaire de <em>« {{ book?.title }} »</em>
          a été réservé pour un retrait le <strong>{{ resForm.pickupDate }}</strong>.
        </p>
        <p class="modal-success__hint">
          Un e-mail récapitulatif a été simulé vers {{ resForm.email }}.
        </p>
        <BaseButton variant="primary" @click="closeModal">
          Fermer la fenêtre
        </BaseButton>
      </div>

      <form v-else class="modal-form" novalidate @submit.prevent="submitReservation">
        <div class="field" :class="{ 'field--invalid': resTouched.name && !!resErrors.name }">
          <label for="res-name" class="field__label">Votre nom complet *</label>
          <input
            id="res-name"
            v-model="resForm.name"
            type="text"
            class="field__input"
            @blur="resTouched.name = true"
            :aria-invalid="resTouched.name && !!resErrors.name"
            aria-describedby="res-name-err"
            required
          />
          <p
            id="res-name-err"
            v-if="resTouched.name && resErrors.name"
            class="field__error"
            role="alert"
          >
            {{ resErrors.name }}
          </p>
        </div>

        <div class="field" :class="{ 'field--invalid': resTouched.email && !!resErrors.email }">
          <label for="res-email" class="field__label">Adresse e-mail *</label>
          <input
            id="res-email"
            v-model="resForm.email"
            type="email"
            class="field__input"
            @blur="resTouched.email = true"
            :aria-invalid="resTouched.email && !!resErrors.email"
            aria-describedby="res-email-err"
            required
          />
          <p
            id="res-email-err"
            v-if="resTouched.email && resErrors.email"
            class="field__error"
            role="alert"
          >
            {{ resErrors.email }}
          </p>
        </div>

        <div class="field" :class="{ 'field--invalid': resTouched.pickupDate && !!resErrors.pickupDate }">
          <label for="res-date" class="field__label">Date de retrait souhaitée *</label>
          <input
            id="res-date"
            v-model="resForm.pickupDate"
            type="date"
            :min="todayIso"
            class="field__input"
            @blur="resTouched.pickupDate = true"
            :aria-invalid="resTouched.pickupDate && !!resErrors.pickupDate"
            aria-describedby="res-date-err"
            required
          />
          <p
            id="res-date-err"
            v-if="resTouched.pickupDate && resErrors.pickupDate"
            class="field__error"
            role="alert"
          >
            {{ resErrors.pickupDate }}
          </p>
        </div>

        <div class="modal-form__actions">
          <button type="button" class="btn-cancel" @click="closeModal">
            Annuler
          </button>
          <BaseButton variant="primary">Confirmer la réservation</BaseButton>
        </div>
      </form>
    </BaseModal>
  </div>
</template>

<style scoped>
.book-view-page {
  max-width: 1120px;
  margin: var(--space-6) auto;
  padding: 0 var(--space-4);
}

.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: var(--space-4);
  font-size: 0.88rem;
  color: var(--color-muted);
}

.breadcrumb a {
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 600;
}

.breadcrumb a:hover,
.breadcrumb a:focus-visible {
  text-decoration: underline;
}

.status-loading {
  text-align: center;
  padding: var(--space-6);
  font-size: var(--fs-300);
  color: var(--color-muted);
}

.status-error {
  text-align: center;
  padding: var(--space-6);
  background: var(--color-danger-soft);
  border: 1px solid rgba(179, 38, 30, 0.25);
  border-radius: var(--radius-lg);
  color: var(--color-danger);
}

.book-detail {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  display: grid;
  grid-template-columns: 320px 1fr;
  overflow: hidden;
  border: 1px solid var(--color-border);
}

@media (max-width: 780px) {
  .book-detail {
    grid-template-columns: 1fr;
  }
}

.book-detail__media {
  background: var(--color-surface-alt);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--space-6);
  border-right: 1px solid var(--color-border);
}

@media (max-width: 780px) {
  .book-detail__media {
    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }
}

.book-detail__cover {
  max-width: 240px;
  width: 100%;
  height: auto;
  border-radius: var(--radius);
  box-shadow: 0 18px 34px rgba(15, 23, 42, 0.22);
}

.book-detail__body {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
}

.book-detail__tag {
  display: inline-block;
  align-self: flex-start;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  margin-bottom: var(--space-2);
}

.book-detail__title {
  margin: 0 0 0.35rem 0;
  font-size: clamp(1.65rem, 3vw, 2.2rem);
  color: var(--color-text);
  line-height: 1.2;
}

.book-detail__meta {
  margin: 0 0 var(--space-4) 0;
  color: var(--color-muted);
  font-size: var(--fs-400);
}

.book-detail__meta strong {
  color: var(--color-text);
}

.book-detail__specs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--color-surface-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  margin-bottom: var(--space-4);
}

@media (max-width: 600px) {
  .book-detail__specs {
    grid-template-columns: 1fr;
  }
}

.spec-item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.spec-item__label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-muted);
}

.spec-item__value {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--color-text);
}

.book-detail__status {
  color: var(--color-primary);
}

.book-detail__status--off {
  color: var(--color-danger);
}

.reservation-badge {
  background: var(--color-primary-soft);
  color: var(--color-primary);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius);
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: var(--space-4);
  border: 1px solid var(--color-primary-border);
}

.reservation-badge a {
  color: inherit;
  margin-left: 0.35rem;
  text-decoration: underline;
}

.book-detail__desc {
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-4);
  margin-bottom: var(--space-6);
  flex: 1;
}

.book-detail__desc-title {
  font-size: 1.1rem;
  margin: 0 0 var(--space-2) 0;
  color: var(--color-text);
}

.book-detail__desc p {
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin: 0;
}

.book-detail__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-4);
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-4);
}

.book-detail__cta-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.back-link {
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 600;
}

.back-link:hover,
.back-link:focus-visible {
  text-decoration: underline;
}

.related-section {
  margin-top: var(--space-8);
}

.related-section__title {
  margin: 0 0 var(--space-4);
  font-size: 1.45rem;
  color: var(--color-text);
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field__label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text);
}

.field__input {
  padding: 0.6rem 0.9rem;
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius);
  font-family: inherit;
  font-size: var(--fs-400);
  background: var(--color-surface);
  color: var(--color-text);
}

.field__input:focus {
  outline: 3px solid var(--color-primary);
  outline-offset: 1px;
}

.field--invalid .field__input {
  border-color: var(--color-danger);
}

.field__error {
  margin: 0;
  font-size: 0.825rem;
  color: var(--color-danger);
  font-weight: 500;
}

.modal-form__actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-2);
}

.btn-cancel {
  background: transparent;
  border: none;
  color: var(--color-muted);
  font-family: inherit;
  font-size: var(--fs-400);
  cursor: pointer;
  padding: var(--space-2);
}

.btn-cancel:hover {
  color: var(--color-text);
}

.modal-success {
  text-align: center;
  padding: var(--space-2) 0;
}

.modal-success__title {
  color: var(--color-primary);
  font-size: 1.3rem;
  margin: 0 0 var(--space-2) 0;
}

.modal-success__hint {
  color: var(--color-muted);
  font-size: 0.875rem;
  margin-bottom: var(--space-4);
}
</style>
