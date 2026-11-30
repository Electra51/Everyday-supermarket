import type { ProductSummary } from '@/types';

import { ProductCard } from './ProductCard';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  products: readonly ProductSummary[];
  ariaLabel?: string;
  className?: string;
  eagerCount?: number;
}

export function ProductGrid({
  products,
  ariaLabel,
  className,
  eagerCount = 0,
}: ProductGridProps) {
  return (
    <div
      className={[styles.grid, className].filter(Boolean).join(' ')}
      aria-label={ariaLabel}
      role={ariaLabel ? 'list' : undefined}
    >
      {products.map((product, index) => (
        <div key={product.id} role={ariaLabel ? 'listitem' : undefined}>
          <ProductCard
            product={product}
            eager={index < eagerCount}
            priority={index < eagerCount}
          />
        </div>
      ))}
    </div>
  );
}
