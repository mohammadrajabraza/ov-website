'use client';

import { motion } from 'framer-motion';
import { Product } from '@/lib/types';
import { ProductCard } from '@/components/product/product-card';

interface FeaturedProductsProps {
  products: Product[];
  title?: string;
}

export function FeaturedProducts({ products, title = 'Featured Collection' }: FeaturedProductsProps) {
  return (
    <section className="w-full bg-background px-4 sm:px-6 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-2 sm:space-y-3"
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
            Handpicked fragrances that define elegance and sophistication
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
