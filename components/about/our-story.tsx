'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export function OurStory() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] rounded-sm overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80"
              alt="Artisan perfumery"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-sm uppercase tracking-widest text-primary mb-4">
              The Beginning
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8">
              A Journey Through Scent
            </h2>
            
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <p>
                Olfactory Vault began as a personal passion project. What started as a collection
                of carefully selected fragrances quickly evolved into something greater - a platform
                for sharing the transformative power of scent with fellow enthusiasts.
              </p>
              <p>
                We noticed a gap in the market: luxury fragrance experiences were often inaccessible,
                while enthusiast-grade information was scattered across forums and communities.
                We set out to bridge this divide.
              </p>
              <p>
                Today, Olfactory Vault stands as a curated destination where the worlds of luxury
                and fragrance enthusiasm converge. Every scent in our collection is hand-selected,
                researched, and presented with the depth it deserves.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
