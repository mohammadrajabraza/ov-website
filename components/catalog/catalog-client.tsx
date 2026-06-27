'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/lib/types';
import { ProductCard } from '@/components/product/product-card';
import { Sliders, ChevronDown } from 'lucide-react';

interface CatalogClientProps {
  initialProducts: Product[];
  categories: string[];
  brands: string[];
}

export function CatalogClient({
  initialProducts,
  categories,
  brands,
}: CatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 15000]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedBrand) {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    // Filter by min price
    result = result.filter((p) => {
      const minPrice = Math.min(...Object.values(p.sizes).map((s) => s.price));
      return minPrice >= priceRange[0] && minPrice <= priceRange[1];
    });

    // Sort
    if (sortBy === 'price-asc') {
      result.sort(
        (a, b) =>
          Math.min(...Object.values(a.sizes).map((s) => s.price)) -
          Math.min(...Object.values(b.sizes).map((s) => s.price))
      );
    } else if (sortBy === 'price-desc') {
      result.sort(
        (a, b) =>
          Math.min(...Object.values(b.sizes).map((s) => s.price)) -
          Math.min(...Object.values(a.sizes).map((s) => s.price))
      );
    }

    return result;
  }, [initialProducts, selectedCategory, selectedBrand, priceRange, sortBy]);

  return (
    <div className="w-full bg-background px-4 sm:px-6 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Showing {filteredProducts.length} products</span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
            {/* Sort */}
            <div className="relative w-full sm:w-auto">
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'newest' | 'price-asc' | 'price-desc')
                }
                className="appearance-none w-full sm:w-auto px-3 py-2 bg-secondary border border-border rounded text-sm text-foreground cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Filter Toggle Mobile */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:hidden flex items-center gap-2 px-4 py-2 border border-border rounded text-sm text-foreground hover:border-accent transition-colors w-full justify-center"
            >
              <Sliders className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Filters Sidebar - Mobile Drawer */}
          <AnimatePresence>
            {(showFilters || typeof window === 'undefined' || window.innerWidth >= 1024) && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`lg:block space-y-6 ${
                  showFilters ? 'fixed inset-0 z-40 bg-background p-4 overflow-y-auto' : ''
                } lg:relative lg:p-0 lg:bg-transparent lg:inset-auto lg:z-auto`}
              >
                {/* Mobile Close */}
                {showFilters && (
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden text-sm text-muted-foreground hover:text-foreground float-right"
                  >
                    ✕ Close
                  </button>
                )}

                <div className="space-y-6 lg:pt-0 pt-12">
                  {/* Category Filter */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-base font-semibold text-foreground">
                      Category
                    </h3>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                          selectedCategory === null
                            ? 'bg-accent/10 text-accent'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        All Categories
                      </button>
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                            selectedCategory === cat
                              ? 'bg-accent/10 text-accent'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Brand Filter */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-base font-semibold text-foreground">
                      Brand
                    </h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      <button
                        onClick={() => setSelectedBrand(null)}
                        className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                          selectedBrand === null
                            ? 'bg-accent/10 text-accent'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        All Brands
                      </button>
                      {brands.map((brand) => (
                        <button
                          key={brand}
                          onClick={() => setSelectedBrand(brand)}
                          className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                            selectedBrand === brand
                              ? 'bg-accent/10 text-accent'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range Filter */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-base font-semibold text-foreground">
                      Price Range
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-muted-foreground">
                          Min: Rs. {priceRange[0].toLocaleString()}
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="15000"
                          value={priceRange[0]}
                          onChange={(e) =>
                            setPriceRange([
                              Number(e.target.value),
                              priceRange[1],
                            ])
                          }
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground">
                          Max: Rs. {priceRange[1].toLocaleString()}
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="15000"
                          value={priceRange[1]}
                          onChange={(e) =>
                            setPriceRange([
                              priceRange[0],
                              Number(e.target.value),
                            ])
                          }
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mobile Apply Button */}
                {showFilters && (
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden w-full px-4 py-3 bg-accent text-accent-foreground rounded font-medium mt-6"
                  >
                    Apply Filters
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center min-h-96 text-center space-y-4">
                <p className="text-lg text-muted-foreground">No products found</p>
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedBrand(null);
                    setPriceRange([0, 15000]);
                  }}
                  className="text-accent hover:underline text-sm"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
