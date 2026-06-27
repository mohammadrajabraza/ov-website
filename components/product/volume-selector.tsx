'use client';

import { motion } from 'framer-motion';
import { SizeOption } from '@/lib/types';

interface VolumeSelectorProps {
  sizes: Record<string, SizeOption>;
  selectedSize: string;
  onSizeChange: (size: string) => void;
  disabled?: boolean;
}

export function VolumeSelector({
  sizes,
  selectedSize,
  onSizeChange,
  disabled = false,
}: VolumeSelectorProps) {
  const sortedSizes = Object.entries(sizes).sort((a, b) => {
    const aVal = parseInt(a[0]);
    const bVal = parseInt(b[0]);
    return aVal - bVal;
  });

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex items-baseline justify-between">
        <h3 className="text-base sm:text-lg font-serif text-foreground">Select Size</h3>
        <span className="text-sm text-muted-foreground">Rs. {sizes[selectedSize]?.price}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
        {sortedSizes.map(([volume, size]) => (
          <motion.button
            key={volume}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSizeChange(volume)}
            disabled={disabled}
            className={`p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 ${
              selectedSize === volume
                ? 'border-accent bg-accent/5'
                : 'border-border bg-card hover:border-accent/50'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <div className="text-center">
              <div className="font-serif text-sm sm:text-base font-semibold text-foreground">
                {volume}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                ≈{size.sprays} sprays
              </div>
              <div className="font-semibold text-accent text-xs sm:text-sm mt-2">
                Rs. {size.price}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
