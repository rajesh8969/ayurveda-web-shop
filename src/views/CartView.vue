<template>
  <div class="cart-page">
    <div class="page-hero">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <RouterLink to="/">Home</RouterLink> <span>›</span> <span>Winkelwagen</span>
        </nav>
        <h1>Winkelwagen</h1>
      </div>
    </div>

    <div class="container cart-layout section-sm">
      <div v-if="!cartStore.isEmpty" class="cart-content">
        <!-- Items Table -->
        <div class="cart-table">
          <div class="cart-table-header">
            <span>Product</span>
            <span>Prijs</span>
            <span>Aantal</span>
            <span>Subtotaal</span>
            <span></span>
          </div>

          <div v-for="item in cartStore.items" :key="item.id" class="cart-row">
            <div class="cart-row-product">
              <img :src="item.image" :alt="item.name" />
              <div>
                <RouterLink :to="`/product/${item.slug}`" class="cart-product-name">{{ item.name }}</RouterLink>
                <p class="cart-product-meta">Biologisch gecertificeerd</p>
              </div>
            </div>
            <div class="cart-cell">€{{ item.price.toFixed(2).replace('.', ',') }}</div>
            <div class="cart-cell">
              <div class="qty-control">
                <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)" class="qty-btn">−</button>
                <span>{{ item.quantity }}</span>
                <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)" class="qty-btn">+</button>
              </div>
            </div>
            <div class="cart-cell cart-subtotal">€{{ (item.price * item.quantity).toFixed(2).replace('.', ',') }}</div>
            <div class="cart-cell">
              <button @click="cartStore.removeItem(item.id)" class="remove-item-btn" :aria-label="`${item.name} verwijderen`">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M9 6V4h6v2"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Coupon -->
        <div class="coupon-row">
          <div class="coupon-form">
            <input v-model="coupon" type="text" placeholder="Kortingscode invoeren" class="form-input" style="max-width:240px;" />
            <button @click="applyCoupon" class="btn btn-outline">Toepassen</button>
          </div>
          <RouterLink to="/shop" class="btn btn-outline">← Verder winkelen</RouterLink>
        </div>
      </div>

      <!-- Empty Cart -->
      <div v-else class="empty-cart">
        <div class="empty-icon">🛒</div>
        <h2>Uw winkelwagen is leeg</h2>
        <p>Voeg producten toe aan uw winkelwagen om verder te gaan.</p>
        <RouterLink to="/shop" class="btn btn-primary">Bekijk onze Webshop</RouterLink>
      </div>

      <!-- Order Summary (shown when cart has items) -->
      <aside v-if="!cartStore.isEmpty" class="order-summary">
        <h2>Besteloverzicht</h2>

        <!-- Shipping Progress -->
        <div v-if="cartStore.freeShippingRemaining > 0" class="free-shipping-notice">
          <p>Voeg nog <strong>€{{ cartStore.freeShippingRemaining.toFixed(2).replace('.', ',') }}</strong> toe voor gratis verzending!</p>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: shippingPercent + '%' }"></div>
          </div>
        </div>
        <div v-else class="free-shipping-achieved">
          ✅ <strong>Gratis verzending</strong> van toepassing!
        </div>

        <div class="summary-rows">
          <div class="summary-row">
            <span>Subtotaal</span>
            <span>{{ cartStore.formattedTotal }}</span>
          </div>
          <div class="summary-row">
            <span>Verzendkosten</span>
            <span :class="{ free: cartStore.freeShippingRemaining === 0 }">
              {{ cartStore.freeShippingRemaining === 0 ? 'Gratis' : '€4,95' }}
            </span>
          </div>
          <div v-if="couponApplied" class="summary-row discount">
            <span>Korting (10%)</span>
            <span>-€{{ (cartStore.items.reduce((s,i) => s + i.price * i.quantity, 0) * 0.1).toFixed(2).replace('.', ',') }}</span>
          </div>
          <div class="divider"></div>
          <div class="summary-row total-row">
            <strong>Totaal (incl. BTW)</strong>
            <strong class="total-price">{{ orderTotal }}</strong>
          </div>
        </div>

        <button class="btn btn-primary checkout-btn">
          🔒 Veilig Afrekenen
        </button>

        <div class="payment-methods">
          <p>Geaccepteerde betaalmethoden:</p>
          <div class="payment-icons">
            <span>iDEAL</span>
            <span>Visa</span>
            <span>MC</span>
            <span>PayPal</span>
          </div>
        </div>

        <div class="summary-guarantees">
          <p>✓ SSL beveiligd</p>
          <p>✓ 30 dagen retourrecht</p>
          <p>✓ Levering in 1-3 werkdagen</p>
        </div>
      </aside>
    </div>

    <!-- Upsell Products -->
    <section class="section upsell-section" v-if="!cartStore.isEmpty">
      <div class="container">
        <h2 class="section-title">Klanten kochten ook</h2>
        <div class="grid-4">
          <ProductCard v-for="p in upsellProducts" :key="p.id" :product="p" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useSEO } from '../composables/useSEO.js'
import { useCartStore } from '../stores/cart.js'
import { useProductsStore } from '../stores/products.js'
import ProductCard from '../components/ui/ProductCard.vue'

useSEO({
  title: 'Winkelwagen – AyurvedaShop.nl',
  description: 'Bekijk uw winkelwagen en ga verder naar de kassa.',
})

const cartStore = useCartStore()
const productsStore = useProductsStore()

const coupon = ref('')
const couponApplied = ref(false)

const shippingPercent = computed(() => {
  const total = cartStore.items.reduce((s, i) => s + i.price * i.quantity, 0)
  return Math.min(100, (total / 40) * 100)
})

const orderTotal = computed(() => {
  let total = cartStore.items.reduce((s, i) => s + i.price * i.quantity, 0)
  if (couponApplied.value) total *= 0.9
  if (cartStore.freeShippingRemaining > 0) total += 4.95
  return `€${total.toFixed(2).replace('.', ',')}`
})

const upsellProducts = computed(() => productsStore.products.slice(0, 4))

function applyCoupon() {
  if (coupon.value.toLowerCase() === 'ayurveda10') {
    couponApplied.value = true
    alert('Kortingscode toegepast! 10% korting.')
  } else {
    alert('Ongeldige kortingscode.')
  }
}
</script>

<style scoped>
.page-hero { background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark)); color: white; padding: 2.5rem 0; margin-bottom: 0; }
.breadcrumb { display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; margin-bottom: 0.75rem; color: rgba(255,255,255,0.8); }
.breadcrumb a { color: rgba(255,255,255,0.8); }
.page-hero h1 { color: white; font-size: 2rem; }

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 2.5rem;
  align-items: start;
}

.cart-content { }

.cart-table {
  background: white;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  overflow: hidden;
  margin-bottom: 1.25rem;
}
.cart-table-header {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 40px;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: var(--color-light-gray);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-gray);
  font-weight: 700;
  border-bottom: 1px solid var(--color-border);
}
.cart-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 40px;
  gap: 1rem;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
  align-items: center;
}
.cart-row:last-child { border-bottom: none; }
.cart-row-product { display: flex; align-items: center; gap: 1rem; }
.cart-row-product img { width: 72px; height: 72px; object-fit: cover; border-radius: var(--radius-sm); flex-shrink: 0; }
.cart-product-name { font-size: 0.9rem; font-weight: 600; color: var(--color-dark); display: block; margin-bottom: 0.25rem; }
.cart-product-name:hover { color: var(--color-primary); }
.cart-product-meta { font-size: 0.78rem; color: var(--color-gray); }
.cart-cell { font-size: 0.9rem; color: var(--color-dark); }
.cart-subtotal { font-weight: 700; color: var(--color-primary); }

.qty-control { display: flex; align-items: center; gap: 0.5rem; }
.qty-btn { width: 28px; height: 28px; border: 1.5px solid var(--color-border); border-radius: var(--radius-sm); background: white; cursor: pointer; font-size: 1rem; font-weight: 600; display: flex; align-items: center; justify-content: center; transition: var(--transition); }
.qty-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }
.qty-control span { min-width: 24px; text-align: center; font-weight: 600; font-size: 0.9rem; }

.remove-item-btn { background: none; border: none; cursor: pointer; color: var(--color-gray); padding: 6px; border-radius: 4px; display: flex; transition: var(--transition); }
.remove-item-btn:hover { color: #ef4444; background: #fef2f2; }

.coupon-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.coupon-form { display: flex; gap: 0.75rem; align-items: center; }

/* Summary */
.order-summary {
  background: white;
  border-radius: var(--radius-md);
  padding: 1.75rem;
  border: 1px solid var(--color-border);
  position: sticky;
  top: calc(var(--header-height) + 1rem);
}
.order-summary h2 { font-size: 1.25rem; margin-bottom: 1.25rem; padding-bottom: 0.875rem; border-bottom: 2px solid var(--color-border); }

.free-shipping-notice { background: var(--color-secondary-light); padding: 0.875rem; border-radius: var(--radius-sm); margin-bottom: 1.25rem; }
.free-shipping-notice p { font-size: 0.85rem; margin-bottom: 0.5rem; }
.progress-bar { height: 6px; background: rgba(238,114,3,0.2); border-radius: 3px; overflow: hidden; }
.progress-fill { height: 100%; background: var(--color-secondary); border-radius: 3px; transition: width 0.4s ease; }
.free-shipping-achieved { background: var(--color-primary-light); color: var(--color-primary); padding: 0.875rem; border-radius: var(--radius-sm); margin-bottom: 1.25rem; font-size: 0.875rem; font-weight: 500; }

.summary-rows { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem; }
.summary-row { display: flex; justify-content: space-between; font-size: 0.9rem; }
.summary-row.discount { color: var(--color-primary); }
.free { color: var(--color-primary); font-weight: 600; }
.total-row { font-size: 1rem; }
.total-price { font-size: 1.4rem; color: var(--color-primary); }
.divider { height: 1px; background: var(--color-border); }

.checkout-btn { width: 100%; justify-content: center; font-size: 1.05rem; padding: 1rem; margin-bottom: 1.25rem; }

.payment-methods { text-align: center; margin-bottom: 1.25rem; }
.payment-methods p { font-size: 0.78rem; color: var(--color-gray); margin-bottom: 0.5rem; }
.payment-icons { display: flex; gap: 0.4rem; justify-content: center; }
.payment-icons span { background: var(--color-light-gray); padding: 0.3rem 0.6rem; border-radius: 4px; font-size: 0.72rem; font-weight: 600; color: var(--color-gray); border: 1px solid var(--color-border); }

.summary-guarantees { border-top: 1px solid var(--color-border); padding-top: 1rem; }
.summary-guarantees p { font-size: 0.8rem; color: var(--color-gray); margin-bottom: 0.3rem; }

/* Empty */
.empty-cart { grid-column: 1/-1; text-align: center; padding: 4rem 2rem; background: white; border-radius: var(--radius-lg); border: 1px solid var(--color-border); }
.empty-icon { font-size: 4rem; margin-bottom: 1.25rem; }
.empty-cart h2 { margin-bottom: 0.75rem; }
.empty-cart p { color: var(--color-gray); margin-bottom: 2rem; }

/* Upsell */
.upsell-section { background: var(--color-light-gray); }

@media (max-width: 900px) {
  .cart-layout { grid-template-columns: 1fr; }
  .order-summary { position: static; }
  .cart-table-header { display: none; }
  .cart-row { grid-template-columns: 1fr auto; grid-template-rows: auto auto; gap: 0.75rem; }
  .cart-row-product { grid-column: 1/-1; }
}
</style>
