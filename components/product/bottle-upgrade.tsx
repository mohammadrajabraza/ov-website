'use client';

import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

interface BottleUpgradeProps {
  selectedSize: string;
  bottleType: 'standard' | 'premium';
  onBottleTypeChange: (type: 'standard' | 'premium') => void;
  basePrice: number;
}

const PREMIUM_BOTTLE_PRICE = 100;
const ELIGIBLE_SIZES = ['5ml', '10ml'];

export function BottleUpgrade({
  selectedSize,
  bottleType,
  onBottleTypeChange,
  basePrice,
}: BottleUpgradeProps) {
  const isEligible = ELIGIBLE_SIZES.includes(selectedSize);

  if (!isEligible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-3 sm:space-y-4 p-4 sm:p-5 bg-secondary rounded-lg border border-border"
    >
      <h3 className="text-base sm:text-lg font-serif text-foreground flex items-center gap-2">
        <Zap className="h-4 sm:h-5 w-4 sm:w-5 text-accent" />
        Premium Bottle Upgrade
      </h3>

      <div className="space-y-2 sm:space-y-3">
        {/* Standard Bottle */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onBottleTypeChange('standard')}
          className={`w-full p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 text-left ${
            bottleType === 'standard'
              ? 'border-accent bg-accent/5'
              : 'border-border bg-background hover:border-accent/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm sm:text-base text-foreground">
                Standard Bottle
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">Included</p>
            </div>
            <p className="font-semibold text-foreground">Rs. {basePrice}</p>
          </div>
        </motion.button>

        {/* Premium Bottle */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onBottleTypeChange('premium')}
          className={`w-full p-3 sm:p-4 rounded-lg border-2 transition-all duration-300 text-left ${
            bottleType === 'premium'
              ? 'border-accent bg-accent/5'
              : 'border-border bg-background hover:border-accent/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm sm:text-base text-foreground">
                Premium Bottle
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Elegant glass with custom cap
              </p>
            </div>
            <p className="font-semibold text-accent">
              +Rs. {PREMIUM_BOTTLE_PRICE}
            </p>
          </div>
        </motion.button>
      </div>

      <p className="text-xs sm:text-sm text-muted-foreground italic">
        Total: Rs. {basePrice + (bottleType === 'premium' ? PREMIUM_BOTTLE_PRICE : 0)}
      </p>
    </motion.div>
  );
}
