<template>
  <div v-if="product" class="product-page">
    <!-- Breadcrumb -->
    <div class="breadcrumb-bar">
      <div class="container">
        <nav aria-label="Breadcrumb" class="breadcrumb" itemscope itemtype="https://schema.org/BreadcrumbList">
          <span itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <RouterLink to="/" itemprop="item"><span itemprop="name">Home</span></RouterLink>
            <meta itemprop="position" content="1" />
          </span>
          <span>›</span>
          <span itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <RouterLink to="/shop" itemprop="item"><span itemprop="name">Webshop</span></RouterLink>
            <meta itemprop="position" content="2" />
          </span>
          <span>›</span>
          <span itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
            <RouterLink :to="`/categorie/${product.category}`" itemprop="item"><span itemprop="name">{{ categoryLabel }}</span></RouterLink>
            <meta itemprop="position" content="3" />
          </span>
          <span>›</span>
          <span>{{ product.name }}</span>
        </nav>
      </div>
    </div>

    <!-- Product Detail -->
    <section class="product-detail section-sm">
      <div class="container">
        <div class="product-layout" itemscope itemtype="https://schema.org/Product">
          <!-- Images -->
          <div class="product-gallery">
            <div class="main-image">
              <img :src="selectedImage" :alt="product.name" itemprop="image" />
              <div class="image-badges">
                <span v-if="product.badge" :class="`badge badge-${product.badgeType}`">{{ product.badge }}</span>
              </div>
            </div>
            <div class="thumbnail-list" v-if="product.images && product.images.length > 1">
              <button
                v-for="(img, i) in product.images"
                :key="i"
                @click="selectedImage = img"
                :class="['thumbnail', { active: selectedImage === img }]"
                :aria-label="`Afbeelding ${i + 1}`"
              >
                <img :src="img" :alt="`${product.name} afbeelding ${i + 1}`" />
              </button>
            </div>
          </div>

          <!-- Info -->
          <div class="product-info">
            <span class="product-category">{{ categoryLabel }}</span>
            <h1 itemprop="name">{{ product.name }}</h1>

            <!-- Rating -->
            <div class="product-rating" itemprop="aggregateRating" itemscope itemtype="https://schema.org/AggregateRating">
              <span class="stars">{{ starDisplay }}</span>
              <span class="rating-num" itemprop="ratingValue">{{ product.rating }}</span>
              <span class="review-link">(<span itemprop="reviewCount">{{ product.reviewCount }}</span> beoordelingen)</span>
              <span class="in-stock-badge" v-if="product.inStock">✓ Op voorraad</span>
            </div>

            <!-- Price -->
            <div class="product-price" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
              <meta itemprop="priceCurrency" content="EUR" />
              <meta itemprop="availability" :content="product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock'" />
              <span v-if="product.originalPrice" class="price-was">€{{ product.originalPrice.toFixed(2).replace('.', ',') }}</span>
              <span class="price-now" itemprop="price" :content="product.price">€{{ product.price.toFixed(2).replace('.', ',') }}</span>
              <span v-if="product.originalPrice" class="price-save badge badge-sale">
                Bespaar {{ discountPercent }}%
              </span>
            </div>

            <!-- Short Description -->
            <p class="product-short-desc">{{ product.shortDescription }}</p>

            <!-- Benefits -->
            <div class="product-benefits">
              <h3>Voordelen</h3>
              <ul>
                <li v-for="benefit in product.benefits" :key="benefit">
                  <span class="benefit-check">✓</span> {{ benefit }}
                </li>
              </ul>
            </div>

            <!-- Qty + Add to Cart -->
            <div class="product-actions">
              <div class="qty-selector">
                <button @click="qty > 1 && qty--" class="qty-btn" aria-label="Aantal verminderen">−</button>
                <span class="qty-value" aria-live="polite">{{ qty }}</span>
                <button @click="qty++" class="qty-btn" aria-label="Aantal verhogen">+</button>
              </div>
              <button @click="addToCart" class="btn btn-primary add-to-cart-btn" :class="{ added: justAdded }" :disabled="!product.inStock">
                <span v-if="justAdded">✓ Toegevoegd aan winkelwagen!</span>
                <span v-else-if="!product.inStock">Uitverkocht</span>
                <span v-else>🛒 Toevoegen aan Winkelwagen</span>
              </button>
            </div>

            <!-- Shipping Info -->
            <div class="shipping-info">
              <p>🚚 <strong>Gratis verzending</strong> boven €40 | Levering in 1-3 werkdagen</p>
              <p>↩️ <strong>30 dagen retourrecht</strong> — geen vragen gesteld</p>
              <p>🔒 <strong>Veilig betalen</strong> met iDEAL, Visa, PayPal</p>
            </div>

            <!-- Tags -->
            <div class="product-tags">
              <RouterLink
                v-for="tag in product.tags"
                :key="tag"
                :to="`/shop?search=${tag}`"
                class="tag"
              >{{ tag }}</RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Tabs -->
    <section class="product-tabs-section">
      <div class="container">
        <div class="tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="['tab-btn', { active: activeTab === tab.id }]"
            :aria-selected="activeTab === tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
        <div class="tab-content">
          <div v-if="activeTab === 'description'" class="tab-pane">
            <h2>Over dit product</h2>
            <p>{{ product.description }}</p>
          </div>
          <div v-if="activeTab === 'dosage'" class="tab-pane">
            <h2>Dosering & Gebruik</h2>
            <p>{{ product.dosage }}</p>
          </div>
          <div v-if="activeTab === 'ingredients'" class="tab-pane">
            <h2>Ingrediënten</h2>
            <p>{{ product.ingredients }}</p>
          </div>
          <div v-if="activeTab === 'reviews'" class="tab-pane">
            <h2>Klantbeoordelingen</h2>
            <div class="reviews-summary">
              <div class="rating-big">
                <span class="big-score">{{ product.rating }}</span>
                <div>
                  <div class="stars">{{ starDisplay }}</div>
                  <p>Op basis van {{ product.reviewCount }} beoordelingen</p>
                </div>
              </div>
            </div>
            <p class="review-cta">Log in om een beoordeling te schrijven.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Products -->
    <section class="section related-section">
      <div class="container">
        <h2 class="section-title">Gerelateerde Producten</h2>
        <div class="grid-4">
          <ProductCard v-for="p in relatedProducts" :key="p.id" :product="p" />
        </div>
      </div>
    </section>
  </div>

  <!-- Not Found -->
  <div v-else class="not-found">
    <div class="container">
      <h1>Product niet gevonden</h1>
      <RouterLink to="/shop" class="btn btn-primary">Terug naar webshop</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductSEO } from '../composables/useSEO.js'
import { useProductsStore } from '../stores/products.js'
import { useCartStore } from '../stores/cart.js'
import ProductCard from '../components/ui/ProductCard.vue'

const route = useRoute()
const productsStore = useProductsStore()
const cartStore = useCartStore()

const product = computed(() => productsStore.getProductBySlug(route.params.slug))
const selectedImage = ref('')
const qty = ref(1)
const justAdded = ref(false)
const activeTab = ref('description')

const tabs = [
  { id: 'description', label: 'Beschrijving' },
  { id: 'dosage', label: 'Dosering' },
  { id: 'ingredients', label: 'Ingrediënten' },
  { id: 'reviews', label: `Beoordelingen` },
]

const categoryLabels = {
  supplementen: 'Supplementen',
  kruiden: 'Kruiden & Poeders',
  olien: 'Oliën',
  huidverzorging: 'Huidverzorging',
}
const categoryLabel = computed(() => product.value ? categoryLabels[product.value.category] : '')

const discountPercent = computed(() => {
  if (!product.value?.originalPrice) return 0
  return Math.round((1 - product.value.price / product.value.originalPrice) * 100)
})

const starDisplay = computed(() => {
  if (!product.value) return ''
  const r = Math.round(product.value.rating)
  return '★'.repeat(r) + '☆'.repeat(5 - r)
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return productsStore.products
    .filter(p => p.category === product.value.category && p.id !== product.value.id)
    .slice(0, 4)
})

watch(product, (p) => {
  if (p) {
    selectedImage.value = p.image
    useProductSEO(p)
  }
}, { immediate: true })

function addToCart() {
  if (!product.value?.inStock) return
  cartStore.addItem(product.value, qty.value)
  justAdded.value = true
  setTimeout(() => justAdded.value = false, 3000)
}
</script>

<style scoped>
.breadcrumb-bar { background: var(--color-light-gray); padding: 0.875rem 0; border-bottom: 1px solid var(--color-border); }
.breadcrumb { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: var(--color-gray); flex-wrap: wrap; }
.breadcrumb a { color: var(--color-gray); }
.breadcrumb a:hover { color: var(--color-primary); }

.product-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

/* Gallery */
.product-gallery { position: sticky; top: calc(var(--header-height) + 1rem); }
.main-image {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  aspect-ratio: 1;
  background: var(--color-light-gray);
  margin-bottom: 1rem;
}
.main-image img { width: 100%; height: 100%; object-fit: cover; }
.image-badges { position: absolute; top: 1rem; left: 1rem; }
.thumbnail-list { display: flex; gap: 0.75rem; flex-wrap: wrap; }
.thumbnail {
  width: 72px; height: 72px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  cursor: pointer;
  border: 2px solid var(--color-border);
  transition: var(--transition);
  padding: 0;
  background: none;
}
.thumbnail:hover, .thumbnail.active { border-color: var(--color-primary); }
.thumbnail img { width: 100%; height: 100%; object-fit: cover; }

/* Info */
.product-category { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-secondary); font-weight: 600; }
.product-info h1 { font-size: clamp(1.5rem, 2.5vw, 2.25rem); margin: 0.5rem 0 1rem; }

.product-rating { display: flex; align-items: center; gap: 0.6rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
.stars { color: #f59e0b; font-size: 1rem; letter-spacing: 2px; }
.rating-num { font-weight: 700; font-size: 0.95rem; }
.review-link { font-size: 0.85rem; color: var(--color-gray); }
.in-stock-badge { background: var(--color-primary-light); color: var(--color-primary); padding: 0.25rem 0.75rem; border-radius: var(--radius-full); font-size: 0.8rem; font-weight: 600; }

.product-price { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
.price-was { font-size: 1.1rem; text-decoration: line-through; color: var(--color-gray); }
.price-now { font-size: 2rem; font-weight: 700; color: var(--color-primary); }
.price-save { padding: 0.3rem 0.75rem; }

.product-short-desc { font-size: 1rem; color: var(--color-gray); line-height: 1.7; margin-bottom: 1.5rem; }

.product-benefits { margin-bottom: 1.75rem; }
.product-benefits h3 { font-size: 0.95rem; font-family: var(--font-body); font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-gray); margin-bottom: 0.75rem; }
.product-benefits ul { display: flex; flex-direction: column; gap: 0.5rem; }
.product-benefits li { display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.9rem; }
.benefit-check { color: var(--color-primary); font-weight: 700; flex-shrink: 0; }

.product-actions { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
.qty-selector { display: flex; align-items: center; gap: 0.5rem; border: 1.5px solid var(--color-border); border-radius: var(--radius-sm); padding: 0.25rem; }
.qty-btn { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; background: none; border: none; cursor: pointer; font-size: 1.25rem; font-weight: 600; color: var(--color-dark); border-radius: 4px; transition: var(--transition); }
.qty-btn:hover { background: var(--color-primary-light); color: var(--color-primary); }
.qty-value { min-width: 30px; text-align: center; font-size: 1rem; font-weight: 600; }
.add-to-cart-btn { flex: 1; max-width: 320px; justify-content: center; font-size: 1rem; padding: 1rem 1.5rem; }
.add-to-cart-btn.added { background: var(--color-primary-dark); }
.add-to-cart-btn:disabled { background: var(--color-gray); cursor: not-allowed; transform: none; }

.shipping-info { background: var(--color-light-gray); border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1.25rem; }
.shipping-info p { font-size: 0.875rem; color: var(--color-dark); margin-bottom: 0.4rem; }
.shipping-info p:last-child { margin-bottom: 0; }

.product-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.tag { padding: 0.3rem 0.875rem; background: var(--color-light-gray); border-radius: var(--radius-full); font-size: 0.78rem; color: var(--color-gray); border: 1px solid var(--color-border); transition: var(--transition); }
.tag:hover { background: var(--color-primary-light); color: var(--color-primary); border-color: var(--color-primary); }

/* Tabs */
.product-tabs-section { background: var(--color-light-gray); padding: 3rem 0; }
.tabs { display: flex; gap: 0.5rem; margin-bottom: 2rem; flex-wrap: wrap; }
.tab-btn {
  padding: 0.75rem 1.5rem;
  border: 2px solid transparent;
  border-radius: var(--radius-full);
  background: white;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-gray);
  transition: var(--transition);
  border-color: var(--color-border);
}
.tab-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }
.tab-btn.active { background: var(--color-primary); color: white; border-color: var(--color-primary); }
.tab-content { background: white; border-radius: var(--radius-md); padding: 2rem; }
.tab-pane h2 { font-size: 1.35rem; margin-bottom: 1rem; }
.tab-pane p { color: var(--color-gray); line-height: 1.8; font-size: 0.95rem; }

/* Reviews */
.reviews-summary { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 1.5rem; }
.rating-big { display: flex; align-items: center; gap: 1rem; }
.big-score { font-size: 3rem; font-weight: 700; color: var(--color-primary); }
.review-cta { color: var(--color-gray); font-size: 0.9rem; }

/* Related */
.related-section { padding-top: 3rem; }

/* Not found */
.not-found { padding: 4rem 0; text-align: center; }
.not-found h1 { margin-bottom: 1.5rem; }

@media (max-width: 900px) {
  .product-layout { grid-template-columns: 1fr; gap: 2rem; }
  .product-gallery { position: static; }
}
</style>
