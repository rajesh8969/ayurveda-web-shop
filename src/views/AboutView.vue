<template>
  <div class="about-page">
    <div class="page-hero">
      <div class="container">
        <h1>Over AyurvedaShop.nl</h1>
        <p>Uw betrouwbare partner in authentieke Ayurvedische kwaliteit</p>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="about-intro">
          <div class="intro-text">
            <span class="badge badge-green">🌿 Ons Verhaal</span>
            <h2>Passie voor Ayurveda, Toewijding aan Kwaliteit</h2>
            <p>AyurvedaShop.nl werd in 2010 opgericht vanuit een diepe passie voor de wijsheid van Ayurveda. Na jaren studie in India en samenwerking met vooraanstaande Ayurvedische artsen, wilden we de beste authentieke producten toegankelijk maken voor iedereen in Nederland en België.</p>
            <p>Wij werken uitsluitend met gecertificeerde biologische leveranciers en controleren elk product op zuiverheid en werkzaamheid. Ons team bestaat uit ervaren Ayurveda specialisten, voedingsdeskundigen en kruidenexperts.</p>
            <div class="intro-stats">
              <div class="intro-stat"><strong>15+</strong><span>Jaar ervaring</span></div>
              <div class="intro-stat"><strong>5.000+</strong><span>Tevreden klanten</span></div>
              <div class="intro-stat"><strong>100+</strong><span>Producten</span></div>
              <div class="intro-stat"><strong>98%</strong><span>Tevredenheid</span></div>
            </div>
          </div>
          <div class="intro-image">
            <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&q=80" alt="Ons team van Ayurveda specialisten" />
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="section values-section">
      <div class="container">
        <h2 class="section-title text-center">Onze Waarden</h2>
        <div class="grid-3">
          <div v-for="v in values" :key="v.title" class="value-card">
            <span class="value-icon">{{ v.icon }}</span>
            <h3>{{ v.title }}</h3>
            <p>{{ v.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="section">
      <div class="container">
        <h2 class="section-title text-center">Ons Team</h2>
        <p class="section-subtitle text-center" style="margin:0 auto 3rem;">Gedreven professionals met een gedeelde passie voor Ayurveda</p>
        <div class="team-grid">
          <div v-for="member in team" :key="member.name" class="team-card">
            <div class="team-avatar">{{ member.emoji }}</div>
            <h3>{{ member.name }}</h3>
            <span class="team-role">{{ member.role }}</span>
            <p>{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Certifications -->
    <section class="section certs-section">
      <div class="container">
        <h2 class="section-title text-center">Keurmerken & Certificeringen</h2>
        <div class="certs-grid">
          <div v-for="cert in certs" :key="cert.name" class="cert-card">
            <span class="cert-icon">{{ cert.icon }}</span>
            <strong>{{ cert.name }}</strong>
            <p>{{ cert.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useSEO } from '../composables/useSEO.js'

useSEO({
  title: 'Over Ons – AyurvedaShop.nl',
  description: 'Leer meer over AyurvedaShop.nl: onze missie, team en passie voor authentieke Ayurvedische producten van de hoogste kwaliteit.',
  canonical: 'https://www.ayurvedashop.nl/over-ons',
})

const values = [
  { icon: '🌿', title: 'Authenticiteit', desc: 'Wij leveren uitsluitend authentieke Ayurvedische producten, bereid volgens traditionele methoden en gecertificeerd biologisch.' },
  { icon: '🔬', title: 'Kwaliteitscontrole', desc: 'Elk product wordt rigoureus getest op zuiverheid, werkzaamheid en veiligheid voor wij het aanbieden.' },
  { icon: '💚', title: 'Duurzaamheid', desc: 'Wij werken met leveranciers die eerlijk handelen, het milieu respecteren en duurzame landbouwmethoden hanteren.' },
  { icon: '🎓', title: 'Kennis & Expertise', desc: 'Ons team van Ayurveda specialisten staat klaar om u te adviseren en uw vragen te beantwoorden.' },
  { icon: '🤝', title: 'Klantgerichtheid', desc: 'Uw tevredenheid is onze prioriteit. Wij bieden 30 dagen retourrecht en snelle klantenservice.' },
  { icon: '🌍', title: 'Community', desc: 'Wij bouwen aan een community van Ayurveda-enthousiastelingen door educatie, blog en consulten.' },
]

const team = [
  { emoji: '👩‍⚕️', name: 'Dr. Priya Sharma', role: 'Hoofdspecialist Ayurveda', bio: 'BAMS gecertificeerd Ayurvedisch arts met 20 jaar klinische ervaring in India en Nederland.' },
  { emoji: '👨‍🌾', name: 'Raj Kumar', role: 'Productmanager', bio: 'Expert in Ayurvedische botanica en kwaliteitscontrole. Beheert relaties met onze leveranciers in India.' },
  { emoji: '👩‍💼', name: 'Lisa de Vries', role: 'Klantenservice & Educatie', bio: 'Gepassioneerd Ayurveda coach die klanten helpt de juiste producten te kiezen voor hun dosha.' },
  { emoji: '👨‍💻', name: 'Marco Peters', role: 'Operaties', bio: 'Zorgt voor soepele logistiek, snelle verzending en een perfecte bestelervaring voor al onze klanten.' },
]

const certs = [
  { icon: '🏆', name: 'USDA Biologisch', desc: 'Al onze kruiden en supplementen zijn USDA biologisch gecertificeerd' },
  { icon: '✅', name: 'ISO 22000', desc: 'Voedselveiligheidsmanagementsysteem gecertificeerd' },
  { icon: '🌿', name: 'EKO Keurmerk', desc: 'Erkend door de Europese biologische certificering' },
  { icon: '🔒', name: 'GMP Gecertificeerd', desc: 'Productie volgens Good Manufacturing Practice richtlijnen' },
]
</script>

<style scoped>
.page-hero { background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark)); color: white; padding: 3rem 0; text-align: center; }
.page-hero h1 { color: white; font-size: 2.5rem; margin-bottom: 0.5rem; }
.page-hero p { color: rgba(255,255,255,0.85); }

.about-intro { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
.intro-text h2 { font-size: 2rem; margin: 0.75rem 0 1.25rem; }
.intro-text p { font-size: 0.95rem; color: var(--color-gray); line-height: 1.8; margin-bottom: 1rem; }
.intro-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-top: 2rem; }
.intro-stat { text-align: center; background: var(--color-primary-light); padding: 1.25rem 0.5rem; border-radius: var(--radius-md); }
.intro-stat strong { display: block; font-size: 1.75rem; font-weight: 700; color: var(--color-primary); }
.intro-stat span { font-size: 0.78rem; color: var(--color-gray); }
.intro-image img { width: 100%; height: 450px; object-fit: cover; border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); }

.values-section { background: var(--color-light-gray); }
.text-center { text-align: center; }
.value-card { background: white; border-radius: var(--radius-md); padding: 2rem; border: 1px solid var(--color-border); transition: var(--transition-slow); text-align: center; }
.value-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); border-color: var(--color-primary); }
.value-icon { font-size: 2.5rem; display: block; margin-bottom: 1rem; }
.value-card h3 { font-size: 1.1rem; margin-bottom: 0.6rem; }
.value-card p { font-size: 0.875rem; color: var(--color-gray); line-height: 1.7; }

.team-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
.team-card { text-align: center; background: white; border-radius: var(--radius-md); padding: 2rem 1.5rem; border: 1px solid var(--color-border); transition: var(--transition-slow); }
.team-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); }
.team-avatar { font-size: 3.5rem; margin-bottom: 1rem; }
.team-card h3 { font-size: 1.05rem; margin-bottom: 0.25rem; }
.team-role { font-size: 0.8rem; color: var(--color-secondary); font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 0.75rem; }
.team-card p { font-size: 0.82rem; color: var(--color-gray); line-height: 1.6; }

.certs-section { background: var(--color-primary); }
.certs-section .section-title { color: white; }
.certs-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
.cert-card { background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2); border-radius: var(--radius-md); padding: 1.75rem; text-align: center; color: white; transition: var(--transition); }
.cert-card:hover { background: rgba(255,255,255,0.2); }
.cert-icon { font-size: 2rem; display: block; margin-bottom: 0.75rem; }
.cert-card strong { display: block; font-size: 0.95rem; margin-bottom: 0.4rem; }
.cert-card p { font-size: 0.8rem; color: rgba(255,255,255,0.75); line-height: 1.5; }

@media (max-width: 1024px) {
  .about-intro { grid-template-columns: 1fr; }
  .intro-image { display: none; }
  .team-grid { grid-template-columns: repeat(2, 1fr); }
  .certs-grid { grid-template-columns: repeat(2, 1fr); }
  .intro-stats { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .team-grid { grid-template-columns: 1fr; }
  .certs-grid { grid-template-columns: 1fr; }
}
</style>
