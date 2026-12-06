<script setup>
import { reactive, computed, ref } from 'vue'
import BaseButton from '@/components/BaseButton.vue'

const form = reactive({ name: '', email: '', message: '' })
const touched = reactive({ name: false, email: false, message: false })
const sent = ref(false)
const sending = ref(false)
const sendError = ref('')

const errors = computed(() => ({
  name: form.name.trim().length < 2 ? 'Votre nom est requis (au moins 2 caractères).' : '',
  email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Veuillez saisir une adresse e-mail valide.',
  message: form.message.trim().length < 10 ? 'Le message doit contenir au moins 10 caractères.' : '',
}))

const isValid = computed(() => Object.values(errors.value).every(e => !e))

async function submit() {
  Object.keys(touched).forEach(k => (touched[k] = true))
  if (!isValid.value) return

  sending.value = true
  sendError.value = ''

  const payload = new URLSearchParams({
    'form-name': 'contact',
    name: form.name,
    email: form.email,
    message: form.message,
    'bot-field': '',
  })

  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: payload.toString(),
    })

    if (!response.ok) throw new Error('Erreur HTTP ' + response.status)
    sent.value = true
  } catch {
    sendError.value = "Votre message n'a pas pu être envoyé. Veuillez réessayer."
  } finally {
    sending.value = false
  }
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.message = ''
  Object.keys(touched).forEach(k => (touched[k] = false))
  sent.value = false
  sendError.value = ''
}
</script>

<template>
  <div class="contact-view">
    <header class="contact-view__header">
      <p class="contact-view__eyebrow">Accueil &amp; Renseignements</p>
      <h1 class="contact-view__title">Contact &amp; Renseignements</h1>
      <p class="contact-view__subtitle">
        Une question sur nos collections, une réservation ou une inscription ? Notre équipe vous répond sous 48h ouvrées.
      </p>
    </header>

    <div class="contact-layout">
      <aside class="contact-info" aria-label="Informations pratiques">
        <div class="info-card">
          <h2 class="info-card__title">Informations pratiques</h2>

          <div class="info-card__block">
            <h3>Adresse</h3>
            <p>12 rue des Livres<br />75000 Paris</p>
          </div>

          <div class="info-card__block">
            <h3>Horaires d'ouverture</h3>
            <dl class="hours-list">
              <div><dt>Mardi – Vendredi</dt><dd>9h00 – 18h00</dd></div>
              <div><dt>Samedi</dt><dd>9h00 – 18h00</dd></div>
              <div><dt>Dimanche &amp; Lundi</dt><dd>Fermé</dd></div>
            </dl>
          </div>

          <div class="info-card__block">
            <h3>Téléphone &amp; Accès</h3>
            <p>
              <a href="tel:+33142000000">01 42 00 00 00</a><br />
              Accès PMR complet • Métro Bibliothèque
            </p>
          </div>
        </div>
      </aside>

      <div class="contact-main">
        <div v-if="sent" class="alert-success" role="status">
          <h2 class="alert-success__title">✓ Message envoyé</h2>
          <p class="alert-success__text">
            Merci pour votre message. Nous vous répondrons dès que possible.
          </p>
          <BaseButton variant="ghost" @click="resetForm">
            Réinitialiser le formulaire
          </BaseButton>
        </div>

        <form
          v-else
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          class="contact-form"
          novalidate
          @submit.prevent="submit"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p class="contact-form__honeypot">
            <label>Ne pas remplir : <input name="bot-field" /></label>
          </p>
          <div class="field" :class="{ 'field--invalid': touched.name && !!errors.name }">
            <label for="name" class="field__label">
              Nom et prénom <span class="field__required" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              v-model="form.name"
              name="name"
              type="text"
              class="field__input"
              @blur="touched.name = true"
              :aria-invalid="touched.name && !!errors.name"
              aria-describedby="name-err"
              required
            />
            <p
              id="name-err"
              v-if="touched.name && errors.name"
              class="field__error"
              role="alert"
            >
              {{ errors.name }}
            </p>
          </div>

          <div class="field" :class="{ 'field--invalid': touched.email && !!errors.email }">
            <label for="email" class="field__label">
              Adresse e-mail <span class="field__required" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              v-model="form.email"
              name="email"
              type="email"
              class="field__input"
              @blur="touched.email = true"
              :aria-invalid="touched.email && !!errors.email"
              aria-describedby="email-err"
              required
            />
            <p
              id="email-err"
              v-if="touched.email && errors.email"
              class="field__error"
              role="alert"
            >
              {{ errors.email }}
            </p>
          </div>

          <div class="field" :class="{ 'field--invalid': touched.message && !!errors.message }">
            <label for="message" class="field__label">
              Votre message <span class="field__required" aria-hidden="true">*</span>
            </label>
            <textarea
              id="message"
              v-model="form.message"
              name="message"
              class="field__textarea"
              rows="5"
              @blur="touched.message = true"
              :aria-invalid="touched.message && !!errors.message"
              aria-describedby="message-err"
              required
            ></textarea>
            <p
              id="message-err"
              v-if="touched.message && errors.message"
              class="field__error"
              role="alert"
            >
              {{ errors.message }}
            </p>
          </div>

          <div class="contact-form__actions">
            <p v-if="sendError" class="contact-form__error" role="alert">
              {{ sendError }}
            </p>
            <BaseButton variant="primary" type="submit" :disabled="sending">
              {{ sending ? 'Envoi en cours…' : 'Envoyer le message' }}
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contact-view {
  max-width: 1080px;
  margin: var(--space-6) auto;
  padding: 0 var(--space-4);
}

.contact-view__header {
  margin-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-4);
}

.contact-view__eyebrow {
  margin: 0 0 0.25rem;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-accent);
}

.contact-view__title {
  font-size: clamp(1.75rem, 3.2vw, 2.25rem);
  color: var(--color-primary);
  margin: 0 0 var(--space-2) 0;
}

.contact-view__subtitle {
  color: var(--color-muted);
  margin: 0;
  font-size: var(--fs-400);
  max-width: 62ch;
}

.contact-layout {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: var(--space-6);
  align-items: start;
}

@media (max-width: 820px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
}

.info-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.info-card__title {
  margin: 0;
  font-size: 1.25rem;
  color: var(--color-primary);
}

.info-card__block {
  border-top: 1px solid var(--color-border);
  padding-top: var(--space-4);
}

.info-card__block h3 {
  margin: 0 0 0.35rem;
  font-family: var(--font-base);
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-muted);
}

.info-card__block p {
  margin: 0;
  color: var(--color-text);
  font-size: 0.94rem;
}

.info-card__block a {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
}

.info-card__block a:hover {
  text-decoration: underline;
}

.hours-list {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.9rem;
}

.hours-list div {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
}

.hours-list dt {
  color: var(--color-text);
  font-weight: 600;
}

.hours-list dd {
  margin: 0;
  color: var(--color-muted);
}

.alert-success {
  background: var(--color-primary-soft);
  border: 1px solid var(--color-primary-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  text-align: center;
}

.alert-success__title {
  color: var(--color-primary);
  margin: 0 0 var(--space-2) 0;
  font-size: 1.35rem;
}

.alert-success__text {
  color: var(--color-text);
  margin: 0 0 var(--space-4) 0;
}

.contact-form {
  background: var(--color-surface);
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--color-border);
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
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--color-text);
}

.field__required {
  color: var(--color-danger);
}

.field__input,
.field__textarea {
  padding: 0.65rem 0.9rem;
  font-family: inherit;
  font-size: var(--fs-400);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  color: var(--color-text);
  transition: border-color 0.2s;
}

.field__input:focus,
.field__textarea:focus {
  outline: 3px solid var(--color-primary);
  outline-offset: 1px;
}

.field--invalid .field__input,
.field--invalid .field__textarea {
  border-color: var(--color-danger);
}

.field__error {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-danger);
  font-weight: 500;
}

.contact-form__actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-top: var(--space-2);
}

.contact-form__honeypot {
  position: absolute;
  left: -10000px;
}

.contact-form__error {
  margin: 0;
  color: var(--color-danger);
  font-size: 0.875rem;
}
</style>
