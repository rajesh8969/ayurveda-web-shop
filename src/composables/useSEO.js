import { useHead } from '@vueuse/head'

export function useSEO({
  title,
  description,
  keywords = '',
  ogImage = 'https://www.ayurvedashop.nl/og-image.jpg',
  ogType = 'website',
  canonical = '',
  structuredData = null,
}) {
  const fullTitle = title.includes('AyurvedaShop')
    ? title
    : `${title} | AyurvedaShop.nl`

  const headConfig = {
    title: fullTitle,
    meta: [
      { name: 'description', content: description },
      { name: 'keywords', content: keywords },
      // Open Graph
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:image', content: ogImage },
      { property: 'og:type', content: ogType },
      // Twitter
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },
    ],
    link: [],
    script: [],
  }

  if (canonical) {
    headConfig.link.push({ rel: 'canonical', href: canonical })
  }

  if (structuredData) {
    headConfig.script.push({
      type: 'application/ld+json',
      children: JSON.stringify(structuredData),
    })
  }

  useHead(headConfig)
}

export function useProductSEO(product) {
  if (!product) return

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images || [product.image],
    brand: {
      '@type': 'Brand',
      name: 'AyurvedaShop.nl',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: product.price.toFixed(2),
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'AyurvedaShop.nl',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  }

  useSEO({
    title: product.metaTitle || product.name,
    description: product.metaDescription || product.shortDescription,
    keywords: product.tags?.join(', ') || '',
    ogImage: product.image,
    ogType: 'product',
    canonical: `https://www.ayurvedashop.nl/product/${product.slug}`,
    structuredData,
  })
}

export function useBreadcrumbSEO(items) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://www.ayurvedashop.nl${item.path}`,
    })),
  }

  useHead({
    script: [{
      type: 'application/ld+json',
      children: JSON.stringify(structuredData),
    }],
  })
}
