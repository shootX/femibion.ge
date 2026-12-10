import type { Product } from '@/lib/products'
import { getActiveProducts } from '@/lib/products'

import { pageSlugForProduct, type ProductPageSlug } from '@/lib/product-slug'

export { pageSlugForProduct, type ProductPageSlug }

const BASE_URL = 'https://femibion.ge'

// Delivery as /terms and the buy box state it: Tbilisi free in 1–3 working days,
// regions 15 ₾ in 3–7 days. Google reads DefinedRegion.addressRegion only for the
// US, Australia and Japan, so Georgia is one destination: up to 15 ₾, 1–7 days.
const SHIPPING_MAX_GEL = 15

export function productPrice(product: Product, slug: ProductPageSlug): number {
  return product.price ?? (slug === 'femibion-1' ? 100 : 140)
}

export async function getProductByPageSlug(slug: ProductPageSlug): Promise<Product | null> {
  const products = await getActiveProducts()
  const match = products.find((product, index) => pageSlugForProduct(product, index) === slug)
  return match ?? null
}

export function productJsonLd(product: Product, slug: ProductPageSlug) {
  const url = `${BASE_URL}/${slug}`
  const image = product.image.startsWith('http') ? product.image : `${BASE_URL}${product.image}`
  const sku = slug === 'femibion-1' ? 'FEMIBION-1' : 'FEMIBION-2'

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    sku,
    description: product.description,
    image: [image],
    brand: { '@type': 'Brand', name: 'Femibion' },
    manufacturer: { '@type': 'Organization', name: 'Procter & Gamble' },
    category: 'პრენატალური ვიტამინები',
    offers: {
      '@type': 'Offer',
      url,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      price: productPrice(product, slug),
      priceCurrency: 'GEL',
      seller: { '@id': `${BASE_URL}/#organization` },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', maxValue: SHIPPING_MAX_GEL, currency: 'GEL' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'GE' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 7, unitCode: 'DAY' },
        },
      },
      // No hasMerchantReturnPolicy: /terms gives return fees but no return
      // window or refund type. Add it back once /terms states both.
    },
  }
}
