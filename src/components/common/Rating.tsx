import { Star } from 'lucide-react';

import { formatRating } from '@/utils/format';
import { cn } from '@/utils/cn';

import styles from './Rating.module.css';

interface RatingProps {
  value: number;
  className?: string;
  showLabel?: boolean;
}

export function Rating({ value, className, showLabel = false }: RatingProps) {
  const label = formatRating(value);

  return (
    <span
      className={cn(styles.rating, className)}
      role="img"
      aria-label={`Rated ${label} out of 5`}
    >
      <Star
        size={14}
        fill="currentColor"
        strokeWidth={0}
        aria-hidden="true"
        focusable="false"
      />
      <span aria-hidden="true">{label}</span>
      {showLabel && <span className={styles.suffix}>out of 5</span>}
    </span>
  );
}
