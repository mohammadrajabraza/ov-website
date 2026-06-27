import mockReviewsData from './mock-reviews.json';
import mockData from './mock-products.json';
import { Review, ReviewStats } from './types/reviews';

export async function getProductReviews(slugOrId: string): Promise<Review[]> {
  // First try direct lookup by ID
  let reviews = mockReviewsData.reviews[slugOrId as keyof typeof mockReviewsData.reviews];
  
  // If not found, find by product ID from slug
  if (!reviews) {
    const product = mockData.products.find(p => p.slug === slugOrId);
    if (product) {
      reviews = mockReviewsData.reviews[product.id as keyof typeof mockReviewsData.reviews];
    }
  }
  
  reviews = reviews || [];
  return reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getReviewStats(slugOrId: string): Promise<ReviewStats> {
  // First try direct lookup by ID
  let stats = mockReviewsData.stats[slugOrId as keyof typeof mockReviewsData.stats];
  
  // If not found, find by product ID from slug
  if (!stats) {
    const product = mockData.products.find(p => p.slug === slugOrId);
    if (product) {
      stats = mockReviewsData.stats[product.id as keyof typeof mockReviewsData.stats];
    }
  }
  
  return stats || {
    averageRating: 0,
    totalReviews: 0,
    ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
  };
}

export function getRatingColor(rating: number): string {
  if (rating >= 4.5) return '#C6A96B';
  if (rating >= 3.5) return '#D4B896';
  if (rating >= 2.5) return '#E8DDD3';
  return '#8B8B8B';
}
