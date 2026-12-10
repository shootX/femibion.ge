import { getActiveProducts } from '@/lib/products'
import { pageSlugForProduct, productJsonLd } from '@/lib/product-pages'
import { FAQ_ITEMS } from '@/components/femibion/faq-section'

export async function StructuredData() {
  const products = await getActiveProducts()
  const productSchemas = products.flatMap((product, index) => {
    const slug = pageSlugForProduct(product, index)
    return slug ? [productJsonLd(product, slug)] : []
  })

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }

  return (
    <>
      {productSchemas.map((schema) => (
        <script
          key={schema['@id']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
