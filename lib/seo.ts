import { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_URL || 'https://olfactoryvault.pk';
const DEFAULT_DESCRIPTION = 'Discover handpicked niche and designer fragrances. Authentic decants from the world\'s most sought-after perfumes. Nationwide delivery across Pakistan.';

export function generateMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
}: {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  type?: string;
}): Metadata {
  const url = `${BASE_URL}${path || ''}`;
  const ogImage = image || `${BASE_URL}/og-image.png`;
  const metaDescription = description || DEFAULT_DESCRIPTION;

  return {
    title,
    description: metaDescription,
    keywords: ['fragrance', 'perfume', 'niche', 'designer', 'decants', 'pakistan', 'olfactory'],
    authors: [{ name: 'Olfactory Vault' }],
    creator: 'Olfactory Vault',
    publisher: 'Olfactory Vault',
    robots: 'index, follow',
    canonical: url,
    openGraph: {
      title,
      description: metaDescription,
      url,
      type: type as any,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      siteName: 'Olfactory Vault',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: metaDescription,
      images: [ogImage],
      creator: '@olfactoryvault',
    },
    viewport: 'width=device-width, initial-scale=1.0',
  };
}

export function generateProductMetadata({
  name,
  brand,
  description,
  slug,
  image,
  price,
}: {
  name: string;
  brand: string;
  description: string;
  slug: string;
  image: string;
  price: number;
}): Metadata {
  const title = `${brand} ${name} | Olfactory Vault`;
  const path = `/fragrance/${slug}`;

  return generateMetadata({
    title,
    description: description.slice(0, 160),
    path,
    image,
    type: 'product',
  });
}
