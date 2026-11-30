import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useAddToCart } from '@/hooks/useAddToCart';
import type { ProductSummary } from '@/types';
import { formatCategoryLabel } from '@/utils/category';

import { Price } from '../common/Price';
import { Rating } from '../common/Rating';
import { ProductImage } from './ProductImage';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: ProductSummary;
  eager?: boolean;
  priority?: boolean;
}

export function ProductCard({
  product,
  eager = false,
  priority = false,
}: ProductCardProps) {
  const { add, isAdding } = useAddToCart();
  const productPath = `/product/${product.id}`;
  const outOfStock = product.stock !== undefined && product.stock <= 0;
  const adding = isAdding(product.id);
  const discount = Math.round(product.discountPercentage);

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Link
          to={productPath}
          className={styles.mediaLink}
          tabIndex={-1}
          aria-hidden="true"
        >
          <ProductImage
            src={product.thumbnail}
            alt={product.title}
            className={styles.image}
            eager={eager}
            fetchPriority={priority ? 'high' : 'auto'}
          />
        </Link>
        {discount > 0 && (
          <span className={styles.badge} aria-label={`${discount}% off`}>
            −{discount}%
          </span>
        )}
        {outOfStock && <span className={styles.soldOut}>Sold out</span>}
      </div>

      <div className={styles.body}>
        <span className={styles.category}>{formatCategoryLabel(product.category)}</span>

        <h3 className={styles.title}>
          <Link to={productPath}>{product.title}</Link>
        </h3>

        <div className={styles.meta}>
          <Rating value={product.rating} />
          {product.brand && <span className={styles.brand}>{product.brand}</span>}
        </div>

        <div className={styles.footer}>
          <Price
            price={product.price}
            discountPercentage={product.discountPercentage}
            size="sm"
          />
          <button
            type="button"
            className={styles.addButton}
            disabled={outOfStock || adding}
            onClick={() => {
              void add(product);
            }}
            aria-label={
              outOfStock ? `${product.title} is sold out` : `Add ${product.title} to cart`
            }
            aria-busy={adding}
          >
            {adding ? (
              <span className={styles.spinner} aria-hidden="true" />
            ) : (
              <ShoppingBag size={15} aria-hidden="true" />
            )}
            <span>{outOfStock ? 'Sold out' : adding ? 'Adding' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
