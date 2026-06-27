'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HomeHero() {
  return (
    <section className="relative w-full min-h-screen bg-background overflow-hidden pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-block"
        >
          <div className="text-xs sm:text-sm tracking-[0.2em] uppercase text-muted-foreground border border-border px-3 sm:px-4 py-2 rounded-full">
            Discover Fragrances
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light leading-tight text-foreground"
        >
          Fragrances Worth{' '}
          <span className="text-accent font-normal">Remembering</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          A curated collection of niche and designer fragrances. Decants from the world&apos;s most sought-after perfumes, delivered with elegance and authenticity.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center pt-4 sm:pt-8"
        >
          <Link
            href="/catalog"
            className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-accent text-accent-foreground font-medium rounded hover:bg-accent/90 transition-all duration-300 overflow-hidden inline-flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/about"
            className="px-6 sm:px-8 py-3 sm:py-4 border border-border text-foreground font-medium rounded hover:border-accent hover:bg-accent/5 transition-all duration-300 text-sm sm:text-base"
          >
            Our Story
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-3 gap-4 sm:gap-8 pt-12 sm:pt-16 border-t border-border"
        >
          {[
            { label: '50+', value: 'Fragrances' },
            { label: '15+', value: 'Brands' },
            { label: '100%', value: 'Authentic' },
          ].map((stat) => (
            <div key={stat.value} className="space-y-1">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-accent">
                {stat.label}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground uppercase tracking-wider">
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
