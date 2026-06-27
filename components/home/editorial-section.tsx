'use client'

import { motion } from 'framer-motion'
import { EditorialCard } from '@/components/editorial-card'
import { editorialStories } from '@/lib/data'

export function EditorialSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-widest text-primary mb-4">
            Stories Behind Scents
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            The Art of Fragrance
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dive deeper into the world of perfumery with our editorial explorations
            of craftsmanship, ingredients, and the stories that make each scent unique.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {editorialStories.map((story, index) => (
            <EditorialCard key={story.id} story={story} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
