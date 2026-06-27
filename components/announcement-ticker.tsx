'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

interface Announcement {
  id: string;
  text: string | React.ReactNode;
  active: boolean;
  displayOrder: number;
}

const ANNOUNCEMENTS: Announcement[] = [
  { id: '1', text: 'Free shipping on orders above Rs. 5,000', active: true, displayOrder: 1 },
  { id: '2', text: 'Delivery takes approximately 3–4 working days', active: true, displayOrder: 2 },
  { id: '3', text: 'Free fragrance sample with every order', active: true, displayOrder: 3 },
  {
    id: 'whatsapp',
    text: (
      <Link href="https://wa.me/923394015167" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-primary transition-colors">
        <MessageCircle className="w-4 h-4" />
        Order on WhatsApp
      </Link>
    ),
    active: true,
    displayOrder: 4,
  },
  { id: '4', text: '100% Authentic Fragrances', active: true, displayOrder: 5 },
];

export function AnnouncementTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeAnnouncements = ANNOUNCEMENTS.filter(a => a.active).sort((a, b) => a.displayOrder - b.displayOrder);

  useEffect(() => {
    if (activeAnnouncements.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeAnnouncements.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [activeAnnouncements.length]);

  if (activeAnnouncements.length === 0) return null;

  const current = activeAnnouncements[currentIndex];

  return (
    <div className="bg-secondary text-foreground border-b border-border">
      <div className="max-w-full mx-auto px-4 sm:px-6 py-2.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-center text-sm sm:text-base font-medium"
          >
            {current.id === 'whatsapp' ? (
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    '0 0 0 0 rgba(198, 169, 107, 0)',
                    '0 0 0 8px rgba(198, 169, 107, 0.1)',
                    '0 0 0 0 rgba(198, 169, 107, 0)',
                  ],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
                className="inline-block"
              >
                {current.text}
              </motion.div>
            ) : (
              current.text
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
