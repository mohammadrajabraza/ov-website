'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface FilterSidebarProps {
  brands: string[]
  categories: { name: string; slug: string; description: string }[]
  selectedBrands: string[]
  setSelectedBrands: (brands: string[]) => void
  selectedCategories: string[]
  setSelectedCategories: (categories: string[]) => void
  priceRange: [number, number]
  setPriceRange: (range: [number, number]) => void
  longevityMin: number
  setLongevityMin: (value: number) => void
}

export function FilterSidebar({
  brands,
  categories,
  selectedBrands,
  setSelectedBrands,
  selectedCategories,
  setSelectedCategories,
  priceRange,
  setPriceRange,
  longevityMin,
  setLongevityMin,
}: FilterSidebarProps) {
  const toggleBrand = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand))
    } else {
      setSelectedBrands([...selectedBrands, brand])
    }
  }

  const toggleCategory = (slug: string) => {
    if (selectedCategories.includes(slug)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== slug))
    } else {
      setSelectedCategories([...selectedCategories, slug])
    }
  }

  return (
    <div className="w-[280px] pr-6 border-r border-border">
      <Accordion type="multiple" defaultValue={['categories', 'brands', 'price', 'longevity']}>
        {/* Categories */}
        <AccordionItem value="categories">
          <AccordionTrigger className="text-sm uppercase tracking-widest text-foreground">
            Scent Family
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {categories.map((category) => (
                <div key={category.slug} className="flex items-center gap-3">
                  <Checkbox
                    id={`category-${category.slug}`}
                    checked={selectedCategories.includes(category.slug)}
                    onCheckedChange={() => toggleCategory(category.slug)}
                  />
                  <Label
                    htmlFor={`category-${category.slug}`}
                    className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                  >
                    {category.name}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Brands */}
        <AccordionItem value="brands">
          <AccordionTrigger className="text-sm uppercase tracking-widest text-foreground">
            Brand
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2 max-h-64 overflow-y-auto">
              {brands.map((brand) => (
                <div key={brand} className="flex items-center gap-3">
                  <Checkbox
                    id={`brand-${brand}`}
                    checked={selectedBrands.includes(brand)}
                    onCheckedChange={() => toggleBrand(brand)}
                  />
                  <Label
                    htmlFor={`brand-${brand}`}
                    className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                  >
                    {brand}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Price Range */}
        <AccordionItem value="price">
          <AccordionTrigger className="text-sm uppercase tracking-widest text-foreground">
            Price Range
          </AccordionTrigger>
          <AccordionContent>
            <div className="pt-4 pb-2">
              <Slider
                value={priceRange}
                onValueChange={(value) => setPriceRange(value as [number, number])}
                min={0}
                max={500}
                step={25}
                className="mb-4"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}+</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Longevity */}
        <AccordionItem value="longevity">
          <AccordionTrigger className="text-sm uppercase tracking-widest text-foreground">
            Minimum Longevity
          </AccordionTrigger>
          <AccordionContent>
            <div className="pt-4 pb-2">
              <Slider
                value={[longevityMin]}
                onValueChange={(value) => setLongevityMin(value[0])}
                min={0}
                max={10}
                step={1}
                className="mb-4"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Any</span>
                <span>{longevityMin > 0 ? `${longevityMin}+ hours` : 'No minimum'}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
