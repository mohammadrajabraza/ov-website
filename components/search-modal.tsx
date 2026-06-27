'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Search as SearchIcon, X } from 'lucide-react';
import { searchProducts } from '@/lib/product-service';
import { Product } from '@/lib/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      const products = await searchProducts(query);
      setResults(products.slice(0, 6));
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 top-20 md:top-0"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 md:top-24 left-4 right-4 sm:left-6 sm:right-6 md:left-1/2 md:right-auto md:w-96 md:transform md:-translate-x-1/2 z-50 max-h-96 overflow-y-auto"
          >
            <div className="bg-background border border-border rounded-lg shadow-2xl space-y-4 p-4">
              {/* Search Input */}
              <div className="flex items-center gap-3 border-b border-border pb-4">
                <SearchIcon className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search fragrances..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground text-sm"
                />
                <button
                  onClick={onClose}
                  className="p-1 hover:text-accent transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Results */}
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {isSearching ? (
                  <p className="text-xs text-muted-foreground text-center py-4">Searching...</p>
                ) : results.length === 0 && query.trim() ? (
                  <p className="text-xs text-muted-foreground text-center py-4">No fragrances found</p>
                ) : results.length === 0 ? (
                  <p className="text-xs text-muted-foreground text-center py-4">
                    Start typing to search
                  </p>
                ) : (
                  results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/fragrance/${product.slug}`}
                      onClick={onClose}
                    >
                      <motion.div
                        whileHover={{ backgroundColor: 'rgba(198, 169, 107, 0.1)' }}
                        className="flex gap-3 p-3 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="relative w-12 h-12 rounded bg-secondary flex-shrink-0 overflow-hidden">
                          {product.images[0] && (
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground">{product.brand}</p>
                          <p className="text-sm font-semibold text-foreground truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-accent font-medium">
                            From Rs. {Math.min(...Object.values(product.sizes).map((s) => s.price)).toLocaleString()}
                          </p>
                        </div>
                      </motion.div>
                    </Link>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
