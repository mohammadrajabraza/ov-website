'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export function DevelopmentNotice() {
  const config = {
    enabled: true,
    message: "Website is currently under development. You can still place your orders on WhatsApp.",
    ctaText: "Order on WhatsApp",
    ctaUrl: "https://wa.me/923394015167"
  };

  if (!config.enabled) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="sticky top-0 z-50 w-full bg-accent text-primary-foreground"
    >
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-4 sm:px-6 py-3 sm:py-3 text-sm sm:text-base">
        <span className="flex items-center gap-2 whitespace-nowrap">
          <span>🚧</span>
          <span className="hidden sm:inline">{config.message}</span>
          <span className="sm:hidden">Website under development</span>
        </span>
        <Link
          href={config.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-primary-foreground text-accent font-medium rounded hover:opacity-90 transition-opacity whitespace-nowrap text-sm sm:text-base"
        >
          {config.ctaText}
        </Link>
      </div>
    </motion.div>
  );
}
