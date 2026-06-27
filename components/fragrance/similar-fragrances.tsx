'use client'

import { motion } from 'framer-motion'
import { FragranceCard } from '@/components/fragrance-card'
import type { Fragrance } from '@/lib/data'

interface SimilarFragrancesProps {
  fragrances: Fragrance[]
}

export function SimilarFragrances({ fragrances }: SimilarFragrancesProps) {
  return (
    <section className="py-24 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-4">
            You May Also Like
          </p>
          <h2 className="font-serif text-3xl text-foreground">
            Similar Fragrances
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {fragrances.map((fragrance) => (
            <FragranceCard key={fragrance.id} fragrance={fragrance} />
          ))}
        </div>
      </div>
    </section>
  )
}
