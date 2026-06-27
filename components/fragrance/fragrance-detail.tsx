'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Fragrance } from '@/lib/data'
import { ScentPyramid } from '@/components/scent-pyramid'
import { PerformanceMeters } from '@/components/performance-meters'
import { LuxuryButton } from '@/components/luxury-button'
import { ArrowLeft, Clock, Sparkles, Calendar } from 'lucide-react'

interface FragranceDetailProps {
  fragrance: Fragrance
}

export function FragranceDetail({ fragrance }: FragranceDetailProps) {
  return (
    <section className="pt-28 pb-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </Link>
        </motion.div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-24">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[3/4] overflow-hidden rounded-sm bg-card group"
          >
            <Image
              src={fragrance.image}
              alt={`${fragrance.name} by ${fragrance.brand}`}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-sm uppercase tracking-widest text-primary mb-2">
                {fragrance.brand}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
                {fragrance.name}
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                {fragrance.category}
              </p>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-border">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    {fragrance.longevity}+ hours
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground capitalize">
                    {fragrance.projection} projection
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    {fragrance.seasonality.join(', ')}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-foreground/80 leading-relaxed mb-8">
                {fragrance.description}
              </p>

              {/* Price & CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
                    Price
                  </p>
                  <p className="font-serif text-3xl text-foreground">
                    ${fragrance.price}
                  </p>
                </div>
                <LuxuryButton size="lg" className="w-full sm:w-auto">
                  Add to Collection
                </LuxuryButton>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scent Pyramid & Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <ScentPyramid notes={fragrance.notes} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <PerformanceMeters fragrance={fragrance} />
          </motion.div>
        </div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-24"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-border" />
            <h2 className="font-serif text-lg tracking-wide text-foreground">The Story</h2>
            <div className="flex-1 h-px bg-border" />
          </div>
          <p className="text-lg text-foreground/80 leading-relaxed text-center">
            {fragrance.story}
          </p>
        </motion.div>

        {/* When to Wear */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-card border border-border rounded-sm p-8 md:p-12"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-serif text-2xl text-foreground mb-6">
              When to Wear
            </h3>
            <p className="text-foreground/80 leading-relaxed">
              {fragrance.whenToWear}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
