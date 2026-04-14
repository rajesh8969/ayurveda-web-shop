<template>
  <div class="blog-post-page">
    <div class="post-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <RouterLink to="/">Home</RouterLink> <span>›</span>
          <RouterLink to="/blog">Blog</RouterLink> <span>›</span>
          <span>{{ post.title }}</span>
        </nav>
        <span class="badge badge-green">{{ post.category }}</span>
        <h1>{{ post.title }}</h1>
        <div class="post-meta">
          <span>✍️ {{ post.author }}</span>
          <span>📅 {{ post.date }}</span>
          <span>🕐 {{ post.readTime }}</span>
        </div>
      </div>
    </div>

    <div class="container post-layout section">
      <!-- Article -->
      <article class="post-content" itemscope itemtype="https://schema.org/BlogPosting">
        <meta itemprop="headline" :content="post.title" />
        <meta itemprop="datePublished" :content="post.dateIso" />
        <meta itemprop="author" :content="post.author" />

        <img :src="post.heroImage" :alt="post.title" class="post-hero-img" itemprop="image" />

        <div class="post-body" itemprop="articleBody">
          <p class="lead">{{ post.excerpt }}</p>

          <h2>Wat is Ayurveda?</h2>
          <p>Ayurveda, letterlijk "kennis van het leven" (Sanskriet: Ayur = leven, Veda = kennis), is een holistische geneeswijze die meer dan 5.000 jaar geleden in India is ontstaan. Het beschouwt de mens als een geheel van lichaam, geest en ziel en streeft naar balans tussen deze drie aspecten.</p>

          <p>In de Ayurvedische leer bestaat de natuur — en alles wat erin leeft — uit vijf elementen: <strong>Aarde, Water, Vuur, Lucht en Ruimte</strong>. Deze elementen combineren tot drie biotypen of doshas: <strong>Vata</strong> (Lucht + Ruimte), <strong>Pitta</strong> (Vuur + Water) en <strong>Kapha</strong> (Aarde + Water).</p>

          <div class="info-box">
            <h3>🌿 De Drie Doshas</h3>
            <div class="dosha-grid">
              <div class="dosha-item vata">
                <strong>🌬️ Vata</strong>
                <p>Luchtig, creatief, beweeglijk. Geassocieerd met beweging en communicatie.</p>
              </div>
              <div class="dosha-item pitta">
                <strong>🔥 Pitta</strong>
                <p>Vurig, scherp, gedreven. Geassocieerd met metabolisme en transformatie.</p>
              </div>
              <div class="dosha-item kapha">
                <strong>🌍 Kapha</strong>
                <p>Stabiel, zorgend, geduldig. Geassocieerd met structuur en voeding.</p>
              </div>
            </div>
          </div>

          <h2>Hoe Ayurveda te integreren in uw dagelijks leven</h2>
          <p>U hoeft geen Ayurveda-specialist te zijn om te profiteren van de wijsheid van Ayurveda. Begin simpel:</p>
          <ul>
            <li>Start de dag met een glas warm water met citroen</li>
            <li>Eet op vaste tijden en eet bewust</li>
            <li>Gebruik Ayurvedische kruiden zoals Ashwagandha, Triphala of Tulsi</li>
            <li>Voer een dagelijkse oliemassage (Abhyanga) uit</li>
            <li>Breng ritme en regelmaat in uw dagroutine</li>
          </ul>

          <h2>Producten voor uw Ayurvedische Routine</h2>
          <p>Bij AyurvedaShop.nl vindt u alle authentieke producten die u nodig heeft om uw Ayurvedische levensstijl te ondersteunen. Van biologische supplementen tot luxe massageoliën.</p>
        </div>

        <!-- Share -->
        <div class="post-share">
          <span>Deel dit artikel:</span>
          <button class="share-btn">Facebook</button>
          <button class="share-btn">Twitter</button>
          <button class="share-btn">WhatsApp</button>
        </div>
      </article>

      <!-- Sidebar -->
      <aside class="post-sidebar">
        <div class="sidebar-widget">
          <h3>Over de Auteur</h3>
          <div class="author-card">
            <div class="author-avatar">👩‍⚕️</div>
            <div>
              <strong>Dr. Priya Sharma</strong>
              <p>Ayurvedisch arts met 15 jaar ervaring. Gespecialiseerd in Panchakarma en kruidengeneeskunde.</p>
            </div>
          </div>
        </div>

        <div class="sidebar-widget">
          <h3>Recente Artikelen</h3>
          <ul class="recent-posts">
            <li v-for="p in recentPosts" :key="p.slug">
              <RouterLink :to="`/blog/${p.slug}`">{{ p.title }}</RouterLink>
              <time>{{ p.date }}</time>
            </li>
          </ul>
        </div>

        <div class="sidebar-widget cta-widget">
          <h3>Boek een Consult</h3>
          <p>Persoonlijk Ayurvedisch advies op maat voor uw unieke constitutie.</p>
          <RouterLink to="/consult" class="btn btn-secondary" style="width:100%;justify-content:center;">📋 Boek nu</RouterLink>
        </div>

        <div class="sidebar-widget">
          <h3>Gerelateerde Producten</h3>
          <div class="sidebar-products">
            <RouterLink v-for="p in sidebarProducts" :key="p.id" :to="`/product/${p.slug}`" class="sidebar-product">
              <img :src="p.image" :alt="p.name" />
              <div>
                <span>{{ p.name }}</span>
                <strong>€{{ p.price.toFixed(2).replace('.', ',') }}</strong>
              </div>
            </RouterLink>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSEO } from '../composables/useSEO.js'
import { useProductsStore } from '../stores/products.js'

const route = useRoute()
const productsStore = useProductsStore()

const post = {
  slug: route.params.slug,
  title: 'Wat is Ayurveda? Een complete inleiding voor beginners',
  excerpt: 'Ayurveda is een meer dan 5.000 jaar oude geneeswijze uit India die het leven beschouwt als een evenwicht tussen lichaam, geest en ziel.',
  category: 'Basis Ayurveda',
  author: 'Dr. Priya Sharma',
  date: '10 april 2026',
  dateIso: '2026-04-10',
  readTime: '8 min lezen',
  heroImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1000&q=80',
}

useSEO({
  title: `${post.title} | AyurvedaShop Blog`,
  description: post.excerpt,
  keywords: 'ayurveda, doshas, vata pitta kapha, ayurvedische levensstijl',
  canonical: `https://www.ayurvedashop.nl/blog/${post.slug}`,
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.dateIso,
    publisher: { '@type': 'Organization', name: 'AyurvedaShop.nl' },
  }
})

const recentPosts = [
  { slug: 'ashwagandha-voordelen', title: 'Ashwagandha: De adaptogene Stressverlichter', date: '5 apr 2026' },
  { slug: 'abhyanga-zelfmassage', title: 'Abhyanga Zelfmassage Gids', date: '1 apr 2026' },
  { slug: 'vata-dosha-balanceren', title: 'Vata Dosha in Balans', date: '28 mrt 2026' },
]

const sidebarProducts = computed(() => productsStore.products.slice(0, 3))
</script>

<style scoped>
.post-hero { background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark)); color: white; padding: 3rem 0 2rem; }
.breadcrumb { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; margin-bottom: 1rem; color: rgba(255,255,255,0.8); }
.breadcrumb a { color: rgba(255,255,255,0.8); }
.breadcrumb a:hover { color: white; }
.post-hero h1 { font-size: clamp(1.5rem, 3vw, 2.5rem); color: white; margin: 0.75rem 0; max-width: 800px; }
.post-meta { display: flex; gap: 1.5rem; font-size: 0.85rem; color: rgba(255,255,255,0.8); flex-wrap: wrap; }

.post-layout { display: grid; grid-template-columns: 1fr 320px; gap: 3rem; align-items: start; }

/* Article */
.post-content { background: white; border-radius: var(--radius-md); border: 1px solid var(--color-border); overflow: hidden; }
.post-hero-img { width: 100%; height: 400px; object-fit: cover; }
.post-body { padding: 2.5rem; }
.lead { font-size: 1.1rem; color: var(--color-dark); line-height: 1.8; margin-bottom: 2rem; font-style: italic; border-left: 4px solid var(--color-primary); padding-left: 1.25rem; }
.post-body h2 { font-size: 1.5rem; margin: 2rem 0 1rem; color: var(--color-primary); }
.post-body p { font-size: 0.95rem; color: #444; line-height: 1.8; margin-bottom: 1.25rem; }
.post-body ul { margin: 0.75rem 0 1.5rem 1.5rem; }
.post-body ul li { font-size: 0.95rem; color: #444; line-height: 1.7; margin-bottom: 0.4rem; list-style: disc; }
.post-body strong { color: var(--color-dark); }

.info-box { background: var(--color-primary-light); border-radius: var(--radius-md); padding: 1.75rem; margin: 2rem 0; border: 1px solid rgba(0,144,78,0.15); }
.info-box h3 { font-size: 1.1rem; margin-bottom: 1rem; }
.dosha-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.dosha-item { background: white; padding: 1rem; border-radius: var(--radius-sm); text-align: center; }
.dosha-item strong { display: block; font-size: 0.9rem; margin-bottom: 0.35rem; }
.dosha-item p { font-size: 0.8rem; color: var(--color-gray); margin: 0; }
.dosha-item.vata { border-top: 3px solid var(--color-teal); }
.dosha-item.pitta { border-top: 3px solid var(--color-secondary); }
.dosha-item.kapha { border-top: 3px solid var(--color-primary); }

.post-share { padding: 1.5rem 2.5rem; border-top: 1px solid var(--color-border); display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; }
.post-share span { font-size: 0.875rem; font-weight: 600; color: var(--color-gray); }
.share-btn { padding: 0.4rem 1rem; border: 1.5px solid var(--color-border); border-radius: var(--radius-full); background: white; cursor: pointer; font-size: 0.8rem; font-weight: 500; color: var(--color-gray); transition: var(--transition); }
.share-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }

/* Sidebar */
.post-sidebar { position: sticky; top: calc(var(--header-height) + 1rem); display: flex; flex-direction: column; gap: 1.5rem; }
.sidebar-widget { background: white; border-radius: var(--radius-md); padding: 1.5rem; border: 1px solid var(--color-border); }
.sidebar-widget h3 { font-size: 0.95rem; font-family: var(--font-body); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-gray); margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid var(--color-primary); }

.author-card { display: flex; gap: 0.875rem; align-items: flex-start; }
.author-avatar { font-size: 2.5rem; flex-shrink: 0; }
.author-card strong { display: block; font-size: 0.9rem; margin-bottom: 0.3rem; }
.author-card p { font-size: 0.8rem; color: var(--color-gray); line-height: 1.5; }

.recent-posts { display: flex; flex-direction: column; gap: 0.875rem; }
.recent-posts li { display: flex; flex-direction: column; gap: 0.2rem; }
.recent-posts a { font-size: 0.875rem; font-weight: 500; color: var(--color-dark); line-height: 1.4; }
.recent-posts a:hover { color: var(--color-primary); }
.recent-posts time { font-size: 0.75rem; color: var(--color-gray); }

.cta-widget { background: var(--color-primary-light); }
.cta-widget p { font-size: 0.875rem; color: var(--color-gray); margin-bottom: 1rem; }

.sidebar-products { display: flex; flex-direction: column; gap: 0.875rem; }
.sidebar-product { display: flex; align-items: center; gap: 0.875rem; text-decoration: none; transition: var(--transition); }
.sidebar-product:hover { opacity: 0.8; }
.sidebar-product img { width: 56px; height: 56px; object-fit: cover; border-radius: var(--radius-sm); flex-shrink: 0; }
.sidebar-product div { display: flex; flex-direction: column; }
.sidebar-product span { font-size: 0.8rem; color: var(--color-dark); font-weight: 500; line-height: 1.3; margin-bottom: 0.2rem; }
.sidebar-product strong { font-size: 0.875rem; color: var(--color-primary); }

@media (max-width: 1024px) {
  .post-layout { grid-template-columns: 1fr; }
  .post-sidebar { position: static; }
  .dosha-grid { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .post-body { padding: 1.5rem; }
}
</style>
