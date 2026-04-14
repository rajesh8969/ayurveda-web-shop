<template>
  <div class="consult-page">
    <div class="page-hero">
      <div class="container">
        <span class="badge" style="background:rgba(255,255,255,0.2);color:white;margin-bottom:1rem;display:inline-block;">📋 Persoonlijk Advies</span>
        <h1>Boek een Ayurveda Consult</h1>
        <p>Ontdek uw unieke dosha-constitutie en ontvang persoonlijk advies over producten, voeding en levensstijl van onze gecertificeerde Ayurveda specialist.</p>
      </div>
    </div>

    <div class="container section">
      <div class="consult-layout">
        <!-- Info -->
        <div class="consult-info">
          <h2>Wat kunt u verwachten?</h2>
          <div class="consult-steps">
            <div v-for="(step, i) in steps" :key="i" class="step">
              <div class="step-num">{{ i + 1 }}</div>
              <div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.desc }}</p>
              </div>
            </div>
          </div>

          <div class="consult-types">
            <h2>Onze Consulten</h2>
            <div v-for="type in consultTypes" :key="type.id" class="consult-type-card" :class="{ selected: selectedType === type.id }" @click="selectedType = type.id">
              <div class="type-header">
                <span class="type-icon">{{ type.icon }}</span>
                <div>
                  <h3>{{ type.name }}</h3>
                  <span class="type-duration">{{ type.duration }}</span>
                </div>
                <div class="type-price">{{ type.price }}</div>
              </div>
              <p>{{ type.description }}</p>
              <ul>
                <li v-for="f in type.features" :key="f">✓ {{ f }}</li>
              </ul>
            </div>
          </div>

          <div class="dosha-quiz">
            <h2>🌿 Gratis Dosha Quiz</h2>
            <p>Nog niet zeker wat uw dosha is? Doe onze gratis online dosha quiz en ontdek uw unieke constitutie in slechts 5 minuten.</p>
            <button class="btn btn-outline">Doe de Dosha Quiz</button>
          </div>
        </div>

        <!-- Booking Form -->
        <div class="booking-form-container">
          <div class="booking-form">
            <h2>Boek uw Consult</h2>
            <p class="form-intro">Vul uw gegevens in en wij nemen zo snel mogelijk contact met u op om een afspraak te bevestigen.</p>

            <form @submit.prevent="submitBooking" novalidate>
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label" for="firstName">Voornaam *</label>
                  <input id="firstName" v-model="form.firstName" type="text" class="form-input" required placeholder="Jan" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="lastName">Achternaam *</label>
                  <input id="lastName" v-model="form.lastName" type="text" class="form-input" required placeholder="Jansen" />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="email">E-mailadres *</label>
                <input id="email" v-model="form.email" type="email" class="form-input" required placeholder="jan@voorbeeld.nl" />
              </div>

              <div class="form-group">
                <label class="form-label" for="phone">Telefoonnummer</label>
                <input id="phone" v-model="form.phone" type="tel" class="form-input" placeholder="+31 6 00 00 00 00" />
              </div>

              <div class="form-group">
                <label class="form-label" for="consultType">Type Consult *</label>
                <select id="consultType" v-model="form.consultType" class="form-input">
                  <option value="">Selecteer type...</option>
                  <option v-for="t in consultTypes" :key="t.id" :value="t.id">{{ t.name }} – {{ t.price }}</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="preferredDate">Voorkeursdatum</label>
                <input id="preferredDate" v-model="form.preferredDate" type="date" class="form-input" :min="minDate" />
              </div>

              <div class="form-group">
                <label class="form-label" for="dosha">Wat is uw (vermoedelijke) dosha?</label>
                <select id="dosha" v-model="form.dosha" class="form-input">
                  <option value="">Ik weet het niet</option>
                  <option value="vata">Vata 🌬️</option>
                  <option value="pitta">Pitta 🔥</option>
                  <option value="kapha">Kapha 🌍</option>
                  <option value="mixed">Gemengd</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="health">Uw gezondheidsklachten of vragen</label>
                <textarea id="health" v-model="form.healthConcerns" class="form-input" rows="4" placeholder="Beschrijf kort uw klachten, vragen of doelen..."></textarea>
              </div>

              <div class="form-group">
                <label class="checkbox-label">
                  <input type="checkbox" v-model="form.privacy" required />
                  Ik ga akkoord met het <a href="#" style="color:var(--color-primary);">privacybeleid</a> *
                </label>
              </div>

              <button type="submit" class="btn btn-secondary submit-btn" :disabled="submitting">
                <span v-if="submitting">⏳ Bezig met verzenden...</span>
                <span v-else-if="submitted">✅ Aanvraag ontvangen!</span>
                <span v-else>📋 Consult Aanvragen</span>
              </button>

              <div v-if="submitted" class="success-msg alert alert-success">
                <span>✅</span>
                <div>
                  <strong>Bedankt {{ form.firstName }}!</strong>
                  <p>Wij nemen binnen 24 uur contact met u op om uw consult te bevestigen.</p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useSEO } from '../composables/useSEO.js'

useSEO({
  title: 'Boek een Ayurveda Consult – Persoonlijk Advies',
  description: 'Boek een persoonlijk Ayurvedisch consult bij onze gecertificeerde specialist. Ontdek uw dosha en ontvang advies op maat.',
  keywords: 'ayurveda consult, dosha test, ayurveda specialist, ayurvedisch advies',
  canonical: 'https://www.ayurvedashop.nl/consult',
})

const selectedType = ref('basis')
const submitting = ref(false)
const submitted = ref(false)

const minDate = new Date().toISOString().split('T')[0]

const form = reactive({
  firstName: '', lastName: '', email: '', phone: '',
  consultType: '', preferredDate: '', dosha: '',
  healthConcerns: '', privacy: false,
})

const steps = [
  { title: 'Intake gesprek', desc: 'We bespreken uw gezondheid, levensstijl en doelen in een vertrouwelijke omgeving.' },
  { title: 'Dosha analyse', desc: 'Onze specialist bepaalt uw unieke dosha-constitutie via pols-diagnose en vragenlijst.' },
  { title: 'Persoonlijk adviesplan', desc: 'U ontvangt een op maat gemaakt plan met productaanbevelingen, voedingsadvies en leefstijltips.' },
  { title: 'Nazorg', desc: 'Na het consult kunt u altijd terecht voor follow-up vragen via e-mail.' },
]

const consultTypes = [
  { id: 'basis', icon: '🌱', name: 'Basis Consult', duration: '45 minuten', price: '€65', description: 'Perfect voor een eerste kennismaking met Ayurveda en het bepalen van uw dosha.', features: ['Dosha bepaling', 'Basisadvies voeding', 'Productaanbevelingen', 'Schriftelijk verslag'] },
  { id: 'uitgebreid', icon: '🌿', name: 'Uitgebreid Consult', duration: '90 minuten', price: '€120', description: 'Een diepgaand consult voor specifieke klachten en een compleet Ayurvedisch leefstijlplan.', features: ['Uitgebreide dosha analyse', 'Pols-diagnose', 'Gedetailleerd voedingsplan', 'Persoonlijke kruidenformule', 'Schriftelijk verslag', '1 maand e-mail support'] },
  { id: 'online', icon: '💻', name: 'Online Consult', duration: '60 minuten', price: '€75', description: 'Geniet van persoonlijk Ayurvedisch advies vanuit het comfort van uw thuis via video.', features: ['Dosha analyse', 'Voedings- en leefstijladvies', 'Productaanbevelingen', 'Schriftelijk verslag', 'Flexibele tijden'] },
]

async function submitBooking() {
  if (!form.firstName || !form.email || !form.privacy) return
  submitting.value = true
  await new Promise(r => setTimeout(r, 1800))
  submitting.value = false
  submitted.value = true
}
</script>

<style scoped>
.page-hero { background: linear-gradient(135deg, #005c32, #00904e); color: white; padding: 3.5rem 0; text-align: center; }
.page-hero h1 { color: white; font-size: clamp(1.75rem, 3vw, 2.75rem); margin: 0.75rem 0 1rem; }
.page-hero p { color: rgba(255,255,255,0.85); font-size: 1.05rem; max-width: 600px; margin: 0 auto; }

.consult-layout { display: grid; grid-template-columns: 1fr 420px; gap: 3rem; align-items: start; }

/* Steps */
.consult-info h2 { font-size: 1.5rem; margin-bottom: 1.5rem; }
.consult-steps { display: flex; flex-direction: column; gap: 1.25rem; margin-bottom: 3rem; }
.step { display: flex; gap: 1.25rem; align-items: flex-start; }
.step-num { width: 36px; height: 36px; background: var(--color-primary); color: white; border-radius: var(--radius-full); display: flex; align-items: center; justify-content: center; font-weight: 700; flex-shrink: 0; font-size: 0.9rem; }
.step h3 { font-size: 1rem; margin-bottom: 0.25rem; }
.step p { font-size: 0.875rem; color: var(--color-gray); }

/* Consult Types */
.consult-types { margin-bottom: 3rem; }
.consult-types h2 { font-size: 1.5rem; margin-bottom: 1.25rem; }
.consult-type-card {
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1.5rem;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: var(--transition);
}
.consult-type-card:hover { border-color: var(--color-primary); }
.consult-type-card.selected { border-color: var(--color-primary); background: var(--color-primary-light); }
.type-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 0.75rem; }
.type-icon { font-size: 1.75rem; }
.type-header h3 { font-size: 1rem; margin-bottom: 0.1rem; }
.type-duration { font-size: 0.8rem; color: var(--color-gray); }
.type-price { margin-left: auto; font-size: 1.25rem; font-weight: 700; color: var(--color-primary); }
.consult-type-card > p { font-size: 0.875rem; color: var(--color-gray); margin-bottom: 0.75rem; }
.consult-type-card ul { display: flex; flex-direction: column; gap: 0.3rem; }
.consult-type-card li { font-size: 0.82rem; color: var(--color-primary-dark); }

.dosha-quiz { background: linear-gradient(135deg, var(--color-primary-light), white); border-radius: var(--radius-md); padding: 2rem; border: 1px solid rgba(0,144,78,0.15); }
.dosha-quiz h2 { font-size: 1.25rem; margin-bottom: 0.75rem; }
.dosha-quiz p { font-size: 0.9rem; color: var(--color-gray); margin-bottom: 1.25rem; }

/* Booking Form */
.booking-form-container { position: sticky; top: calc(var(--header-height) + 1rem); }
.booking-form {
  background: white;
  border-radius: var(--radius-md);
  padding: 2rem;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
}
.booking-form h2 { font-size: 1.35rem; margin-bottom: 0.5rem; }
.form-intro { font-size: 0.875rem; color: var(--color-gray); margin-bottom: 1.5rem; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.form-group { margin-bottom: 1.1rem; }
textarea.form-input { resize: vertical; min-height: 100px; }
.checkbox-label { display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.875rem; cursor: pointer; line-height: 1.5; }
.checkbox-label input { margin-top: 2px; accent-color: var(--color-primary); }
.submit-btn { width: 100%; justify-content: center; margin-top: 0.5rem; font-size: 1rem; padding: 1rem; }
.submit-btn:disabled { opacity: 0.7; cursor: not-allowed; transform: none; }
.success-msg { margin-top: 1.25rem; }
.success-msg strong { display: block; margin-bottom: 0.25rem; }
.success-msg p { font-size: 0.875rem; margin: 0; }

@media (max-width: 1024px) {
  .consult-layout { grid-template-columns: 1fr; }
  .booking-form-container { position: static; }
}
@media (max-width: 640px) {
  .form-row { grid-template-columns: 1fr; }
}
</style>
