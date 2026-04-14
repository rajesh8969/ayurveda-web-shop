<template>
  <article class="product-card" :itemscope="true" itemtype="https://schema.org/Product">
    <RouterLink :to="`/product/${product.slug}`" class="card-image-link">
      <div class="card-image">
        <img
          :src="product.image"
          :alt="product.name"
          loading="lazy"
          itemprop="image"
        />
        <!-- Badges -->
        <div class="card-badges">
          <span v-if="product.badge" :class="`badge badge-${product.badgeType}`">
            {{ product.badge }}
          </span>
          <span v-if="product.originalPrice" class="badge badge-sale">
            -{{ discountPercent }}%
          </span>
        </div>
        <!-- Quick Add overlay -->
        <div class="card-overlay">
          <button @click.prevent="addToCart" class="quick-add-btn" aria-label="Snel toevoegen aan winkelwagen">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            Snel toevoegen
          </button>
        </div>
      </div>
    </RouterLink>

    <div class="card-body">
      <!-- Category -->
      <span class="card-category">{{ categoryLabel }}</span>

      <!-- Product Name -->
      <h3 class="card-title" itemprop="name">
        <RouterLink :to="`/product/${product.slug}`">{{ product.name }}</RouterLink>
      </h3>

      <!-- Short Description -->
      <p class="card-description" itemprop="description">{{ product.shortDescription }}</p>

      <!-- Rating -->
      <div class="card-rating" itemprop="aggregateRating" itemscope itemtype="https://schema.org/AggregateRating">
        <span class="stars">{{ starDisplay }}</span>
        <span class="rating-value" itemprop="ratingValue">{{ product.rating }}</span>
        <span class="review-count">(<span itemprop="reviewCount">{{ product.reviewCount }}</span>)</span>
      </div>

      <!-- Price & CTA -->
      <div class="card-footer">
        <div class="card-price" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
          <meta itemprop="priceCurrency" content="EUR" />
          <span v-if="product.originalPrice" class="price-original">€{{ product.originalPrice.toFixed(2).replace('.', ',') }}</span>
          <span class="price-current" itemprop="price" :content="product.price">€{{ product.price.toFixed(2).replace('.', ',') }}</span>
        </div>
        <button
          @click="addToCart"
          class="btn btn-primary add-btn"
          :class="{ 'added': justAdded }"
          :disabled="!product.inStock"
          :aria-label="`${product.name} toevoegen aan winkelwagen`"
        >
          <span v-if="justAdded">✓ Toegevoegd</span>
          <span v-else-if="!product.inStock">Uitverkocht</span>
          <span v-else>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Bestellen
          </span>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCartStore } from '../../stores/cart.js'

const props = defineProps({
  product: { type: Object, required: true }
})

const cartStore = useCartStore()
const justAdded = ref(false)

const categoryLabels = {
  supplementen: 'Supplementen',
  kruiden: 'Kruiden & Poeders',
  olien: 'Oliën',
  huidverzorging: 'Huidverzorging',
}
const categoryLabel = computed(() => categoryLabels[props.product.category] || props.product.category)

const discountPercent = computed(() => {
  if (!props.product.originalPrice) return 0
  return Math.round((1 - props.product.price / props.product.originalPrice) * 100)
})

const starDisplay = computed(() => {
  const r = Math.round(props.product.rating)
  return '★'.repeat(r) + '☆'.repeat(5 - r)
})

function addToCart() {
  if (!props.product.inStock) return
  cartStore.addItem(props.product)
  justAdded.value = true
  setTimeout(() => justAdded.value = false, 2000)
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: var(--transition-slow);
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
}
.product-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary);
}

.card-image-link { display: block; }
.card-image {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4/3;
  background: var(--color-light-gray);
}
.card-image img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.product-card:hover .card-image img { transform: scale(1.07); }

.card-badges {
  position: absolute;
  top: 0.75rem; left: 0.75rem;
  display: flex; flex-direction: column; gap: 0.35rem;
  z-index: 2;
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.35);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 1rem;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.product-card:hover .card-overlay { opacity: 1; }
.quick-add-btn {
  display: flex; align-items: center; gap: 0.5rem;
  background: white;
  color: var(--color-primary);
  border: none;
  padding: 0.6rem 1.25rem;
  border-radius: var(--radius-full);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transform: translateY(10px);
  transition: transform 0.3s ease;
}
.product-card:hover .quick-add-btn { transform: translateY(0); }
.quick-add-btn:hover { background: var(--color-primary); color: white; }

.card-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.card-category {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-secondary);
  font-weight: 600;
  margin-bottom: 0.4rem;
}

.card-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
  line-height: 1.35;
}
.card-title a { color: var(--color-dark); }
.card-title a:hover { color: var(--color-primary); }

.card-description {
  font-size: 0.82rem;
  color: var(--color-gray);
  line-height: 1.5;
  margin-bottom: 0.75rem;
  flex: 1;
}

.card-rating {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 1rem;
  font-size: 0.82rem;
}
.stars { color: #f59e0b; font-size: 0.85rem; letter-spacing: 1px; }
.rating-value { font-weight: 600; color: var(--color-dark); }
.review-count { color: var(--color-gray); }

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: auto;
}

.card-price { display: flex; flex-direction: column; }
.price-original {
  font-size: 0.8rem;
  text-decoration: line-through;
  color: var(--color-gray);
}
.price-current {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-primary);
}

.add-btn {
  padding: 0.6rem 1rem;
  font-size: 0.82rem;
  display: flex; align-items: center; gap: 0.3rem;
  white-space: nowrap;
}
.add-btn.added {
  background: var(--color-primary-dark);
}
.add-btn:disabled {
  background: var(--color-gray);
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}
</style>
