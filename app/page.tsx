import { getProducts, getProductsByCategory } from '@/lib/product-service';
import { HomeHero } from '@/components/home/hero';
import { FeaturedProducts } from '@/components/home/featured';
import { TrustSection } from '@/components/trust/trust-section';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Olfactory Vault | Luxury Fragrance Discovery',
  description: 'Discover handpicked niche and designer fragrances. Authentic decants from the world\'s most sought-after perfumes.',
};

export default async function HomePage() {
  const [allProducts, middleEastern, niche, designer] = await Promise.all([
    getProducts(),
    getProductsByCategory('Middle Eastern'),
    getProductsByCategory('Niche'),
    getProductsByCategory('Designer'),
  ]);

  const featured = allProducts.slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <HomeHero />
      <FeaturedProducts products={featured} title="Latest Arrivals" />
      <TrustSection />
      {designer.length > 0 && (
        <FeaturedProducts products={designer.slice(0, 3)} title="Designer Collection" />
      )}
      {niche.length > 0 && (
        <FeaturedProducts products={niche.slice(0, 3)} title="Niche Essentials" />
      )}
      {middleEastern.length > 0 && (
        <FeaturedProducts products={middleEastern.slice(0, 3)} title="Middle Eastern Treasures" />
      )}
    </div>
  );
}
