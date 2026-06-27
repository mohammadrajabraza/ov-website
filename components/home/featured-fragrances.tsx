'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FragranceCard } from '@/components/fragrance-card'
import { fragrances } from '@/lib/data'
import { ArrowRight } from 'lucide-react'

export function FeaturedFragrances() {
  // Get 4 featured fragrances
  const featured = fragrances.slice(0, 4)

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <p className="text-sm uppercase tracking-widest text-primary mb-4">
              Vault Highlights
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Featured Fragrances
            </h2>
          </div>
          <Link
            href="/catalog"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mt-6 md:mt-0"
          >
            View All
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map((fragrance) => (
            <FragranceCard key={fragrance.id} fragrance={fragrance} />
          ))}
        </div>
      </div>
    </section>
  )
}
