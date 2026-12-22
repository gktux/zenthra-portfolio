const ORG = {
  '@type': 'Organization',
  '@id': 'https://www.zenthrabilisim.com/#organization',
  name: 'Zenthra Bilişim',
  url: 'https://www.zenthrabilisim.com',
  // Google, SERP favicon'unu ve Bilgi Paneli logosunu bu alandan secer; favicon.ico
  // ikinci planda kalir. logo.png beyaz zeminli ve %40 bosluklu oldugu icin 16px'te
  // marka kutusu kayboluyordu. icon.png ayni maskeli isareti 512x512 verir.
  logo: 'https://www.zenthrabilisim.com/icon.png',
  email: 'info@zenthrabilisim.com',
  telephone: '+90-531-946-63-84',
  areaServed: { '@type': 'Country', name: 'Türkiye' },
  address: { '@type': 'PostalAddress', addressCountry: 'TR', addressRegion: 'Samsun' },
  sameAs: [
    'https://app.zenthrabilisim.com.tr',
    'https://www.linkedin.com/company/zenthra-bi%CC%87li%CC%87%C5%9Fi%CC%87m/',
  ],
};

export function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      ORG,
      {
        '@type': 'WebSite',
        '@id': 'https://www.zenthrabilisim.com/#website',
        url: 'https://www.zenthrabilisim.com',
        name: 'Zenthra Bilişim',
        inLanguage: 'tr-TR',
        publisher: { '@id': 'https://www.zenthrabilisim.com/#organization' },
        isRelatedTo: { '@type': 'WebSite', url: 'https://app.zenthrabilisim.com.tr', name: 'Zenthra Depo Live' },
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://www.zenthrabilisim.com/#localbusiness',
        name: 'Zenthra Bilişim',
        url: 'https://www.zenthrabilisim.com',
        image: 'https://www.zenthrabilisim.com/icon.png',
        email: 'info@zenthrabilisim.com',
        telephone: '+90-531-946-63-84',
        priceRange: '₺₺',
        address: { '@type': 'PostalAddress', addressCountry: 'TR', addressRegion: 'Samsun', addressLocality: 'Samsun' },
        areaServed: [
          { '@type': 'Country', name: 'Türkiye' },
          { '@type': 'AdministrativeArea', name: 'Samsun' },
        ],
        parentOrganization: { '@id': 'https://www.zenthrabilisim.com/#organization' },
        knowsAbout: [
          'Depo yönetim sistemi',
          'WMS yazılımı',
          'ERP programı',
          'Stok takip programı',
          'Özel yazılım geliştirme',
          'Kurumsal IT bakım',
          'Web tasarım ve SEO',
          'PDKS personel devam kontrol sistemi',
          'Armongate yüz tanıma',
          'Yazıcı bakım ve onarım',
          'Mobil uygulama geliştirme',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Zenthra Bilişim hizmetleri',
          itemListElement: [
            ['Özel Yazılım ve Mobil Uygulama Geliştirme', '/hizmetler/ozel-yazilim'],
            ['Kurumsal IT Bakım ve Altyapı Hizmetleri', '/hizmetler/kurumsal-it-bakim'],
            ['Samsun Web Tasarım ve SEO', '/hizmetler/web-tasarim'],
            ['Yazıcı Tamiri, Bakım ve Toner Servisi', '/hizmetler/yazici-bakim-onarim'],
            ['PDKS ve Personel Takip Sistemi', '/hizmetler/pdks-personel-devam-kontrol-sistemi'],
            ['Depo ve Stok Takip Programı (Depo Live)', '/projects/depo-live'],
          ].map(([name, path]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, url: `https://www.zenthrabilisim.com${path}` },
          })),
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SoftwareSchema({ name, description, url, image, features = [] }) {
  const APP_URL = 'https://app.zenthrabilisim.com.tr';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${APP_URL}#software`,
    name,
    alternateName: ['Depo Live', 'Zenthra Bilişim Depo Live', 'Depo Programı'],
    description,
    url,
    image,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'WarehouseManagement',
    operatingSystem: 'Web, Android, iOS',
    inLanguage: 'tr-TR',
    featureList: features,
    downloadUrl: APP_URL,
    installUrl: `${APP_URL}/register`,
    publisher: { '@id': 'https://www.zenthrabilisim.com/#organization' },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'TRY',
      description: '14 gün ücretsiz deneme, kredi kartı gerekmez',
      url: `${APP_URL}/register`,
      availability: 'https://schema.org/InStock',
    },
    potentialAction: {
      '@type': 'ViewAction',
      target: APP_URL,
      name: 'Uygulamayı Aç',
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ServiceSchema({ service }) {
  const url = service.url || `https://www.zenthrabilisim.com/hizmetler/${service.slug}`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.h1,
        description: service.metaDescription,
        serviceType: service.serviceType,
        url,
        provider: { '@id': 'https://www.zenthrabilisim.com/#organization' },
        areaServed: { '@type': 'Place', name: service.areaServed },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: service.h1,
          itemListElement: service.features.map((f) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: f.title, description: f.desc },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://www.zenthrabilisim.com' },
          {
            '@type': 'ListItem',
            position: 2,
            name: service.crumb?.name || 'Hizmetler',
            item: `https://www.zenthrabilisim.com${service.crumb?.href || '/hizmetler'}`,
          },
          { '@type': 'ListItem', position: 3, name: service.h1, item: url },
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqSchema({ items = [] }) {
  if (!items.length) return null;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.soru ?? f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.cevap ?? f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbSchema({ items = [] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ArticleSchema({ headline, description, url, image, datePublished }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    image,
    inLanguage: 'tr-TR',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished,
    dateModified: datePublished,
    author: { '@id': 'https://www.zenthrabilisim.com/#organization' },
    publisher: { '@id': 'https://www.zenthrabilisim.com/#organization' },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Paket fiyatlari: fiyat tablosundaki satirlarla ayni kaynaktan. */
export function DepoFiyatSchema({ satirlar }) {
  const teklifler = satirlar.map((s) => ({
    '@type': 'Offer',
    name: `Depo Live ${s.paket}`,
    description: s.kapsam,
    price: Number(s.fiyat.replace(/[^\d]/g, '')),
    priceCurrency: 'TRY',
    url: 'https://www.zenthrabilisim.com/fiyatlar/depo-programi-fiyatlari',
  }));
  const fiyatlar = teklifler.map((t) => t.price);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Zenthra Depo Live',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android',
    url: 'https://www.zenthrabilisim.com/projects/depo-live',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'TRY',
      lowPrice: Math.min(...fiyatlar),
      highPrice: Math.max(...fiyatlar),
      offerCount: teklifler.length,
      offers: teklifler,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

/** Il sayfasi: hizmetin verildigi ili belirtir. */
export function ServiceAreaSchema({ ad, aciklama, yol, il }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: ad,
    description: aciklama,
    serviceType: 'Depo yönetim yazılımı',
    url: `https://www.zenthrabilisim.com${yol}`,
    provider: { '@id': 'https://www.zenthrabilisim.com/#organization' },
    areaServed: { '@type': 'AdministrativeArea', name: il, containedInPlace: { '@type': 'Country', name: 'Türkiye' } },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
