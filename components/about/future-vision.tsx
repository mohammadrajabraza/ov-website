'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { LuxuryButton } from '@/components/luxury-button'
import { ArrowRight } from 'lucide-react'

export function FutureVision() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-card to-background" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-4">
            Looking Ahead
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-8 leading-tight">
            From Curators to
            <br />
            <span className="text-primary">Creators</span>
          </h2>

          <div className="space-y-6 text-foreground/80 leading-relaxed mb-12">
            <p className="text-lg">
              Our vision extends beyond curation. Olfactory Vault aspires to evolve into
              a full-fledged fragrance house - creating original compositions that embody
              our philosophy and passion.
            </p>
            <p>
              We envision a future where we collaborate with master perfumers to craft
              exclusive scents that tell new stories. Fragrances born from the deep
              understanding we have cultivated through years of exploration and education.
            </p>
            <p>
              Until then, we remain dedicated to being the bridge between exceptional
              fragrances and the people who will cherish them. Join us on this journey.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/catalog">
              <LuxuryButton size="lg">
                Explore the Collection
              </LuxuryButton>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Return Home
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
