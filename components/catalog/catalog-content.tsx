'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { FragranceCard } from '@/components/fragrance-card'
import { FilterSidebar } from '@/components/catalog/filter-sidebar'
import { fragrances, brands, categories } from '@/lib/data'
import { SlidersHorizontal, X, Grid3X3, LayoutGrid } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type SortOption = 'curated' | 'price-asc' | 'price-desc' | 'name' | 'longevity'

export function CatalogContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || ''
  
  const [showFilters, setShowFilters] = useState(false)
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  )
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500])
  const [longevityMin, setLongevityMin] = useState(0)
  const [sortBy, setSortBy] = useState<SortOption>('curated')
  const [gridSize, setGridSize] = useState<'small' | 'large'>('large')

  const filteredFragrances = useMemo(() => {
    let result = [...fragrances]

    // Filter by brand
    if (selectedBrands.length > 0) {
      result = result.filter((f) => selectedBrands.includes(f.brand))
    }

    // Filter by category
    if (selectedCategories.length > 0) {
      result = result.filter((f) => {
        const categoryMatch = selectedCategories.some((cat) => {
          const categoryData = categories.find((c) => c.slug === cat)
          if (!categoryData) return false
          return f.category.toLowerCase().includes(categoryData.name.toLowerCase())
        })
        return categoryMatch
      })
    }

    // Filter by price
    result = result.filter(
      (f) => f.price >= priceRange[0] && f.price <= priceRange[1]
    )

    // Filter by longevity
    if (longevityMin > 0) {
      result = result.filter((f) => f.longevity >= longevityMin)
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'longevity':
        result.sort((a, b) => b.longevity - a.longevity)
        break
      default:
        // Curated order (original)
        break
    }

    return result
  }, [selectedBrands, selectedCategories, priceRange, longevityMin, sortBy])

  const activeFiltersCount = 
    selectedBrands.length + 
    selectedCategories.length + 
    (priceRange[0] > 0 || priceRange[1] < 500 ? 1 : 0) +
    (longevityMin > 0 ? 1 : 0)

  const clearAllFilters = () => {
    setSelectedBrands([])
    setSelectedCategories([])
    setPriceRange([0, 500])
    setLongevityMin(0)
  }

  return (
    <section className="py-12 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-8 border-b border-border">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="ml-1 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
            
            {activeFiltersCount > 0 && (
              <Button
                variant="ghost"
                onClick={clearAllFilters}
                className="gap-2 text-muted-foreground"
              >
                <X className="w-4 h-4" />
                Clear All
              </Button>
            )}
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="curated">Curated Picks</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="name">Name: A-Z</SelectItem>
                <SelectItem value="longevity">Best Longevity</SelectItem>
              </SelectContent>
            </Select>

            <div className="hidden sm:flex items-center gap-1 border border-border rounded-md p-1">
              <Button
                variant={gridSize === 'large' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setGridSize('large')}
                className="h-8 w-8"
              >
                <LayoutGrid className="w-4 h-4" />
              </Button>
              <Button
                variant={gridSize === 'small' ? 'secondary' : 'ghost'}
                size="icon"
                onClick={() => setGridSize('small')}
                className="h-8 w-8"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.aside
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 280 }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.3 }}
                className="hidden lg:block flex-shrink-0 overflow-hidden"
              >
                <FilterSidebar
                  brands={brands}
                  categories={categories}
                  selectedBrands={selectedBrands}
                  setSelectedBrands={setSelectedBrands}
                  selectedCategories={selectedCategories}
                  setSelectedCategories={setSelectedCategories}
                  priceRange={priceRange}
                  setPriceRange={setPriceRange}
                  longevityMin={longevityMin}
                  setLongevityMin={setLongevityMin}
                />
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Results */}
          <div className="flex-1">
            <p className="text-sm text-muted-foreground mb-6">
              Showing {filteredFragrances.length} fragrance{filteredFragrances.length !== 1 ? 's' : ''}
            </p>

            <div
              className={`grid gap-6 ${
                gridSize === 'large'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
              }`}
            >
              <AnimatePresence mode="popLayout">
                {filteredFragrances.map((fragrance) => (
                  <motion.div
                    key={fragrance.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FragranceCard fragrance={fragrance} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredFragrances.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">
                  No fragrances match your current filters.
                </p>
                <Button variant="outline" onClick={clearAllFilters}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
