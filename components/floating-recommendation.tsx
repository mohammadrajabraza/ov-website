'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { generateWhatsAppRecommendationMessage } from '@/lib/utils/order-message';
import { toast } from 'sonner';

export function FloatingRecommendation() {
  const [isOpen, setIsOpen] = useState(false);
  const [budget, setBudget] = useState('');
  const [occasion, setOccasion] = useState('');
  const [preference, setPreference] = useState('');

  const handleSendRecommendation = () => {
    if (!budget || !occasion || !preference) {
      toast.error('Please fill in all fields');
      return;
    }

    const baseMessage = generateWhatsAppRecommendationMessage();
    const customMessage = baseMessage
      .replace('Rs. _____', `Rs. ${budget}`)
      .replace('for ______', `for ${occasion}`)
      .replace('______ style', `${preference} style`);

    const encodedMessage = encodeURIComponent(customMessage);
    const whatsappUrl = `https://wa.me/923394015167?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    setIsOpen(false);
    setBudget('');
    setOccasion('');
    setPreference('');
    toast.success('Opening WhatsApp. Share your preferences with us!');
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatType: 'loop',
        }}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 sm:w-16 sm:h-16 bg-accent hover:bg-accent/90 text-primary-foreground rounded-full flex items-center justify-center shadow-lg"
        aria-label="Get fragrance recommendation"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed bottom-24 right-8 z-40 w-80 sm:w-96 bg-background border border-border rounded-lg shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-accent text-primary-foreground p-4 sm:p-5 flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold">Get a Recommendation</h3>
                <p className="text-xs text-primary-foreground/80">
                  Tell us your preferences and we'll suggest the perfect fragrance
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-primary-foreground/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-5 space-y-4">
              {/* Budget */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  What's your budget?
                </label>
                <input
                  type="text"
                  placeholder="e.g., 2000-5000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              {/* Occasion */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  What's the occasion?
                </label>
                <input
                  type="text"
                  placeholder="e.g., daily wear, special events"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              {/* Preference */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground">
                  Your scent preference
                </label>
                <input
                  type="text"
                  placeholder="e.g., fresh, woody, sweet"
                  value={preference}
                  onChange={(e) => setPreference(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              {/* Button */}
              <button
                onClick={handleSendRecommendation}
                className="w-full bg-accent hover:bg-accent/90 text-primary-foreground font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors text-sm"
              >
                <Send className="w-4 h-4" />
                Get Recommendation
              </button>

              <p className="text-xs text-center text-muted-foreground">
                We'll reply on WhatsApp within a few hours
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
