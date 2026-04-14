<template>
  <div class="blog-page">
    <div class="page-hero">
      <div class="container">
        <h1>Ayurveda Blog</h1>
        <p>Kennis, tips en inspiratie voor een Ayurvedische levensstijl</p>
      </div>
    </div>

    <div class="container section">
      <!-- Categories -->
      <div class="blog-categories">
        <button v-for="cat in categories" :key="cat" @click="selectedCat = cat" :class="['cat-btn', { active: selectedCat === cat }]">
          {{ cat }}
        </button>
      </div>

      <!-- Featured Post -->
      <article class="featured-post">
        <RouterLink to="/blog/wat-is-ayurveda" class="featured-img">
          <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80" alt="Wat is Ayurveda?" />
          <span class="featured-label">✨ Uitgelicht artikel</span>
        </RouterLink>
        <div class="featured-body">
          <span class="badge badge-green">Basis Ayurveda</span>
          <h2><RouterLink to="/blog/wat-is-ayurveda">Wat is Ayurveda? Een complete introductie voor beginners</RouterLink></h2>
          <time datetime="2026-04-10">10 april 2026</time>
          <p>Ayurveda is een meer dan 5.000 jaar oude geneeswijze uit India die nog steeds uiterst actueel is. In dit artikel leggen we de basisprincipes uit: de drie doshas, de vijf elementen en hoe u Ayurveda kunt integreren in uw dagelijks leven.</p>
          <RouterLink to="/blog/wat-is-ayurveda" class="btn btn-primary">Lees artikel →</RouterLink>
        </div>
      </article>

      <!-- Blog Grid -->
      <div class="blog-grid">
        <article v-for="post in filteredPosts" :key="post.id" class="blog-card" :itemscope="true" itemtype="https://schema.org/BlogPosting">
          <RouterLink :to="`/blog/${post.slug}`" class="blog-img-link">
            <img :src="post.image" :alt="post.title" loading="lazy" itemprop="image" />
            <span class="blog-cat-label">{{ post.category }}</span>
          </RouterLink>
          <div class="blog-body">
            <time class="blog-date" :datetime="post.dateIso" itemprop="datePublished">{{ post.date }}</time>
            <h3 itemprop="headline"><RouterLink :to="`/blog/${post.slug}`">{{ post.title }}</RouterLink></h3>
            <p itemprop="description">{{ post.excerpt }}</p>
            <div class="blog-meta">
              <span>✍️ {{ post.author }}</span>
              <span>🕐 {{ post.readTime }}</span>
            </div>
            <RouterLink :to="`/blog/${post.slug}`" class="read-more">Lees meer →</RouterLink>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useSEO } from '../composables/useSEO.js'

useSEO({
  title: 'Ayurveda Blog – Tips, Kennis & Inspiratie',
  description: 'Lees onze Ayurveda blog voor praktische tips, kruidenkennis, dosha-informatie en inspiratie voor een gezonde Ayurvedische levensstijl.',
  keywords: 'ayurveda blog, ayurveda tips, ayurveda kruiden, dosha, vata pitta kapha',
  canonical: 'https://www.ayurvedashop.nl/blog',
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'AyurvedaShop Blog',
    description: 'Blog over Ayurvedische levensstijl, kruiden en gezondheid',
    url: 'https://www.ayurvedashop.nl/blog',
    publisher: { '@type': 'Organization', name: 'AyurvedaShop.nl' },
  }
})

const selectedCat = ref('Alle')
const categories = ['Alle', 'Basis Ayurveda', 'Kruiden & Supplementen', 'Doshas', 'Zelfzorg & Rituelen', 'Recepten']

const posts = [
  { id: 1, slug: 'wat-is-ayurveda', title: 'Wat is Ayurveda? Een complete inleiding', excerpt: 'Ontdek de basisprincipes van Ayurveda: de drie doshas, vijf elementen en hoe u balans kunt vinden in uw dagelijks leven.', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80', category: 'Basis Ayurveda', date: '10 april 2026', dateIso: '2026-04-10', author: 'Dr. Priya Sharma', readTime: '8 min lezen' },
  { id: 2, slug: 'ashwagandha-voordelen', title: 'Ashwagandha: De adaptogene Stressverlichter', excerpt: 'Ontdek de wetenschappelijk onderbouwde voordelen van Ashwagandha voor stress, energie en het immuunsysteem.', image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80', category: 'Kruiden & Supplementen', date: '5 april 2026', dateIso: '2026-04-05', author: 'Team AyurvedaShop', readTime: '6 min lezen' },
  { id: 3, slug: 'abhyanga-zelfmassage', title: 'Abhyanga: De Heilzame Ayurvedische Zelfmassage', excerpt: 'Leer hoe u de traditionele oliemassage thuis kunt uitvoeren en welke oliën passen bij uw dosha.', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80', category: 'Zelfzorg & Rituelen', date: '1 april 2026', dateIso: '2026-04-01', author: 'Team AyurvedaShop', readTime: '5 min lezen' },
  { id: 4, slug: 'vata-dosha-balanceren', title: 'Vata in Balans: Tips voor een Droge en Rustige Geest', excerpt: 'Is uw Vata dosha uit balans? Ontdek welke voeding, kruiden en routines helpen om Vata te kalmeren.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80', category: 'Doshas', date: '28 maart 2026', dateIso: '2026-03-28', author: 'Dr. Priya Sharma', readTime: '7 min lezen' },
  { id: 5, slug: 'golden-milk-recept', title: 'Gouden Melk (Haldi Doodh): Authentiek Recept', excerpt: 'Maak de klassieke Ayurvedische gouden melk met kurkuma, peper, ghee en kruiden. Verwarmend en helend.', image: 'https://images.unsplash.com/photo-1514362153869-8e7a6cdc7da0?w=600&q=80', category: 'Recepten', date: '22 maart 2026', dateIso: '2026-03-22', author: 'Team AyurvedaShop', readTime: '4 min lezen' },
  { id: 6, slug: 'triphala-voordelen', title: 'Triphala: Het Drievoudige Wonder van Ayurveda', excerpt: 'Alles over Triphala — de klassieke Ayurvedische formule met Amalaki, Bibhitaki en Haritaki voor een gezonde spijsvertering.', image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&q=80', category: 'Kruiden & Supplementen', date: '15 maart 2026', dateIso: '2026-03-15', author: 'Dr. Priya Sharma', readTime: '6 min lezen' },
]

const filteredPosts = computed(() =>
  selectedCat.value === 'Alle' ? posts : posts.filter(p => p.category === selectedCat.value)
)
</script>

<style scoped>
.page-hero { background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark)); color: white; padding: 3rem 0; text-align: center; }
.page-hero h1 { color: white; font-size: 2.5rem; margin-bottom: 0.5rem; }
.page-hero p { color: rgba(255,255,255,0.85); font-size: 1.05rem; }

.blog-categories { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
.cat-btn { padding: 0.5rem 1.25rem; border-radius: var(--radius-full); border: 2px solid var(--color-border); background: white; cursor: pointer; font-size: 0.875rem; font-weight: 500; color: var(--color-gray); transition: var(--transition); }
.cat-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }
.cat-btn.active { background: var(--color-primary); color: white; border-color: var(--color-primary); }

/* Featured */
.featured-post {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--color-border);
  margin-bottom: 3rem;
  background: white;
}
.featured-img { display: block; position: relative; overflow: hidden; }
.featured-img img { width: 100%; height: 100%; object-fit: cover; min-height: 360px; transition: transform 0.5s ease; }
.featured-post:hover .featured-img img { transform: scale(1.04); }
.featured-label { position: absolute; top: 1rem; left: 1rem; background: var(--color-secondary); color: white; padding: 0.4rem 1rem; border-radius: var(--radius-full); font-size: 0.8rem; font-weight: 600; }
.featured-body { padding: 3rem; display: flex; flex-direction: column; justify-content: center; gap: 1rem; }
.featured-body h2 { font-size: 1.6rem; line-height: 1.35; }
.featured-body h2 a:hover { color: var(--color-primary); }
.featured-body time { font-size: 0.85rem; color: var(--color-gray); }
.featured-body p { color: var(--color-gray); line-height: 1.7; font-size: 0.95rem; }

.blog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}
.blog-card { background: white; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border); box-shadow: var(--shadow-sm); transition: var(--transition-slow); }
.blog-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); }
.blog-img-link { display: block; position: relative; overflow: hidden; aspect-ratio: 16/9; }
.blog-img-link img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s ease; }
.blog-card:hover .blog-img-link img { transform: scale(1.06); }
.blog-cat-label { position: absolute; top: 0.75rem; left: 0.75rem; background: var(--color-primary); color: white; padding: 0.25rem 0.75rem; border-radius: var(--radius-full); font-size: 0.72rem; font-weight: 600; }
.blog-body { padding: 1.25rem; }
.blog-date { font-size: 0.78rem; color: var(--color-gray); display: block; margin-bottom: 0.5rem; }
.blog-body h3 { font-size: 1rem; margin-bottom: 0.6rem; line-height: 1.45; }
.blog-body h3 a:hover { color: var(--color-primary); }
.blog-body p { font-size: 0.84rem; color: var(--color-gray); line-height: 1.6; margin-bottom: 0.75rem; }
.blog-meta { display: flex; gap: 1rem; font-size: 0.78rem; color: var(--color-gray); margin-bottom: 0.75rem; flex-wrap: wrap; }
.read-more { font-size: 0.85rem; color: var(--color-primary); font-weight: 600; }
.read-more:hover { color: var(--color-primary-dark); }

@media (max-width: 1024px) {
  .featured-post { grid-template-columns: 1fr; }
  .featured-img img { min-height: 240px; }
  .blog-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .blog-grid { grid-template-columns: 1fr; }
  .featured-body { padding: 1.5rem; }
}
</style>
