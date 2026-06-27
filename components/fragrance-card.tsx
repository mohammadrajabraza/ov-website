'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Fragrance } from '@/lib/data'

interface FragranceCardProps {
  fragrance: Fragrance
}

export function FragranceCard({ fragrance }: FragranceCardProps) {
  return (
    <Link href={`/fragrance/${fragrance.id}`} className="group block">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-card rounded-sm mb-4">
          <Image
            src={fragrance.image}
            alt={`${fragrance.name} by ${fragrance.brand}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-xs uppercase tracking-widest text-primary mb-2">Key Notes</p>
              <p className="text-sm text-foreground/80 leading-relaxed">
                {[...fragrance.notes.top, ...fragrance.notes.middle.slice(0, 1)].join(' / ')}
              </p>
              
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50">
                <div>
                  <p className="text-xs text-muted-foreground">Longevity</p>
                  <p className="text-sm text-foreground">{fragrance.longevity}/10</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Projection</p>
                  <p className="text-sm text-foreground capitalize">{fragrance.projection}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            {fragrance.brand}
          </p>
          <h3 className="font-serif text-lg text-foreground group-hover:text-primary transition-colors duration-300">
            {fragrance.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            ${fragrance.price}
          </p>
        </div>
      </motion.article>
    </Link>
  )
}
