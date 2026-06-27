'use client'

import { motion } from 'framer-motion'
import type { Fragrance } from '@/lib/data'

interface PerformanceMetersProps {
  fragrance: Fragrance
}

export function PerformanceMeters({ fragrance }: PerformanceMetersProps) {
  const projectionScale = {
    intimate: 25,
    moderate: 50,
    strong: 75,
    beast: 100,
  }

  const projectionLabels = ['Intimate', 'Moderate', 'Strong', 'Beast Mode']

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-border" />
        <h3 className="font-serif text-lg tracking-wide text-foreground">Performance</h3>
        <div className="flex-1 h-px bg-border" />
      </div>

      <div className="space-y-6">
        {/* Longevity */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Longevity</span>
            <span className="text-sm text-foreground">{fragrance.longevity}+ hours</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${fragrance.longevity * 10}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-primary rounded-full"
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>1h</span>
            <span>5h</span>
            <span>10h+</span>
          </div>
        </div>

        {/* Projection */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Projection</span>
            <span className="text-sm text-foreground capitalize">{fragrance.projection}</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${projectionScale[fragrance.projection]}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              className="h-full bg-primary rounded-full"
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            {projectionLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </div>

        {/* Seasonality */}
        <div className="space-y-3">
          <span className="text-sm text-muted-foreground block">Best Seasons</span>
          <div className="flex flex-wrap gap-2">
            {['Spring', 'Summer', 'Fall', 'Winter'].map((season) => (
              <span
                key={season}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                  fragrance.seasonality.includes(season)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground'
                }`}
              >
                {season}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
