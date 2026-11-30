import { Button } from 'antd';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Price } from '@/components/common/Price';
import { QuantityStepper } from '@/components/common/QuantityStepper';
import type { CartLine } from '@/types';
import { formatCategoryLabel } from '@/utils/category';
import { formatCurrency, roundCurrency } from '@/utils/format';
import { getMaxQuantity } from '@/utils/product';

import { ProductImage } from '../product/ProductImage';
import styles from './CartLineItem.module.css';

interface CartLineItemProps {
  item: CartLine;
  onQuantityChange: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartLineItem({
  item,
  onQuantityChange,
  onRemove,
}: CartLineItemProps) {
  const productPath = `/product/${item.id}`;
  const lineTotal = formatCurrency(roundCurrency(item.price * item.quantity));

  return (
    <article className={styles.item}>
      <Link
        to={productPath}
        className={styles.media}
        tabIndex={-1}
        aria-hidden="true"
      >
        <ProductImage
          src={item.thumbnail}
          alt={item.title}
          className={styles.image}
        />
      </Link>

      <div className={styles.details}>
        {item.category && (
          <span className={styles.category}>
            {formatCategoryLabel(item.category)}
          </span>
        )}
        <h2 className={styles.title}>
          <Link to={productPath}>{item.title}</Link>
        </h2>

        <div className={styles.meta}>
          <Price
            price={item.price}
            discountPercentage={item.discountPercentage}
            size="sm"
          />
          {item.stock !== undefined && item.stock > 0 && item.stock <= 10 && (
            <span className={styles.lowStock}>Only {item.stock} left</span>
          )}
        </div>

        <div className={styles.controls}>
          <QuantityStepper
            value={item.quantity}
            onChange={(quantity) => onQuantityChange(item.id, quantity)}
            max={getMaxQuantity(item.stock)}
            ariaLabel={`Quantity for ${item.title}`}
          />
          <Button
            type="text"
            danger
            size="small"
            className={styles.remove}
            icon={<Trash2 size={15} aria-hidden="true" />}
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.title} from cart`}
          >
            Remove
          </Button>
        </div>
      </div>

      <div className={styles.total}>
        <span className={styles.totalLabel}>Line total</span>
        <span className={styles.totalValue}>{lineTotal}</span>
      </div>
    </article>
  );
}
