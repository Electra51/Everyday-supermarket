import { formatCurrency } from '@/utils/format';
import { cn } from '@/utils/cn';
import { getOriginalPrice } from '@/utils/product';

import styles from './Price.module.css';

interface PriceProps {
  price: number;
  discountPercentage?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Price({
  price,
  discountPercentage,
  size = 'md',
  className,
}: PriceProps) {
  const originalPrice = getOriginalPrice(price, discountPercentage);

  return (
    <span className={cn(styles.price, styles[size], className)}>
      <span className={styles.now}>{formatCurrency(price)}</span>
      {originalPrice !== undefined && (
        <span className={styles.was}>
          <span className="sr-only">Original price </span>
          <s>{formatCurrency(originalPrice)}</s>
        </span>
      )}
    </span>
  );
}
