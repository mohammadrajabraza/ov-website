'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Truck, Lock, Headphones } from 'lucide-react';

interface TrustBadgesProps {
  layout?: 'grid' | 'list';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const TRUST_ITEMS = [
  {
    icon: CheckCircle,
    title: '100% Authentic Fragrances',
    description: 'Guaranteed genuine products from trusted sources',
  },
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    description: 'Fast and secure shipping across Pakistan',
  },
  {
    icon: Lock,
    title: 'Premium Leak-Tested Packaging',
    description: 'Carefully hand-decanted and professionally packaged',
  },
  {
    icon: Headphones,
    title: 'Responsive WhatsApp Support',
    description: 'Quick assistance for all your fragrance queries',
  },
];

export function TrustBadges({ layout = 'grid', size = 'md', className = '' }: TrustBadgesProps) {
  const containerClass =
    layout === 'grid'
      ? `grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 ${className}`
      : `space-y-3 sm:space-y-4 ${className}`;

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const titleSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div className={containerClass}>
      {TRUST_ITEMS.map((item, idx) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="flex gap-3 sm:gap-4"
          >
            <div className="flex-shrink-0 pt-1">
              <Icon className={`${iconSizes[size]} text-accent`} />
            </div>
            <div className="flex-1">
              <p className={`font-semibold text-foreground ${titleSizes[size]}`}>
                {item.title}
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
