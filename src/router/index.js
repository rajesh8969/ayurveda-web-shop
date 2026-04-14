import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
    meta: {
      title: 'AyurvedaShop.nl – Authentieke Ayurvedische Producten',
      description: 'De specialist in authentieke Ayurvedische producten. Kruiden, oliën en supplementen voor lichaam en geest.',
    },
  },
  {
    path: '/shop',
    name: 'Shop',
    component: () => import('../views/ShopView.vue'),
    meta: {
      title: 'Webshop – Alle Ayurvedische Producten',
      description: 'Ontdek ons volledige assortiment Ayurvedische producten: supplementen, kruiden, oliën en huidverzorging.',
    },
  },
  {
    path: '/product/:slug',
    name: 'Product',
    component: () => import('../views/ProductView.vue'),
  },
  {
    path: '/categorie/:category',
    name: 'Category',
    component: () => import('../views/ShopView.vue'),
  },
  {
    path: '/winkelwagen',
    name: 'Cart',
    component: () => import('../views/CartView.vue'),
    meta: {
      title: 'Winkelwagen – AyurvedaShop.nl',
      description: 'Bekijk uw geselecteerde Ayurvedische producten en ga verder naar de kassa.',
    },
  },
  {
    path: '/blog',
    name: 'Blog',
    component: () => import('../views/BlogView.vue'),
    meta: {
      title: 'Ayurveda Blog – Tips & Kennis',
      description: 'Lees onze artikelen over Ayurveda, kruiden, doshas en een gezonde levensstijl.',
    },
  },
  {
    path: '/blog/:slug',
    name: 'BlogPost',
    component: () => import('../views/BlogPostView.vue'),
  },
  {
    path: '/over-ons',
    name: 'About',
    component: () => import('../views/AboutView.vue'),
    meta: {
      title: 'Over Ons – AyurvedaShop.nl',
      description: 'Leer meer over onze missie, expertise en passie voor authentieke Ayurvedische producten.',
    },
  },
  {
    path: '/consult',
    name: 'Consult',
    component: () => import('../views/ConsultView.vue'),
    meta: {
      title: 'Boek een Ayurveda Consult',
      description: 'Persoonlijk Ayurvedisch consult voor jouw unieke constitutie (dosha). Boek een afspraak met onze specialist.',
    },
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/ContactView.vue'),
    meta: {
      title: 'Contact – AyurvedaShop.nl',
      description: 'Neem contact op met AyurvedaShop.nl voor vragen over producten, bestellingen of consulten.',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  },
})

// Update document title on route change
router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title.includes('AyurvedaShop')
      ? to.meta.title
      : `${to.meta.title} | AyurvedaShop.nl`
  }
})

export default router
