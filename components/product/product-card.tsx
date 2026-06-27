'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/types';
import { StockStatus } from './stock-status';
import { Heart } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const minPrice = Math.min(
    ...Object.values(product.sizes).map((s) => s.price)
  );

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group bg-card rounded-lg overflow-hidden border border-border hover:border-accent/50 transition-colors duration-300"
    >
      <Link href={`/fragrance/${product.slug}`}>
        {/* Image Container */}
        <div className="relative aspect-square bg-secondary overflow-hidden">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <span className="text-muted-foreground text-sm">No image</span>
            </div>
          )}

          {/* Stock Badge */}
          <div className="absolute top-3 left-3">
            <StockStatus status={product.availability} />
          </div>

          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              setIsWishlisted(!isWishlisted);
            }}
            className="absolute top-3 right-3 p-2 rounded-lg bg-white/90 backdrop-blur-sm hover:bg-white transition-colors"
          >
            <Heart
              className={`h-5 w-5 ${
                isWishlisted
                  ? 'fill-red-500 text-red-500'
                  : 'text-muted-foreground hover:text-red-500'
              }`}
            />
          </motion.button>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
          {/* Brand */}
          <p className="text-xs sm:text-sm text-muted-foreground tracking-wider uppercase">
            {product.brand}
          </p>

          {/* Name */}
          <h3 className="font-serif text-sm sm:text-base font-semibold text-foreground line-clamp-2 group-hover:text-accent transition-colors">
            {product.name}
          </h3>

          {/* Category Badge */}
          <div className="flex gap-2 flex-wrap pt-1">
            <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-secondary text-muted-foreground">
              {product.category}
            </span>
            {product.gender && (
              <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-secondary text-muted-foreground">
                {product.gender}
              </span>
            )}
          </div>

          {/* Notes Preview */}
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1">
            {product.notes.slice(0, 2).join(', ')}
          </p>

          {/* Price */}
          <div className="pt-2 sm:pt-3 border-t border-border">
            <p className="text-xs sm:text-sm text-muted-foreground">From</p>
            <p className="font-serif text-base sm:text-lg font-semibold text-accent">
              Rs. {minPrice.toLocaleString()}
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
