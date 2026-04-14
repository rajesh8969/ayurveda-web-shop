<template>
  <Teleport to="body">
    <Transition name="notif">
      <div v-if="cartStore.notification" class="cart-notification" role="alert" aria-live="polite">
        <span class="notif-icon">✅</span>
        <span>{{ cartStore.notification }}</span>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useCartStore } from '../../stores/cart.js'
const cartStore = useCartStore()
</script>

<style scoped>
.cart-notification {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: var(--color-dark);
  color: white;
  padding: 0.875rem 1.75rem;
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  z-index: 2000;
  box-shadow: var(--shadow-lg);
  white-space: nowrap;
}
.notif-icon { font-size: 1rem; }

.notif-enter-active, .notif-leave-active { transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1); }
.notif-enter-from, .notif-leave-to { opacity: 0; transform: translateX(-50%) translateY(20px); }
</style>
