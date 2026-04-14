<template>
  <div id="app-wrapper">
    <AppHeader />
    <main>
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
    <AppFooter />
    <CartSidebar />
    <CartNotification />
  </div>
</template>

<script setup>
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import CartSidebar from './components/ui/CartSidebar.vue'
import CartNotification from './components/ui/CartNotification.vue'
</script>
