const BASE_URL = process.env.NEXT_PUBLIC_URL || 'https://olfactoryvault.pk';

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Olfactory Vault',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description: 'Curated designer, niche, and Middle Eastern fragrances. Authentic products, premium presentation, and nationwide delivery across Pakistan.',
    sameAs: [
      'https://www.instagram.com/olfactoryvault.pk/',
      'https://www.facebook.com/olfactoryvault.pk',
      'https://www.youtube.com/@olfactoryvault',
      'https://www.tiktok.com/@olfactoryvault.pk',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      url: 'https://wa.me/923394015167',
      availableLanguage: 'en',
    },
  };
}

export function productSchema({
  name,
  brand,
  description,
  image,
  price,
  currency = 'PKR',
  availability = 'InStock',
  rating = 4.8,
  reviewCount = 50,
}: {
  name: string;
  brand: string;
  description: string;
  image: string;
  price: number;
  currency?: string;
  availability?: string;
  rating?: number;
  reviewCount?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${brand} ${name}`,
    brand: {
      '@type': 'Brand',
      name: brand,
    },
    image,
    description,
    offers: {
      '@type': 'Offer',
      url: `${BASE_URL}/fragrance/${name.toLowerCase().replace(/\s+/g, '-')}`,
      priceCurrency: currency,
      price: price.toString(),
      availability: `https://schema.org/${availability}`,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: rating.toString(),
      reviewCount: reviewCount.toString(),
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: (index + 1).toString(),
      name: item.name,
      item: item.url,
    })),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Olfactory Vault',
    url: BASE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/catalog?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}
