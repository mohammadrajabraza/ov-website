'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { categories } from '@/lib/data'
import { Droplet, TreePine, Sparkles, Flower2, Crown } from 'lucide-react'

const categoryIcons: Record<string, typeof Droplet> = {
  fresh: Droplet,
  woody: TreePine,
  oriental: Sparkles,
  floral: Flower2,
  niche: Crown,
}

export function CategorySelector() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Explore by Scent Family
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Navigate our vault through the language of scent. Each family tells a different story.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const Icon = categoryIcons[category.slug] || Droplet
            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="group block p-6 md:p-8 bg-background border border-border rounded-sm hover:border-primary/50 transition-all duration-500 text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 hidden md:block">
                    {category.description}
                  </p>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
