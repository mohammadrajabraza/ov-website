'use client';

import { motion } from 'framer-motion';
import { TrustBadges } from './trust-badges';

export function TrustSection() {
  return (
    <section className="w-full bg-background px-4 sm:px-6 py-16 sm:py-24 border-y border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-8 sm:space-y-12"
        >
          <div className="text-center space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-foreground">
              Why Shop With Us
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the Olfactory Vault difference through authentic products and exceptional service
            </p>
          </div>

          <TrustBadges layout="grid" size="md" />
        </motion.div>
      </div>
    </section>
  );
}
