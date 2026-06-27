'use client'

import { motion } from 'framer-motion'
import { Lock, KeyRound, Vault } from 'lucide-react'

export function VaultConcept() {
  return (
    <section id="vault" className="py-24 bg-card relative overflow-hidden">
      {/* Decorative Vault Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-primary rounded-full" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 border border-primary rounded-full" />
        <div className="absolute top-1/2 right-1/3 w-24 h-24 border border-primary rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-primary/10 flex items-center justify-center">
              <Vault className="w-10 h-10 text-primary" />
            </div>
            <p className="text-sm uppercase tracking-widest text-primary mb-4">
              The Vault Concept
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
              Fragrances as Treasures
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          >
            <div className="bg-background border border-border rounded-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <Lock className="w-6 h-6 text-primary" />
                <h3 className="font-serif text-xl text-foreground">Protected & Precious</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Like treasures stored in a vault, the fragrances we curate are rare, precious,
                and worthy of protection. Each one has been carefully authenticated and
                preserved to ensure you receive only genuine, quality products.
              </p>
            </div>

            <div className="bg-background border border-border rounded-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <KeyRound className="w-6 h-6 text-primary" />
                <h3 className="font-serif text-xl text-foreground">Revealed & Shared</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                A vault is not just for storage - it is meant to be opened and explored.
                We unlock the world of niche and luxury fragrance for enthusiasts at every
                level, making exceptional scents accessible and understandable.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <p className="text-lg text-foreground/80 leading-relaxed max-w-2xl mx-auto">
              The vault metaphor extends beyond our name. It represents our commitment to
              preserving the artistry of perfumery while democratizing access to
              exceptional fragrances and the knowledge that elevates the experience.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
