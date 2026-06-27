'use client';

import { Star, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Review, ReviewStats } from '@/lib/types/reviews';
import { getRatingColor } from '@/lib/reviews-service';
import { motion } from 'framer-motion';

interface ReviewsSectionProps {
  reviews: Review[];
  stats: ReviewStats;
}

function RatingBar({ rating, count, total }: { rating: number; count: number; total: number }) {
  const percentage = (count / total) * 100;

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-muted-foreground w-8">{rating} ★</span>
      <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-xs text-muted-foreground w-12 text-right">{count}</span>
    </div>
  );
}

export function ReviewsSection({ reviews, stats }: ReviewsSectionProps) {
  return (
    <section className="w-full bg-background px-4 sm:px-6 py-12 sm:py-16 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
          {/* Rating Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 sm:space-y-8"
          >
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-foreground mb-4">
                Customer Reviews
              </h3>
              <div className="space-y-4">
                <div className="flex items-end gap-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.round(stats.averageRating)
                            ? 'fill-accent text-accent'
                            : 'text-border'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-serif text-lg font-semibold text-foreground">
                    {stats.averageRating.toFixed(1)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on {stats.totalReviews} verified purchases
                </p>
              </div>
            </div>

            {/* Rating Distribution */}
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((rating) => (
                <RatingBar
                  key={rating}
                  rating={rating}
                  count={stats.ratingDistribution[rating] || 0}
                  total={stats.totalReviews}
                />
              ))}
            </div>
          </motion.div>

          {/* Reviews List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-4 sm:space-y-6"
          >
            {reviews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
              </div>
            ) : (
              reviews.map((review, idx) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="border border-border rounded-lg p-4 sm:p-6 space-y-3 sm:space-y-4"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex gap-2 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'fill-accent text-accent'
                                : 'text-border'
                            }`}
                          />
                        ))}
                      </div>
                      <h4 className="font-semibold text-sm sm:text-base text-foreground">
                        {review.title}
                      </h4>
                    </div>
                    {review.verified && (
                      <span className="text-xs bg-secondary text-muted-foreground px-2 py-1 rounded flex-shrink-0">
                        Verified
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        {review.author}
                      </span>
                      <span className="text-xs text-border">•</span>
                      <span className="text-xs text-muted-foreground">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 gap-2 text-xs text-muted-foreground hover:text-accent"
                    >
                      <ThumbsUp className="h-3 w-3" />
                      {review.helpful}
                    </Button>
                  </div>
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
