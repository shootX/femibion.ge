import type { Metadata } from 'next'
import { getSiteTexts } from '@/lib/texts'
import { getImagePaths } from '@/lib/images-server'
import { StageFinder } from '@/components/femibion/stage-finder'
import { HowItWorks } from '@/components/femibion/how-it-works'
import { ProductCards } from '@/components/femibion/product-cards'
import { OrderForm } from '@/components/femibion/order-form'
import { Footer } from '@/components/femibion/footer'
import { FaqSection } from '@/components/femibion/faq-section'
import { StructuredData } from '@/components/femibion/structured-data'
import { SeoContent } from '@/components/femibion/seo-content'
import { getProductByPageSlug, productPrice } from '@/lib/product-pages'

export const revalidate = 3600

// Prices come from the product data, so the snippet follows admin price edits.
export async function generateMetadata(): Promise<Metadata> {
  const [f1, f2] = await Promise.all([getProductByPageSlug('femibion-1'), getProductByPageSlug('femibion-2')])
  const prices = [
    f1 ? `Femibion 1 — ${productPrice(f1, 'femibion-1')} ₾` : null,
    f2 ? `Femibion 2 — ${productPrice(f2, 'femibion-2')} ₾` : null,
  ].filter(Boolean)
  const description = [
    'Femibion — პრენატალური ვიტამინები ორსულობის დაგეგმვის, ორსულობისა და ლაქტაციის პერიოდისთვის.',
    prices.length ? `${prices.join(', ')}.` : '',
    'თბილისში მიწოდება უფასოა.',
  ]
    .filter(Boolean)
    .join(' ')
  return { ...HOME_METADATA, description }
}

const HOME_METADATA: Metadata = {
  alternates: {
    canonical: 'https://femibion.ge',
    languages: {
      ka: 'https://femibion.ge',
      'x-default': 'https://femibion.ge',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default async function FemibionLandingPage() {
  const [texts, images] = await Promise.all([getSiteTexts(), getImagePaths()])
  return (
    <div className="min-h-screen">
      <StructuredData />
      <main>
        <StageFinder hero={texts.hero} pregnancy={texts.pregnancy} />
        <HowItWorks />
        <ProductCards texts={texts.products} />
        <OrderForm texts={texts.order} />
        <SeoContent texts={texts.seoContent} />
        <FaqSection />
      </main>
      <Footer texts={texts.footer} images={images} />
    </div>
  )
}
