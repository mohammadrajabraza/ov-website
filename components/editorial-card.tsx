'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface EditorialCardProps {
  story: {
    id: string
    title: string
    excerpt: string
    image: string
    category: string
  }
  index?: number
}

export function EditorialCard({ story, index = 0 }: EditorialCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/stories/${story.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-6">
          <Image
            src={story.image}
            alt={story.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <span className="text-xs uppercase tracking-widest text-primary">
              {story.category}
            </span>
          </div>
        </div>
        
        <h3 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
          {story.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {story.excerpt}
        </p>
        <span className="inline-flex items-center gap-2 text-sm text-primary">
          Read More
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.article>
  )
}
