<template>
  <div class="not-found-page">
    <div class="container">
      <div class="not-found-content">
        <div class="not-found-icon">🌿</div>
        <h1>404</h1>
        <h2>Pagina niet gevonden</h2>
        <p>Het lijkt erop dat de pagina die u zoekt niet bestaat of verplaatst is. Zoals in Ayurveda: soms moeten we de weg terug vinden naar balans.</p>
        <div class="not-found-actions">
          <RouterLink to="/" class="btn btn-primary">🏠 Naar de Homepage</RouterLink>
          <RouterLink to="/shop" class="btn btn-outline">🛍️ Bekijk Webshop</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSEO } from '../composables/useSEO.js'
useSEO({
  title: '404 – Pagina niet gevonden | AyurvedaShop.nl',
  description: 'De pagina die u zoekt bestaat niet. Ga terug naar de homepage van AyurvedaShop.nl.',
})
</script>

<style scoped>
.not-found-page { min-height: 60vh; display: flex; align-items: center; background: var(--color-light-gray); }
.not-found-content { text-align: center; padding: 4rem 2rem; max-width: 500px; margin: 0 auto; }
.not-found-icon { font-size: 4rem; margin-bottom: 1rem; }
.not-found-content h1 { font-size: 6rem; font-weight: 700; color: var(--color-primary); line-height: 1; margin-bottom: 0.5rem; }
.not-found-content h2 { font-size: 1.75rem; margin-bottom: 1rem; }
.not-found-content p { font-size: 1rem; color: var(--color-gray); line-height: 1.7; margin-bottom: 2rem; }
.not-found-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
</style>
