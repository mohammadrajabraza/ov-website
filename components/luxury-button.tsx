'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface LuxuryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'default' | 'lg'
  children: React.ReactNode
}

export function LuxuryButton({
  variant = 'primary',
  size = 'default',
  children,
  className,
  ...props
}: LuxuryButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 overflow-hidden transition-all duration-500',
        'font-sans text-sm uppercase tracking-widest',
        {
          // Primary
          'bg-primary text-primary-foreground hover:bg-primary/90': variant === 'primary',
          // Secondary
          'bg-transparent border border-primary text-primary hover:bg-primary/10': variant === 'secondary',
          // Ghost
          'bg-transparent text-foreground hover:text-primary': variant === 'ghost',
          // Sizes
          'px-8 py-4': size === 'default',
          'px-12 py-5': size === 'lg',
        },
        className
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Shine effect */}
      {variant === 'primary' && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-1000" />
      )}
    </motion.button>
  )
}
