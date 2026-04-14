<template>
  <div class="shop-page">
    <!-- Page Hero -->
    <div class="page-hero">
      <div class="container">
        <nav aria-label="Breadcrumb" class="breadcrumb">
          <RouterLink to="/">Home</RouterLink>
          <span>›</span>
          <span>{{ selectedCategoryLabel || 'Webshop' }}</span>
        </nav>
        <h1>{{ selectedCategoryLabel ? selectedCategoryLabel : 'Alle Ayurvedische Producten' }}</h1>
        <p>{{ productsStore.filteredProducts.length }} producten gevonden</p>
      </div>
    </div>

    <div class="container shop-layout">
      <!-- Sidebar Filters -->
      <aside class="shop-sidebar" aria-label="Productfilters">
        <div class="filter-group">
          <h3>Categorie</h3>
          <ul class="filter-list">
            <li>
              <button
                @click="setCategory(null)"
                :class="{ active: !productsStore.selectedCategory }"
                class="filter-btn"
              >
                Alle categorieën
                <span class="filter-count">{{ productsStore.products.length }}</span>
              </button>
            </li>
            <li v-for="cat in productsStore.categories" :key="cat.id">
              <button
                @click="setCategory(cat.id)"
                :class="{ active: productsStore.selectedCategory === cat.id }"
                class="filter-btn"
              >
                {{ cat.icon }} {{ cat.name }}
                <span class="filter-count">{{ cat.count }}</span>
              </button>
            </li>
          </ul>
        </div>

        <div class="filter-group">
          <h3>Prijs</h3>
          <div class="price-range">
            <div class="price-inputs">
              <div class="price-input-group">
                <label>Min</label>
                <input v-model.number="priceMin" type="number" min="0" class="price-input" placeholder="€0" />
              </div>
              <span>–</span>
              <div class="price-input-group">
                <label>Max</label>
                <input v-model.number="priceMax" type="number" min="0" class="price-input" placeholder="€100" />
              </div>
            </div>
          </div>
        </div>

        <div class="filter-group">
          <h3>Dosha</h3>
          <div class="dosha-filters">
            <button v-for="d in doshas" :key="d.id" :class="['dosha-filter', d.id, { active: selectedDosha === d.id }]" @click="toggleDosha(d.id)">
              {{ d.icon }} {{ d.name }}
            </button>
          </div>
        </div>

        <div class="filter-group">
          <h3>Kenmerken</h3>
          <label class="checkbox-label">
            <input type="checkbox" v-model="filterBio" /> Biologisch gecertificeerd
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="filterInStock" /> Alleen op voorraad
          </label>
          <label class="checkbox-label">
            <input type="checkbox" v-model="filterSale" /> Alleen sale
          </label>
        </div>

        <button @click="resetFilters" class="btn btn-outline reset-btn">Filters wissen</button>
      </aside>

      <!-- Main Content -->
      <main class="shop-main">
        <!-- Toolbar -->
        <div class="shop-toolbar">
          <p class="results-count">
            <strong>{{ productsStore.filteredProducts.length }}</strong> producten gevonden
          </p>
          <div class="toolbar-right">
            <!-- Mobile Filters Toggle -->
            <button class="filter-toggle-btn" @click="showMobileFilters = !showMobileFilters">
              ⚙️ Filters
            </button>
            <label for="sort-select" class="sr-only">Sorteren op</label>
            <select id="sort-select" v-model="sortBy" @change="productsStore.setSortBy(sortBy)" class="sort-select">
              <option value="popularity">Populariteit</option>
              <option value="rating">Hoogste beoordeling</option>
              <option value="newest">Nieuwste eerst</option>
              <option value="price-asc">Prijs laag → hoog</option>
              <option value="price-desc">Prijs hoog → laag</option>
            </select>
            <!-- View Toggle -->
            <div class="view-toggle">
              <button @click="viewMode = 'grid'" :class="{ active: viewMode === 'grid' }" aria-label="Rasterweergave">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>
              </button>
              <button @click="viewMode = 'list'" :class="{ active: viewMode === 'list' }" aria-label="Lijstweergave">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Active Filters -->
        <div v-if="productsStore.selectedCategory" class="active-filters">
          <span>Filter:</span>
          <span class="active-filter-tag">
            {{ selectedCategoryLabel }}
            <button @click="setCategory(null)" aria-label="Filter verwijderen">×</button>
          </span>
        </div>

        <!-- Products Grid -->
        <div v-if="productsStore.filteredProducts.length > 0" :class="['products-grid', viewMode === 'list' ? 'products-list' : '']">
          <ProductCard v-for="product in productsStore.filteredProducts" :key="product.id" :product="product" />
        </div>

        <!-- No Results -->
        <div v-else class="no-results">
          <div class="no-results-icon">🔍</div>
          <h3>Geen producten gevonden</h3>
          <p>Pas uw filters aan of bekijk ons volledige assortiment.</p>
          <button @click="resetFilters" class="btn btn-primary">Filters wissen</button>
        </div>
      </main>
    </div>

    <!-- Mobile Filters Overlay -->
    <div v-if="showMobileFilters" class="mobile-filters-overlay" @click="showMobileFilters = false"></div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSEO } from '../composables/useSEO.js'
import { useProductsStore } from '../stores/products.js'
import ProductCard from '../components/ui/ProductCard.vue'

useSEO({
  title: 'Webshop – Alle Ayurvedische Producten',
  description: 'Ontdek ons volledige assortiment authentieke Ayurvedische producten: supplementen, kruiden, oliën en huidverzorging.',
  keywords: 'ayurvedische producten kopen, ashwagandha kopen, triphala kopen, sesamolie ayurveda',
  canonical: 'https://www.ayurvedashop.nl/shop',
})

const productsStore = useProductsStore()
const route = useRoute()

const sortBy = ref('popularity')
const viewMode = ref('grid')
const priceMin = ref(0)
const priceMax = ref(100)
const selectedDosha = ref(null)
const filterBio = ref(false)
const filterInStock = ref(false)
const filterSale = ref(false)
const showMobileFilters = ref(false)

const doshas = [
  { id: 'vata', name: 'Vata', icon: '🌬️' },
  { id: 'pitta', name: 'Pitta', icon: '🔥' },
  { id: 'kapha', name: 'Kapha', icon: '🌍' },
]

const categoryLabels = {
  supplementen: 'Supplementen',
  kruiden: 'Kruiden & Poeders',
  olien: 'Oliën',
  huidverzorging: 'Huidverzorging',
}

const selectedCategoryLabel = computed(() =>
  productsStore.selectedCategory ? categoryLabels[productsStore.selectedCategory] : null
)

onMounted(() => {
  // Handle category route param
  if (route.params.category) {
    productsStore.setCategory(route.params.category)
  }
  // Handle search query
  if (route.query.search) {
    productsStore.setSearchQuery(route.query.search)
  }
})

watch(() => route.params.category, (cat) => {
  productsStore.setCategory(cat || null)
})

function setCategory(cat) {
  productsStore.setCategory(cat)
}

function toggleDosha(dosha) {
  selectedDosha.value = selectedDosha.value === dosha ? null : dosha
}

function resetFilters() {
  productsStore.setCategory(null)
  productsStore.setSearchQuery('')
  productsStore.setSortBy('popularity')
  sortBy.value = 'popularity'
  priceMin.value = 0
  priceMax.value = 100
  selectedDosha.value = null
  filterBio.value = false
  filterInStock.value = false
  filterSale.value = false
}
</script>

<style scoped>
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

.page-hero {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  color: white;
  padding: 2.5rem 0;
  margin-bottom: 2.5rem;
}
.breadcrumb {
  display: flex; align-items: center; gap: 0.5rem;
  font-size: 0.85rem; margin-bottom: 0.75rem;
  color: rgba(255,255,255,0.8);
}
.breadcrumb a { color: rgba(255,255,255,0.8); }
.breadcrumb a:hover { color: white; }
.page-hero h1 { font-size: 2rem; color: white; margin-bottom: 0.25rem; }
.page-hero p { color: rgba(255,255,255,0.75); font-size: 0.9rem; }

.shop-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 2rem;
  padding-bottom: 4rem;
  align-items: start;
}

/* Sidebar */
.shop-sidebar {
  background: white;
  border-radius: var(--radius-md);
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  position: sticky;
  top: calc(var(--header-height) + 1rem);
}
.filter-group {
  margin-bottom: 1.75rem;
  padding-bottom: 1.75rem;
  border-bottom: 1px solid var(--color-border);
}
.filter-group:last-of-type { border-bottom: none; }
.filter-group h3 {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-gray);
  margin-bottom: 0.875rem;
  font-family: var(--font-body);
  font-weight: 700;
}
.filter-list { display: flex; flex-direction: column; gap: 0.35rem; }
.filter-btn {
  width: 100%;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem 0.875rem;
  border-radius: var(--radius-sm);
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 0.875rem;
  color: var(--color-dark);
  transition: var(--transition);
}
.filter-btn:hover { background: var(--color-primary-light); color: var(--color-primary); }
.filter-btn.active { background: var(--color-primary-light); color: var(--color-primary); font-weight: 600; }
.filter-count {
  background: var(--color-light-gray);
  padding: 0.1rem 0.5rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  color: var(--color-gray);
}
.filter-btn.active .filter-count { background: var(--color-primary); color: white; }

.price-inputs {
  display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;
}
.price-input-group { display: flex; flex-direction: column; gap: 0.25rem; flex: 1; }
.price-input-group label { font-size: 0.75rem; color: var(--color-gray); }
.price-input {
  padding: 0.5rem 0.75rem;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  width: 100%;
}
.price-input:focus { border-color: var(--color-primary); }

.dosha-filters { display: flex; flex-direction: column; gap: 0.5rem; }
.dosha-filter {
  padding: 0.6rem 0.875rem;
  border-radius: var(--radius-sm);
  border: 2px solid transparent;
  font-size: 0.85rem;
  cursor: pointer;
  text-align: left;
  font-weight: 500;
  background: var(--color-light-gray);
  color: var(--color-dark);
  transition: var(--transition);
}
.dosha-filter.vata:hover, .dosha-filter.vata.active { background: #e0f4fa; border-color: var(--color-teal); color: #0d7096; }
.dosha-filter.pitta:hover, .dosha-filter.pitta.active { background: var(--color-secondary-light); border-color: var(--color-secondary); color: #b85800; }
.dosha-filter.kapha:hover, .dosha-filter.kapha.active { background: var(--color-primary-light); border-color: var(--color-primary); color: var(--color-primary-dark); }

.checkbox-label {
  display: flex; align-items: center; gap: 0.5rem;
  font-size: 0.875rem; cursor: pointer;
  padding: 0.3rem 0;
  color: var(--color-dark);
}
.checkbox-label input[type="checkbox"] { accent-color: var(--color-primary); width: 16px; height: 16px; }

.reset-btn { width: 100%; justify-content: center; margin-top: 0.5rem; font-size: 0.875rem; }

/* Main */
.shop-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  background: white;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.results-count { font-size: 0.9rem; color: var(--color-gray); }
.toolbar-right { display: flex; align-items: center; gap: 0.75rem; }
.filter-toggle-btn {
  display: none;
  padding: 0.5rem 0.875rem;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: white;
  font-size: 0.85rem;
  cursor: pointer;
}
.sort-select {
  padding: 0.5rem 0.875rem;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.875rem;
  background: white;
  cursor: pointer;
}
.sort-select:focus { border-color: var(--color-primary); }
.view-toggle { display: flex; gap: 0.25rem; }
.view-toggle button {
  width: 34px; height: 34px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: white;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  color: var(--color-gray);
  transition: var(--transition);
}
.view-toggle button.active { border-color: var(--color-primary); color: var(--color-primary); background: var(--color-primary-light); }

.active-filters {
  display: flex; align-items: center; gap: 0.75rem;
  margin-bottom: 1rem;
  font-size: 0.875rem;
  color: var(--color-gray);
  flex-wrap: wrap;
}
.active-filter-tag {
  display: flex; align-items: center; gap: 0.4rem;
  background: var(--color-primary-light);
  color: var(--color-primary);
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-full);
  font-weight: 600;
}
.active-filter-tag button {
  background: none; border: none; cursor: pointer;
  color: var(--color-primary); font-size: 1rem; line-height: 1;
  padding: 0;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
.products-list { grid-template-columns: 1fr; }

.no-results {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
}
.no-results-icon { font-size: 3rem; margin-bottom: 1rem; }
.no-results h3 { margin-bottom: 0.5rem; }
.no-results p { color: var(--color-gray); margin-bottom: 1.5rem; }

.mobile-filters-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.3); z-index: 998;
}

@media (max-width: 1024px) {
  .shop-layout { grid-template-columns: 1fr; }
  .shop-sidebar { display: none; }
  .filter-toggle-btn { display: block; }
  .products-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .products-grid { grid-template-columns: 1fr; }
}
</style>
