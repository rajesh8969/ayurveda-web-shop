<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }">
    <!-- Shipping Bar -->
    <div class="shipping-bar">
      <span>🚚 Gratis verzending bij bestellingen boven €40 &nbsp;|&nbsp; 🌿 100% Authentieke Ayurvedische producten &nbsp;|&nbsp; ⭐ Meer dan 5000 tevreden klanten</span>
    </div>

    <!-- Main Header -->
    <div class="header__main">
      <div class="container header__inner">
        <!-- Logo -->
        <RouterLink to="/" class="header__logo" aria-label="AyurvedaShop.nl - Home">
          <div class="logo-icon">🌿</div>
          <div class="logo-text">
            <span class="logo-name">AyurvedaShop</span>
            <span class="logo-tagline">.nl</span>
          </div>
        </RouterLink>

        <!-- Search Bar -->
        <div class="header__search">
          <form @submit.prevent="handleSearch" role="search">
            <label for="search-input" class="sr-only">Zoek producten</label>
            <input
              id="search-input"
              v-model="searchQuery"
              type="search"
              placeholder="Zoek producten, kruiden, oliën..."
              class="search-input"
              autocomplete="off"
              aria-label="Zoek Ayurvedische producten"
            />
            <button type="submit" class="search-btn" aria-label="Zoeken">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </button>
          </form>
        </div>

        <!-- Header Actions -->
        <div class="header__actions">
          <RouterLink to="/consult" class="btn btn-secondary header__consult-btn">
            📋 Boek Consult
          </RouterLink>
          <RouterLink to="/winkelwagen" class="cart-btn" aria-label="Winkelwagen">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span v-if="cartStore.totalItems > 0" class="cart-count">{{ cartStore.totalItems }}</span>
          </RouterLink>
          <!-- Mobile Menu Toggle -->
          <button class="menu-toggle" @click="mobileMenuOpen = !mobileMenuOpen" :aria-expanded="mobileMenuOpen" aria-label="Menu openen">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="header__nav" :class="{ 'header__nav--open': mobileMenuOpen }" aria-label="Hoofdnavigatie">
      <div class="container">
        <ul class="nav-list">
          <li>
            <RouterLink to="/" @click="closeMenu" :class="{ active: $route.path === '/' }">Home</RouterLink>
          </li>
          <li class="nav-dropdown">
            <RouterLink to="/shop" @click="closeMenu">
              Webshop <span class="dropdown-arrow">▾</span>
            </RouterLink>
            <ul class="dropdown-menu">
              <li><RouterLink to="/shop" @click="closeMenu">Alle Producten</RouterLink></li>
              <li><RouterLink to="/categorie/supplementen" @click="closeMenu">Supplementen</RouterLink></li>
              <li><RouterLink to="/categorie/kruiden" @click="closeMenu">Kruiden & Poeders</RouterLink></li>
              <li><RouterLink to="/categorie/olien" @click="closeMenu">Oliën</RouterLink></li>
              <li><RouterLink to="/categorie/huidverzorging" @click="closeMenu">Huidverzorging</RouterLink></li>
            </ul>
          </li>
          <li>
            <RouterLink to="/blog" @click="closeMenu">Blog</RouterLink>
          </li>
          <li>
            <RouterLink to="/over-ons" @click="closeMenu">Over Ons</RouterLink>
          </li>
          <li>
            <RouterLink to="/contact" @click="closeMenu">Contact</RouterLink>
          </li>
          <li class="nav-consult-mobile">
            <RouterLink to="/consult" @click="closeMenu" class="nav-consult-link">📋 Boek Consult</RouterLink>
          </li>
        </ul>
      </div>
    </nav>

    <!-- Mobile overlay -->
    <div v-if="mobileMenuOpen" class="mobile-overlay" @click="closeMenu"></div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart.js'
import { useProductsStore } from '../../stores/products.js'

const cartStore = useCartStore()
const productsStore = useProductsStore()
const router = useRouter()

const searchQuery = ref('')
const isScrolled = ref(false)
const mobileMenuOpen = ref(false)

function handleSearch() {
  if (searchQuery.value.trim()) {
    productsStore.setSearchQuery(searchQuery.value)
    router.push({ path: '/shop', query: { search: searchQuery.value } })
    searchQuery.value = ''
    closeMenu()
  }
}

function closeMenu() { mobileMenuOpen.value = false }

function onScroll() { isScrolled.value = window.scrollY > 50 }

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.sr-only {
  position: absolute; width: 1px; height: 1px;
  padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0,0,0,0); white-space: nowrap; border: 0;
}

.header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
}
.header--scrolled { box-shadow: 0 4px 20px rgba(0,0,0,0.12); }

.header__main { padding: 0.75rem 0; border-bottom: 1px solid var(--color-border); }
.header__inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

/* Logo */
.header__logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  flex-shrink: 0;
}
.logo-icon { font-size: 2rem; }
.logo-text { display: flex; flex-direction: column; line-height: 1; }
.logo-name {
  font-family: var(--font-heading);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--color-primary);
}
.logo-tagline { font-size: 0.9rem; color: var(--color-secondary); font-weight: 600; }

/* Search */
.header__search { flex: 1; max-width: 500px; }
.header__search form { display: flex; position: relative; }
.search-input {
  width: 100%;
  padding: 0.65rem 3rem 0.65rem 1.1rem;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  background: var(--color-light-gray);
  transition: var(--transition);
}
.search-input:focus {
  border-color: var(--color-primary);
  background: white;
  box-shadow: 0 0 0 3px rgba(0,144,78,0.12);
  outline: none;
}
.search-btn {
  position: absolute; right: 0.75rem; top: 50%;
  transform: translateY(-50%);
  background: none; border: none; cursor: pointer;
  color: var(--color-gray);
  display: flex; align-items: center;
  padding: 0;
}
.search-btn:hover { color: var(--color-primary); }

/* Actions */
.header__actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}
.header__consult-btn {
  padding: 0.6rem 1.25rem;
  font-size: 0.875rem;
}
.cart-btn {
  position: relative;
  display: flex;
  align-items: center;
  color: var(--color-dark);
  padding: 0.5rem;
  border-radius: var(--radius-sm);
  transition: var(--transition);
}
.cart-btn:hover { color: var(--color-primary); background: var(--color-primary-light); }
.cart-count {
  position: absolute;
  top: -4px; right: -4px;
  background: var(--color-secondary);
  color: white;
  font-size: 0.7rem;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  border-radius: var(--radius-full);
  display: flex; align-items: center; justify-content: center;
  padding: 0 4px;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  padding: 6px;
  border-radius: var(--radius-sm);
}
.menu-toggle span {
  display: block;
  width: 22px; height: 2px;
  background: var(--color-dark);
  border-radius: 2px;
  transition: var(--transition);
}
.menu-toggle:hover span { background: var(--color-primary); }

/* Navigation */
.header__nav {
  background: var(--color-primary);
}
.nav-list {
  display: flex;
  align-items: center;
  gap: 0;
}
.nav-list > li > a {
  display: block;
  padding: 0.875rem 1.25rem;
  color: white;
  font-size: 0.9rem;
  font-weight: 500;
  transition: var(--transition);
  white-space: nowrap;
}
.nav-list > li > a:hover,
.nav-list > li > a.router-link-active,
.nav-list > li > a.active {
  background: rgba(255,255,255,0.15);
}

/* Dropdown */
.nav-dropdown { position: relative; }
.dropdown-arrow { font-size: 0.75rem; margin-left: 3px; }
.dropdown-menu {
  position: absolute;
  top: 100%; left: 0;
  min-width: 200px;
  background: white;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  box-shadow: var(--shadow-lg);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition: var(--transition);
  z-index: 100;
}
.nav-dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
.dropdown-menu li a {
  display: block;
  padding: 0.75rem 1.25rem;
  color: var(--color-dark);
  font-size: 0.875rem;
  border-bottom: 1px solid var(--color-border);
  transition: var(--transition);
}
.dropdown-menu li:last-child a { border-bottom: none; }
.dropdown-menu li a:hover { color: var(--color-primary); background: var(--color-primary-light); padding-left: 1.5rem; }

.nav-consult-mobile { display: none; }
.nav-consult-link {
  background: var(--color-secondary) !important;
  border-radius: var(--radius-sm);
  margin: 0.5rem 0.75rem !important;
  padding: 0.6rem 1rem !important;
}

.mobile-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.3);
  z-index: 999;
}

@media (max-width: 900px) {
  .header__search { max-width: 280px; }
  .header__consult-btn { display: none; }
  .menu-toggle { display: flex; }
  .header__nav {
    position: fixed;
    top: 0; left: -100%;
    width: 280px; height: 100vh;
    background: white;
    z-index: 1001;
    transition: left 0.3s ease;
    overflow-y: auto;
    padding-top: 1rem;
  }
  .header__nav--open { left: 0; }
  .nav-list { flex-direction: column; align-items: stretch; gap: 0; }
  .nav-list > li > a { color: var(--color-dark); border-bottom: 1px solid var(--color-border); padding: 1rem 1.5rem; }
  .nav-list > li > a:hover { color: var(--color-primary); background: var(--color-primary-light); }
  .dropdown-menu {
    position: static;
    opacity: 1; visibility: visible;
    transform: none;
    box-shadow: none;
    border-radius: 0;
    background: var(--color-light-gray);
  }
  .dropdown-menu li a { padding-left: 2rem; }
  .nav-consult-mobile { display: block; }
}

@media (max-width: 600px) {
  .header__search { display: none; }
  .logo-name { font-size: 1.2rem; }
}
</style>
