'use client'

import { motion } from 'framer-motion'

export function AboutHero() {
  return (
    <section className="w-full bg-background px-4 sm:px-6 py-12 sm:py-16 md:py-24 relative overflow-hidden border-b border-border">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-0 w-48 sm:w-72 md:w-96 h-48 sm:h-72 md:h-96 bg-accent/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 bg-accent/3 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4 sm:space-y-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xs sm:text-sm uppercase tracking-widest text-muted-foreground"
          >
            Our Story
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight"
          >
            Where Passion Meets
            <br />
            <span className="text-accent">Perfumery</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Olfactory Vault was born from a deep appreciation for the art of fragrance.
            We believe that every scent tells a story, and every bottle holds a memory waiting to be made.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
