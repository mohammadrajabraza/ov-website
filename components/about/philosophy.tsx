'use client'

import { motion } from 'framer-motion'
import { Eye, Heart, Gem } from 'lucide-react'

const principles = [
  {
    icon: Eye,
    title: 'Curation Over Quantity',
    description: 'We believe in quality over volume. Every fragrance in our vault has earned its place through exceptional craftsmanship, unique character, and the ability to create lasting impressions.',
  },
  {
    icon: Heart,
    title: 'Passion as Foundation',
    description: 'Our team consists of genuine fragrance enthusiasts. We smell, analyze, and fall in love with each scent before it enters our collection. This passion infuses everything we do.',
  },
  {
    icon: Gem,
    title: 'Transparency & Education',
    description: 'We provide deep, honest insights into every fragrance - from note breakdowns to realistic performance expectations. Knowledge empowers better choices.',
  },
]

export function Philosophy() {
  return (
    <section id="philosophy" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-4">
            Our Philosophy
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
            Principles That Guide Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Three core values shape how we approach fragrance curation
            and the experience we create for our community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-card border border-border rounded-sm p-8 text-center hover:border-primary/30 transition-colors duration-500"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <principle.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-4">
                {principle.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
