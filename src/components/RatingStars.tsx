import { Star } from 'lucide-react';

const RatingStars = ({ rating, size = 14 }: { rating: number; size?: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map(i => (
      <Star
        key={i}
        className={`${i <= rating ? 'text-warning fill-warning' : 'text-muted'}`}
        style={{ width: size, height: size }}
      />
    ))}
  </div>
);

export default RatingStars;
