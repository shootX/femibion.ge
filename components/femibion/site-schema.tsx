import { LEGAL_ENTITY } from '@/lib/legal'

const BASE_URL = 'https://femibion.ge'

// Rendered on every storefront page so the Product offers' seller reference
// (`/#organization`) resolves on the page that carries the offer.
// No Store/LocalBusiness: orders are delivered and there is no walk-in shop.
// No SearchAction: /blog has no search.
const SITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: 'Femibion Georgia',
      legalName: LEGAL_ENTITY.legalName,
      taxID: LEGAL_ENTITY.taxId,
      alternateName: ['ფემიბიონი საქართველო', 'Femibion საქართველო'],
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/images/logo.webp`,
        width: 591,
        height: 591,
      },
      image: `${BASE_URL}/images/hero-pregnant-woman.webp`,
      description:
        'Femibion 1 და Femibion 2-ის ონლაინ შეკვეთა საქართველოში: მიწოდება მთელ ქვეყანაში, გადახდა მიწოდებისას.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: LEGAL_ENTITY.address,
        addressLocality: 'თბილისი',
        addressRegion: 'თბილისი',
        postalCode: '01101',
        addressCountry: 'GE',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+995595947450',
        email: LEGAL_ENTITY.email,
        contactType: 'customer service',
        areaServed: 'GE',
        availableLanguage: ['Georgian', 'English'],
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '10:00',
          closes: '19:00',
        },
      },
      sameAs: [LEGAL_ENTITY.facebook, 'https://www.instagram.com/femibiongeorgia'],
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: 'Femibion Georgia',
      url: BASE_URL,
      inLanguage: 'ka-GE',
      publisher: { '@id': `${BASE_URL}/#organization` },
    },
  ],
}

export function SiteSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_SCHEMA) }}
    />
  )
}
