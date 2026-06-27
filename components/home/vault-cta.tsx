'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { LuxuryButton } from '@/components/luxury-button'

export function VaultCTA() {
  return (
    <section className="py-32 bg-card relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-20 h-20 mx-auto mb-8 rounded-full bg-primary/10 flex items-center justify-center"
          >
            <span className="font-serif text-primary text-3xl font-semibold">OV</span>
          </motion.div>

          <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6 leading-tight">
            Begin Your
            <br />
            <span className="text-primary">Olfactory Journey</span>
          </h2>

          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            Every fragrance in our vault has been carefully selected for its uniqueness,
            quality, and the story it tells. Step inside and discover scents that
            will become part of your personal narrative.
          </p>

          <Link href="/catalog">
            <LuxuryButton size="lg">
              Enter the Vault
            </LuxuryButton>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
