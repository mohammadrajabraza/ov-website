'use client'

import { motion } from 'framer-motion'

interface ScentPyramidProps {
  notes: {
    top: string[]
    middle: string[]
    base: string[]
  }
}

export function ScentPyramid({ notes }: ScentPyramidProps) {
  const levels = [
    { label: 'Top Notes', notes: notes.top, description: 'First impression, 15-30 min' },
    { label: 'Heart Notes', notes: notes.middle, description: 'Character, 2-4 hours' },
    { label: 'Base Notes', notes: notes.base, description: 'Foundation, 4+ hours' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-border" />
        <h3 className="font-serif text-lg tracking-wide text-foreground">Scent Pyramid</h3>
        <div className="flex-1 h-px bg-border" />
      </div>

      <div className="relative">
        {/* Pyramid Visual */}
        <div className="flex flex-col items-center gap-6">
          {levels.map((level, index) => (
            <motion.div
              key={level.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="w-full"
              style={{ maxWidth: `${100 - index * 15}%` }}
            >
              <div className="bg-card border border-border rounded-sm p-6 text-center">
                <p className="text-xs uppercase tracking-widest text-primary mb-1">
                  {level.label}
                </p>
                <p className="text-xs text-muted-foreground mb-3">
                  {level.description}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {level.notes.map((note) => (
                    <span
                      key={note}
                      className="px-3 py-1.5 bg-secondary text-sm text-secondary-foreground rounded-full"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Connecting Lines */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M50 0 L80 50 L65 100 L35 100 L20 50 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.2"
              className="text-border opacity-50"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
