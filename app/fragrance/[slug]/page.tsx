import { getProducts, getRelatedProducts } from '@/lib/product-service';
import { getProductReviews, getReviewStats } from '@/lib/reviews-service';
import { notFound } from 'next/navigation';
import { ProductDetails } from '@/components/product/product-details';
import { FeaturedProducts } from '@/components/home/featured';
import { ReviewsSection } from '@/components/product/reviews-section';
import { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const products = await getProducts();
  const product = products.find((p) => p.slug === slug);

  if (!product) return {};

  return {
    title: `${product.brand} ${product.name} | Olfactory Vault`,
    description: product.description,
  };
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [products, reviews, stats] = await Promise.all([
    getProducts(),
    getProductReviews(slug),
    getReviewStats(slug),
  ]);
  
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  const related = await getRelatedProducts(product.id, 4);

  return (
    <div className="min-h-screen bg-background">
      {/* Product Detail Section */}
      <div className="pt-32 sm:pt-40 pb-16 sm:pb-24">
        <ProductDetails product={product} />
      </div>

      {/* Reviews Section */}
      <ReviewsSection reviews={reviews} stats={stats} />

      {/* Related Products */}
      {related.length > 0 && (
        <FeaturedProducts
          products={related}
          title={`More from ${product.brand}`}
        />
      )}
    </div>
  );
}
