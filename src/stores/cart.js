import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    isOpen: false,
    notification: null,
  }),

  getters: {
    totalItems: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    formattedTotal: (state) => {
      const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      return `€${total.toFixed(2).replace('.', ',')}`
    },
    freeShippingRemaining: (state) => {
      const total = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const threshold = 40
      return Math.max(0, threshold - total)
    },
    isEmpty: (state) => state.items.length === 0,
  },

  actions: {
    addItem(product, quantity = 1) {
      const existing = this.items.find(i => i.id === product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        this.items.push({
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
        })
      }
      this.showNotification(`${product.name} toegevoegd aan winkelwagen!`)
      this.isOpen = true
    },

    removeItem(id) {
      this.items = this.items.filter(i => i.id !== id)
    },

    updateQuantity(id, quantity) {
      const item = this.items.find(i => i.id === id)
      if (item) {
        if (quantity <= 0) this.removeItem(id)
        else item.quantity = quantity
      }
    },

    clearCart() { this.items = [] },
    openCart() { this.isOpen = true },
    closeCart() { this.isOpen = false },
    toggleCart() { this.isOpen = !this.isOpen },

    showNotification(message) {
      this.notification = message
      setTimeout(() => { this.notification = null }, 3500)
    },
  },

  persist: {
    enabled: true,
    strategies: [{ storage: localStorage, paths: ['items'] }],
  },
})
