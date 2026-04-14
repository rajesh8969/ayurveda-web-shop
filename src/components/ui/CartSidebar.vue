<template>
  <!-- Backdrop -->
  <Teleport to="body">
    <Transition name="backdrop">
      <div v-if="cartStore.isOpen" class="cart-backdrop" @click="cartStore.closeCart()"></div>
    </Transition>

    <!-- Sidebar -->
    <Transition name="slide">
      <aside v-if="cartStore.isOpen" class="cart-sidebar" aria-label="Winkelwagen">
        <!-- Header -->
        <div class="cart-header">
          <h2>🛒 Winkelwagen <span class="cart-count">({{ cartStore.totalItems }})</span></h2>
          <button @click="cartStore.closeCart()" class="close-btn" aria-label="Winkelwagen sluiten">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <!-- Free Shipping Progress -->
        <div class="shipping-progress" v-if="cartStore.freeShippingRemaining > 0">
          <p>Nog <strong>€{{ cartStore.freeShippingRemaining.toFixed(2).replace('.', ',') }}</strong> voor gratis verzending!</p>
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: shippingProgressPercent + '%' }"></div>
          </div>
        </div>
        <div class="shipping-progress achieved" v-else>
          <p>🚚 <strong>Gratis verzending</strong> van toepassing!</p>
        </div>

        <!-- Items -->
        <div class="cart-items" v-if="!cartStore.isEmpty">
          <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
            <img :src="item.image" :alt="item.name" />
            <div class="item-details">
              <RouterLink :to="`/product/${item.slug}`" @click="cartStore.closeCart()" class="item-name">
                {{ item.name }}
              </RouterLink>
              <p class="item-price">€{{ item.price.toFixed(2).replace('.', ',') }}</p>
              <div class="item-qty">
                <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)" class="qty-btn" aria-label="Verminderen">−</button>
                <span class="qty-value">{{ item.quantity }}</span>
                <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)" class="qty-btn" aria-label="Verhogen">+</button>
              </div>
            </div>
            <div class="item-right">
              <p class="item-subtotal">€{{ (item.price * item.quantity).toFixed(2).replace('.', ',') }}</p>
              <button @click="cartStore.removeItem(item.id)" class="remove-btn" aria-label="Verwijderen">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div class="cart-empty" v-else>
          <div class="empty-icon">🛒</div>
          <h3>Uw winkelwagen is leeg</h3>
          <p>Voeg Ayurvedische producten toe aan uw winkelwagen</p>
          <RouterLink to="/shop" @click="cartStore.closeCart()" class="btn btn-primary">
            Bekijk Webshop
          </RouterLink>
        </div>

        <!-- Footer -->
        <div class="cart-footer" v-if="!cartStore.isEmpty">
          <div class="cart-total">
            <span>Subtotaal</span>
            <span class="total-amount">{{ cartStore.formattedTotal }}</span>
          </div>
          <p class="vat-note">Inclusief BTW, excl. verzendkosten</p>
          <RouterLink to="/winkelwagen" @click="cartStore.closeCart()" class="btn btn-primary checkout-btn">
            Naar Winkelwagen
          </RouterLink>
          <button @click="cartStore.closeCart()" class="continue-btn">← Verder winkelen</button>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '../../stores/cart.js'

const cartStore = useCartStore()

const shippingProgressPercent = computed(() => {
  const total = cartStore.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  return Math.min(100, (total / 40) * 100)
})
</script>

<style scoped>
.cart-backdrop {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.45);
  z-index: 1100;
}
.cart-sidebar {
  position: fixed;
  right: 0; top: 0;
  width: 420px; max-width: 100vw;
  height: 100vh;
  background: white;
  z-index: 1101;
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 32px rgba(0,0,0,0.15);
}

/* Transitions */
.backdrop-enter-active, .backdrop-leave-active { transition: opacity 0.3s ease; }
.backdrop-enter-from, .backdrop-leave-to { opacity: 0; }
.slide-enter-active, .slide-leave-active { transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1); }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }

/* Header */
.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
}
.cart-header h2 {
  font-size: 1.15rem;
  font-family: var(--font-heading);
}
.cart-count { color: var(--color-primary); }
.close-btn {
  background: var(--color-light-gray);
  border: none;
  width: 36px; height: 36px;
  border-radius: var(--radius-full);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  color: var(--color-gray);
  transition: var(--transition);
}
.close-btn:hover { background: var(--color-primary); color: white; }

/* Shipping Progress */
.shipping-progress {
  padding: 0.875rem 1.5rem;
  background: var(--color-secondary-light);
  border-bottom: 1px solid #f5c497;
}
.shipping-progress.achieved {
  background: var(--color-primary-light);
  border-color: #b3dfc9;
}
.shipping-progress p { font-size: 0.85rem; color: var(--color-dark); margin-bottom: 0.5rem; }
.shipping-progress.achieved p { color: var(--color-primary); margin-bottom: 0; }
.progress-bar {
  height: 6px;
  background: rgba(238,114,3,0.2);
  border-radius: 3px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: var(--color-secondary);
  border-radius: 3px;
  transition: width 0.4s ease;
}

/* Items */
.cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.cart-item {
  display: flex;
  gap: 0.875rem;
  align-items: flex-start;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
}
.cart-item:last-child { border-bottom: none; }
.cart-item img {
  width: 72px; height: 72px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.item-details { flex: 1; }
.item-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-dark);
  display: block;
  margin-bottom: 0.3rem;
  line-height: 1.35;
}
.item-name:hover { color: var(--color-primary); }
.item-price { font-size: 0.8rem; color: var(--color-gray); margin-bottom: 0.5rem; }
.item-qty {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.qty-btn {
  width: 26px; height: 26px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: white;
  font-size: 1rem;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  font-weight: 600;
  color: var(--color-dark);
  transition: var(--transition);
}
.qty-btn:hover { border-color: var(--color-primary); color: var(--color-primary); }
.qty-value { font-size: 0.9rem; font-weight: 600; min-width: 20px; text-align: center; }
.item-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
  flex-shrink: 0;
}
.item-subtotal { font-size: 0.9rem; font-weight: 700; color: var(--color-primary); }
.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-gray);
  padding: 4px;
  border-radius: 4px;
  display: flex; align-items: center; justify-content: center;
  transition: var(--transition);
}
.remove-btn:hover { color: #ef4444; background: #fef2f2; }

/* Empty */
.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  gap: 0.75rem;
}
.empty-icon { font-size: 3.5rem; }
.cart-empty h3 { font-size: 1.15rem; }
.cart-empty p { color: var(--color-gray); font-size: 0.875rem; }

/* Footer */
.cart-footer {
  padding: 1.25rem 1.5rem;
  border-top: 2px solid var(--color-border);
  background: var(--color-light-gray);
}
.cart-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  font-size: 1.05rem;
  margin-bottom: 0.3rem;
}
.total-amount { color: var(--color-primary); font-size: 1.25rem; }
.vat-note { font-size: 0.75rem; color: var(--color-gray); margin-bottom: 1rem; }
.checkout-btn { width: 100%; justify-content: center; margin-bottom: 0.75rem; }
.continue-btn {
  width: 100%;
  background: none;
  border: none;
  color: var(--color-gray);
  font-size: 0.875rem;
  cursor: pointer;
  text-align: center;
  transition: var(--transition);
}
.continue-btn:hover { color: var(--color-primary); }
</style>
