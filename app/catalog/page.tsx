import { getProducts, getCategories, getBrands } from '@/lib/product-service';
import { CatalogHero } from '@/components/catalog/catalog-hero';
import { CatalogClient } from '@/components/catalog/catalog-client';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Catalog | Olfactory Vault',
  description: 'Browse our complete collection of luxury fragrances and decants.',
};

export default async function CatalogPage() {
  const [products, categories, brands] = await Promise.all([
    getProducts(),
    getCategories(),
    getBrands(),
  ]);

  return (
    <div className="min-h-screen bg-background">
      <CatalogHero />
      <CatalogClient
        initialProducts={products}
        categories={categories}
        brands={brands}
      />
    </div>
  );
}
