'use client';

import { motion } from 'framer-motion';

export function CatalogHero() {
  return (
    <section className="w-full bg-background px-4 sm:px-6 py-12 sm:py-16 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-2 sm:space-y-3"
        >
          <p className="text-xs sm:text-sm uppercase tracking-widest text-muted-foreground">
            The Collection
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-foreground">
            Explore the Vault
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
            Browse our carefully curated selection of extraordinary fragrances. Each bottle tells a story, each scent creates a memory.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
