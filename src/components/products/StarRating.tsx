import { Star, StarHalf } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  rating: number;
  className?: string;
  starSize?: number;
};

export default function StarRating({ rating, className, starSize = 16 }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;

  return (
    <div className={cn('flex items-center gap-0.5 text-accent', className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} fill="currentColor" size={starSize} />
      ))}
      {halfStar === 1 && <StarHalf key="half" fill="currentColor" size={starSize} />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} size={starSize} />
      ))}
    </div>
  );
}
