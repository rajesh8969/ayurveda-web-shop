<template>
  <div class="contact-page">
    <div class="page-hero">
      <div class="container">
        <h1>Contact</h1>
        <p>Wij helpen u graag met uw vragen over producten, bestellingen of consulten.</p>
      </div>
    </div>

    <div class="container section">
      <div class="contact-layout">
        <!-- Info -->
        <div class="contact-info">
          <h2>Neem Contact Op</h2>
          <div class="contact-items">
            <div class="contact-item">
              <span class="contact-icon">📍</span>
              <div>
                <strong>Adres</strong>
                <p>Herengracht 100<br />1015 BS Amsterdam</p>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">📞</span>
              <div>
                <strong>Telefoon</strong>
                <p><a href="tel:+31200000000">+31 (0)20 000 0000</a></p>
                <small>Ma-Vr: 09:00 – 17:00</small>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">✉️</span>
              <div>
                <strong>E-mail</strong>
                <p><a href="mailto:info@ayurvedashop.nl">info@ayurvedashop.nl</a></p>
                <small>Reactie binnen 24 uur</small>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">🕐</span>
              <div>
                <strong>Openingstijden</strong>
                <p>Maandag – Vrijdag: 09:00 – 17:00<br />Zaterdag – Zondag: Gesloten</p>
              </div>
            </div>
          </div>

          <div class="faq-preview">
            <h3>Veelgestelde Vragen</h3>
            <div v-for="faq in faqs" :key="faq.q" class="faq-item" @click="faq.open = !faq.open">
              <div class="faq-q">{{ faq.q }} <span>{{ faq.open ? '▲' : '▼' }}</span></div>
              <div v-if="faq.open" class="faq-a">{{ faq.a }}</div>
            </div>
          </div>
        </div>

        <!-- Form -->
        <div class="contact-form-wrap">
          <form @submit.prevent="submitForm" class="contact-form" novalidate>
            <h2>Stuur een Bericht</h2>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Naam *</label>
                <input v-model="form.name" type="text" class="form-input" required placeholder="Uw naam" />
              </div>
              <div class="form-group">
                <label class="form-label">E-mail *</label>
                <input v-model="form.email" type="email" class="form-input" required placeholder="uw@email.nl" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Onderwerp *</label>
              <select v-model="form.subject" class="form-input">
                <option value="">Selecteer onderwerp...</option>
                <option>Vraag over product</option>
                <option>Bestelling / levering</option>
                <option>Retour / refund</option>
                <option>Consult boeken</option>
                <option>Anders</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Uw bericht *</label>
              <textarea v-model="form.message" class="form-input" rows="5" required placeholder="Schrijf uw bericht hier..."></textarea>
            </div>
            <button type="submit" class="btn btn-primary submit-btn" :disabled="submitting">
              <span v-if="submitting">⏳ Verzenden...</span>
              <span v-else-if="submitted">✅ Verstuurd!</span>
              <span v-else>📩 Stuur Bericht</span>
            </button>
            <div v-if="submitted" class="alert alert-success" style="margin-top:1rem;">
              ✅ Bedankt! Wij nemen binnen 24 uur contact met u op.
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useSEO } from '../composables/useSEO.js'

useSEO({
  title: 'Contact – AyurvedaShop.nl',
  description: 'Neem contact op met AyurvedaShop.nl. Wij helpen u graag met vragen over producten, bestellingen of Ayurveda consulten.',
  canonical: 'https://www.ayurvedashop.nl/contact',
})

const submitting = ref(false)
const submitted = ref(false)
const form = reactive({ name: '', email: '', subject: '', message: '' })

const faqs = reactive([
  { q: 'Wanneer wordt mijn bestelling geleverd?', a: 'Bestellingen geplaatst voor 14:00 uur worden dezelfde dag verzonden. Verwachte levertijd is 1-3 werkdagen.', open: false },
  { q: 'Kan ik mijn bestelling retourneren?', a: 'Ja, wij hanteren 30 dagen retourrecht. Neem contact op via info@ayurvedashop.nl en wij regelen dit voor u.', open: false },
  { q: 'Zijn uw producten biologisch gecertificeerd?', a: 'Ja, alle onze producten zijn USDA biologisch gecertificeerd en voldoen aan de strengste Europese kwaliteitseisen.', open: false },
  { q: 'Hoe weet ik welke producten bij mijn dosha passen?', a: 'Boek een consult met onze Ayurveda specialist voor persoonlijk advies, of gebruik onze gratis Dosha Quiz op de Consult pagina.', open: false },
])

async function submitForm() {
  submitting.value = true
  await new Promise(r => setTimeout(r, 1500))
  submitting.value = false
  submitted.value = true
}
</script>

<style scoped>
.page-hero { background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark)); color: white; padding: 3rem 0; text-align: center; }
.page-hero h1 { color: white; font-size: 2.5rem; margin-bottom: 0.5rem; }
.page-hero p { color: rgba(255,255,255,0.85); }

.contact-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }

.contact-info h2 { font-size: 1.5rem; margin-bottom: 1.75rem; }
.contact-items { display: flex; flex-direction: column; gap: 1.5rem; margin-bottom: 2.5rem; }
.contact-item { display: flex; gap: 1rem; align-items: flex-start; }
.contact-icon { font-size: 1.75rem; flex-shrink: 0; }
.contact-item strong { display: block; font-size: 0.9rem; font-weight: 700; margin-bottom: 0.25rem; }
.contact-item p { font-size: 0.875rem; color: var(--color-gray); line-height: 1.6; }
.contact-item small { font-size: 0.78rem; color: var(--color-gray); }
.contact-item a { color: var(--color-primary); }
.contact-item a:hover { text-decoration: underline; }

.faq-preview h3 { font-size: 1.1rem; margin-bottom: 1rem; }
.faq-item { border: 1px solid var(--color-border); border-radius: var(--radius-sm); margin-bottom: 0.5rem; overflow: hidden; }
.faq-q { padding: 0.875rem 1rem; display: flex; justify-content: space-between; cursor: pointer; font-size: 0.875rem; font-weight: 500; background: var(--color-light-gray); }
.faq-q:hover { background: var(--color-primary-light); color: var(--color-primary); }
.faq-a { padding: 0.875rem 1rem; font-size: 0.85rem; color: var(--color-gray); line-height: 1.6; background: white; border-top: 1px solid var(--color-border); }

.contact-form-wrap { }
.contact-form { background: white; border-radius: var(--radius-md); padding: 2rem; border: 1px solid var(--color-border); box-shadow: var(--shadow-md); }
.contact-form h2 { font-size: 1.35rem; margin-bottom: 1.5rem; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.form-group { margin-bottom: 1.1rem; }
textarea.form-input { resize: vertical; min-height: 120px; }
.submit-btn { width: 100%; justify-content: center; font-size: 1rem; padding: 0.875rem; }

@media (max-width: 900px) {
  .contact-layout { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
}
</style>
