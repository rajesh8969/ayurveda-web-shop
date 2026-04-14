<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero" aria-label="Welkom bij AyurvedaShop.nl">
      <div class="hero__content">
        <div class="container">
          <div class="hero__inner">
            <div class="hero__text">
              <span class="hero__badge badge badge-green">🌿 Authentieke Ayurvedische Kwaliteit</span>
              <h1 class="hero__title">
                Ontdek de Kracht van<br/>
                <em>Ayurveda</em>
              </h1>
              <p class="hero__subtitle">
                Meer dan 5.000 tevreden klanten vertrouwen op onze authentieke Ayurvedische producten.
                Van klassieke kruiden tot luxe oliën — voor een leven in balans.
              </p>
              <div class="hero__ctas">
                <RouterLink to="/shop" class="btn btn-primary hero-btn">
                  🛍️ Bekijk de Webshop
                </RouterLink>
                <RouterLink to="/consult" class="btn btn-outline hero-btn">
                  📋 Boek een Consult
                </RouterLink>
              </div>
              <div class="hero__stats">
                <div class="stat">
                  <strong>5.000+</strong>
                  <span>Tevreden klanten</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat">
                  <strong>100%</strong>
                  <span>Biologisch gecertificeerd</span>
                </div>
                <div class="stat-divider"></div>
                <div class="stat">
                  <strong>15+</strong>
                  <span>Jaar ervaring</span>
                </div>
              </div>
            </div>
            <div class="hero__image">
              <div class="hero__img-container">
                <img
                  src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80"
                  alt="Ayurvedische producten en kruiden"
                  width="600" height="500"
                />
                <div class="hero__floating-card">
                  <span class="floating-icon">⭐</span>
                  <div>
                    <strong>4.9/5</strong>
                    <small>Op basis van 850+ reviews</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Wave -->
      <div class="hero__wave">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 20C480 40 240 80 0 40L0 80Z" fill="white"/>
        </svg>
      </div>
    </section>

    <!-- Trust Bar -->
    <section class="trust-bar section-sm">
      <div class="container">
        <div class="trust-grid">
          <div class="trust-item">
            <span class="trust-icon">🚚</span>
            <div>
              <strong>Gratis verzending</strong>
              <p>Bij bestellingen boven €40</p>
            </div>
          </div>
          <div class="trust-item">
            <span class="trust-icon">🔒</span>
            <div>
              <strong>Veilig betalen</strong>
              <p>iDEAL, Visa, Mastercard, PayPal</p>
            </div>
          </div>
          <div class="trust-item">
            <span class="trust-icon">🌿</span>
            <div>
              <strong>Biologisch gecertificeerd</strong>
              <p>100% authentieke kwaliteit</p>
            </div>
          </div>
          <div class="trust-item">
            <span class="trust-icon">↩️</span>
            <div>
              <strong>30 dagen retour</strong>
              <p>Geen vragen gesteld</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="section categories-section" aria-labelledby="categories-heading">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title" id="categories-heading">Onze Productcategorieën</h2>
          <p class="section-subtitle">Van krachtige supplementen tot luxe huidverzorging — vind alles voor uw Ayurvedische levensstijl.</p>
        </div>
        <div class="categories-grid">
          <RouterLink
            v-for="cat in productsStore.categories"
            :key="cat.id"
            :to="`/categorie/${cat.id}`"
            class="category-card"
          >
            <div class="category-img">
              <img :src="cat.image" :alt="`${cat.name} – Ayurvedische producten`" loading="lazy" />
              <div class="category-overlay"></div>
            </div>
            <div class="category-body">
              <span class="category-icon">{{ cat.icon }}</span>
              <h3>{{ cat.name }}</h3>
              <p>{{ cat.description }}</p>
              <span class="category-count">{{ cat.count }} producten</span>
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section featured-section" aria-labelledby="featured-heading">
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title" id="featured-heading">Bestsellers & Favorieten</h2>
            <p class="section-subtitle">De meest geliefde Ayurvedische producten van onze klanten.</p>
          </div>
          <RouterLink to="/shop" class="btn btn-outline">Bekijk alles →</RouterLink>
        </div>
        <div class="grid-4">
          <ProductCard v-for="product in productsStore.getFeaturedProducts" :key="product.id" :product="product" />
        </div>
      </div>
    </section>

    <!-- Dosha Banner -->
    <section class="dosha-section section">
      <div class="container">
        <div class="dosha-banner">
          <div class="dosha-text">
            <span class="badge badge-green">Ayurvedisch Advies</span>
            <h2>Wat is uw Dosha?</h2>
            <p>
              In de Ayurvedische leer heeft ieder mens een unieke constitutie — Vata, Pitta of Kapha.
              Ontdek uw dosha en ontvang persoonlijk advies over de producten die het beste bij u passen.
            </p>
            <div class="dosha-cards">
              <div class="dosha-card vata">
                <strong>🌬️ Vata</strong>
                <p>Luchtig, creatief, beweeglijk</p>
              </div>
              <div class="dosha-card pitta">
                <strong>🔥 Pitta</strong>
                <p>Vurig, scherp, gedreven</p>
              </div>
              <div class="dosha-card kapha">
                <strong>🌍 Kapha</strong>
                <p>Stabiel, zorgend, geduldig</p>
              </div>
            </div>
            <RouterLink to="/consult" class="btn btn-secondary">
              📋 Doe de Dosha Quiz
            </RouterLink>
          </div>
          <div class="dosha-image">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" alt="Ayurvedisch consult" />
          </div>
        </div>
      </div>
    </section>

    <!-- New Products -->
    <section class="section" aria-labelledby="new-heading">
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title" id="new-heading">Nieuw Binnen</h2>
            <p class="section-subtitle">De nieuwste toevoegingen aan ons Ayurvedische assortiment.</p>
          </div>
          <RouterLink to="/shop" class="btn btn-outline">Bekijk alles →</RouterLink>
        </div>
        <div class="grid-4">
          <ProductCard v-for="product in newProducts" :key="product.id" :product="product" />
        </div>
      </div>
    </section>

    <!-- Blog Preview -->
    <section class="section blog-section" aria-labelledby="blog-heading">
      <div class="container">
        <div class="section-header-row">
          <div>
            <h2 class="section-title" id="blog-heading">Ayurveda Blog</h2>
            <p class="section-subtitle">Inspiratie, tips en kennis over Ayurvedische levensstijl.</p>
          </div>
          <RouterLink to="/blog" class="btn btn-outline">Alle artikelen →</RouterLink>
        </div>
        <div class="blog-grid">
          <article v-for="post in blogPosts" :key="post.id" class="blog-card">
            <RouterLink :to="`/blog/${post.slug}`" class="blog-img-link">
              <img :src="post.image" :alt="post.title" loading="lazy" />
              <span class="blog-category">{{ post.category }}</span>
            </RouterLink>
            <div class="blog-body">
              <time class="blog-date" :datetime="post.dateIso">{{ post.date }}</time>
              <h3><RouterLink :to="`/blog/${post.slug}`">{{ post.title }}</RouterLink></h3>
              <p>{{ post.excerpt }}</p>
              <RouterLink :to="`/blog/${post.slug}`" class="read-more">Lees meer →</RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section testimonials-section" aria-labelledby="testimonials-heading">
      <div class="container">
        <h2 class="section-title text-center" id="testimonials-heading">Wat Onze Klanten Zeggen</h2>
        <p class="section-subtitle text-center" style="margin: 0 auto 3rem;">Meer dan 5.000 tevreden klanten kiezen voor AyurvedaShop.nl.</p>
        <div class="testimonials-grid">
          <blockquote v-for="t in testimonials" :key="t.id" class="testimonial-card">
            <div class="testimonial-stars">★★★★★</div>
            <p>"{{ t.text }}"</p>
            <footer>
              <strong>{{ t.name }}</strong>
              <span>{{ t.location }}</span>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useSEO } from '../composables/useSEO.js'
import { useProductsStore } from '../stores/products.js'
import ProductCard from '../components/ui/ProductCard.vue'

useSEO({
  title: 'AyurvedaShop.nl – Authentieke Ayurvedische Producten Online',
  description: 'De specialist in authentieke Ayurvedische producten. Kruiden, oliën, supplementen en huidverzorging voor een gezond en evenwichtig leven. Snel geleverd in Nederland en België.',
  keywords: 'ayurveda, ayurvedische producten, kruiden, ashwagandha, triphala, ayurveda supplement',
  canonical: 'https://www.ayurvedashop.nl/',
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'AyurvedaShop.nl',
    description: 'De specialist in authentieke Ayurvedische producten',
    url: 'https://www.ayurvedashop.nl',
    telephone: '+31-20-000-0000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Herengracht 100',
      addressLocality: 'Amsterdam',
      postalCode: '1015 BS',
      addressCountry: 'NL',
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'],
      opens: '09:00',
      closes: '17:00',
    }],
    priceRange: '€€',
  }
})

const productsStore = useProductsStore()
const newProducts = computed(() => productsStore.products.filter(p => p.isNew))

const blogPosts = [
  {
    id: 1, slug: 'wat-is-ayurveda',
    title: 'Wat is Ayurveda? Een complete inleiding',
    excerpt: 'Ayurveda is een meer dan 5.000 jaar oude geneeswijze uit India. Leer de basisprincipes en hoe u Ayurveda kunt toepassen in uw dagelijks leven.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    category: 'Basis Ayurveda',
    date: '10 april 2026',
    dateIso: '2026-04-10',
  },
  {
    id: 2, slug: 'ashwagandha-voordelen',
    title: 'Ashwagandha: De adaptogene Stressverlichter',
    excerpt: 'Ontdek de wetenschappelijk onderbouwde voordelen van Ashwagandha voor stress, energie en een gezond immuunsysteem.',
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80',
    category: 'Kruiden & Supplementen',
    date: '5 april 2026',
    dateIso: '2026-04-05',
  },
  {
    id: 3, slug: 'abhyanga-zelfmassage',
    title: 'Abhyanga: De Heilzame Ayurvedische Zelfmassage',
    excerpt: 'Leer hoe u de traditionele Ayurvedische oliemassage thuis kunt uitvoeren en welke oliën het beste bij uw dosha passen.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    category: 'Zelfzorg & Rituelen',
    date: '1 april 2026',
    dateIso: '2026-04-01',
  },
]

const testimonials = [
  { id: 1, text: 'De Ashwagandha capsules hebben mijn slaap enorm verbeterd. Ik slaap dieper en word uitgerust wakker. Absoluut een aanrader!', name: 'Marieke V.', location: 'Amsterdam' },
  { id: 2, text: 'Geweldige kwaliteit producten en snelle levering. De Kumkumadi olie is fantastisch voor mijn huid. Mijn go-to webshop!', name: 'Thomas R.', location: 'Rotterdam' },
  { id: 3, text: 'Na het Ayurveda consult weet ik eindelijk welke producten bij mijn dosha passen. Zo persoonlijk en professioneel!', name: 'Anita K.', location: 'Utrecht' },
]
</script>

<style scoped>
/* Hero */
.hero {
  background: linear-gradient(135deg, #003d21 0%, #005c32 40%, #007a42 70%, #00904e 100%);
  color: white;
  position: relative;
  overflow: hidden;
  padding: 4rem 0 5rem;
}
.hero::before {
  content: '';
  position: absolute;
  top: -50%; right: -10%;
  width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%);
  border-radius: 50%;
}
.hero__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}
.hero__badge {
  margin-bottom: 1.25rem;
  display: inline-block;
  background: rgba(255,255,255,0.15);
  color: rgba(255,255,255,0.95);
  border: 1px solid rgba(255,255,255,0.25);
}
.hero__title {
  font-size: clamp(2.2rem, 4vw, 3.5rem);
  font-weight: 700;
  color: white;
  line-height: 1.2;
  margin-bottom: 1.25rem;
}
.hero__title em { font-style: italic; color: #7dffb3; }
.hero__subtitle {
  font-size: 1.05rem;
  color: rgba(255,255,255,0.85);
  line-height: 1.7;
  margin-bottom: 2rem;
  max-width: 480px;
}
.hero__ctas { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
.hero-btn { font-size: 1rem; padding: 0.875rem 2rem; }
.btn-outline { border-color: rgba(255,255,255,0.5); color: white; }
.btn-outline:hover { background: rgba(255,255,255,0.15); color: white; border-color: white; }

.hero__stats { display: flex; align-items: center; gap: 1.5rem; }
.stat { display: flex; flex-direction: column; }
.stat strong { font-size: 1.5rem; font-weight: 700; color: white; }
.stat span { font-size: 0.8rem; color: rgba(255,255,255,0.7); }
.stat-divider { width: 1px; height: 40px; background: rgba(255,255,255,0.3); }

.hero__img-container {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
}
.hero__img-container img {
  width: 100%; height: 420px;
  object-fit: cover;
  border-radius: var(--radius-lg);
}
.hero__floating-card {
  position: absolute;
  bottom: 1.5rem; left: 1.5rem;
  background: white;
  border-radius: var(--radius-md);
  padding: 0.875rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: var(--shadow-lg);
}
.floating-icon { font-size: 1.5rem; }
.hero__floating-card strong { display: block; font-size: 1.1rem; color: var(--color-dark); }
.hero__floating-card small { font-size: 0.75rem; color: var(--color-gray); }
.hero__wave { position: absolute; bottom: -1px; left: 0; right: 0; }
.hero__wave svg { width: 100%; height: 80px; }

/* Trust Bar */
.trust-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding: 1.5rem;
  background: var(--color-primary-light);
  border-radius: var(--radius-lg);
  border: 1px solid rgba(0,144,78,0.15);
}
.trust-item { display: flex; align-items: center; gap: 1rem; }
.trust-icon { font-size: 2rem; flex-shrink: 0; }
.trust-item strong { display: block; font-size: 0.95rem; color: var(--color-dark); margin-bottom: 0.1rem; }
.trust-item p { font-size: 0.8rem; color: var(--color-gray); }

/* Categories */
.section-header { text-align: center; margin-bottom: 3rem; }
.section-header .section-subtitle { margin: 0 auto; }
.section-header-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 2.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}
.categories-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}
.category-card {
  border-radius: var(--radius-md);
  overflow: hidden;
  position: relative;
  background: var(--color-dark);
  display: block;
  text-decoration: none;
  box-shadow: var(--shadow-md);
  transition: var(--transition-slow);
}
.category-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
.category-img {
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
}
.category-img img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
  filter: brightness(0.75);
}
.category-card:hover .category-img img { transform: scale(1.08); filter: brightness(0.6); }
.category-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 60%);
}
.category-body {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: 1.5rem;
  color: white;
}
.category-icon { font-size: 1.75rem; display: block; margin-bottom: 0.4rem; }
.category-body h3 { font-size: 1.15rem; font-weight: 700; margin-bottom: 0.3rem; }
.category-body p { font-size: 0.8rem; color: rgba(255,255,255,0.8); margin-bottom: 0.5rem; }
.category-count {
  font-size: 0.75rem;
  background: rgba(255,255,255,0.15);
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-full);
}

/* Dosha Section */
.dosha-section { background: linear-gradient(135deg, var(--color-primary-light), white); }
.dosha-banner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  background: white;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}
.dosha-text {
  padding: 3rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.dosha-text h2 { font-size: 2rem; }
.dosha-text p { color: var(--color-gray); line-height: 1.7; }
.dosha-cards {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.dosha-card {
  flex: 1;
  min-width: 100px;
  padding: 1rem;
  border-radius: var(--radius-md);
  text-align: center;
  border: 2px solid transparent;
  transition: var(--transition);
}
.dosha-card strong { display: block; font-size: 0.9rem; margin-bottom: 0.25rem; }
.dosha-card p { font-size: 0.75rem; }
.dosha-card.vata { background: #e0f4fa; border-color: var(--color-teal); color: #0d7096; }
.dosha-card.pitta { background: var(--color-secondary-light); border-color: var(--color-secondary); color: #b85800; }
.dosha-card.kapha { background: var(--color-primary-light); border-color: var(--color-primary); color: var(--color-primary-dark); }
.dosha-image img {
  width: 100%; height: 450px;
  object-fit: cover;
}

/* Blog */
.blog-section { background: var(--color-light-gray); }
.blog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.75rem;
}
.blog-card {
  background: white;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: var(--transition-slow);
  border: 1px solid var(--color-border);
}
.blog-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); }
.blog-img-link { display: block; position: relative; overflow: hidden; aspect-ratio: 16/9; }
.blog-img-link img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
.blog-card:hover .blog-img-link img { transform: scale(1.05); }
.blog-category {
  position: absolute; top: 0.75rem; left: 0.75rem;
  background: var(--color-primary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  font-size: 0.72rem;
  font-weight: 600;
}
.blog-body { padding: 1.25rem; }
.blog-date { font-size: 0.8rem; color: var(--color-gray); display: block; margin-bottom: 0.5rem; }
.blog-body h3 { font-size: 1rem; margin-bottom: 0.6rem; line-height: 1.4; }
.blog-body h3 a:hover { color: var(--color-primary); }
.blog-body p { font-size: 0.85rem; color: var(--color-gray); line-height: 1.6; margin-bottom: 0.75rem; }
.read-more { font-size: 0.85rem; color: var(--color-primary); font-weight: 600; }
.read-more:hover { color: var(--color-primary-dark); }

/* Testimonials */
.testimonials-section { background: var(--color-primary); }
.testimonials-section .section-title,
.testimonials-section .section-subtitle { color: white; }
.text-center { text-align: center; }
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.testimonial-card {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: var(--radius-md);
  padding: 2rem;
  color: white;
  transition: var(--transition);
}
.testimonial-card:hover { background: rgba(255,255,255,0.18); transform: translateY(-4px); }
.testimonial-stars { color: #fbbf24; font-size: 1.1rem; margin-bottom: 1rem; letter-spacing: 2px; }
.testimonial-card p { font-size: 0.9rem; line-height: 1.7; margin-bottom: 1.25rem; color: rgba(255,255,255,0.9); }
.testimonial-card footer { display: flex; flex-direction: column; }
.testimonial-card footer strong { font-size: 0.9rem; color: white; }
.testimonial-card footer span { font-size: 0.78rem; color: rgba(255,255,255,0.65); }

/* Responsive */
@media (max-width: 1024px) {
  .hero__inner { grid-template-columns: 1fr; gap: 2rem; }
  .hero__image { display: none; }
  .trust-grid { grid-template-columns: repeat(2, 1fr); }
  .categories-grid { grid-template-columns: repeat(2, 1fr); }
  .dosha-banner { grid-template-columns: 1fr; }
  .dosha-image { display: none; }
  .testimonials-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .trust-grid { grid-template-columns: 1fr; }
  .categories-grid { grid-template-columns: 1fr; }
  .blog-grid { grid-template-columns: 1fr; }
  .testimonials-grid { grid-template-columns: 1fr; }
  .hero__stats { flex-wrap: wrap; gap: 1rem; }
}
</style>
