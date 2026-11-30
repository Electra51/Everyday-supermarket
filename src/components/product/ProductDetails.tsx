import { Button, Rate, Tag } from 'antd';
import { RotateCcw, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { useState } from 'react';

import { useAddToCart } from '@/hooks/useAddToCart';
import type { Product } from '@/types';
import { formatCategoryLabel, buildCategoryPath } from '@/utils/category';
import { cn } from '@/utils/cn';
import { formatRating } from '@/utils/format';
import {
  getMaxQuantity,
  getStockStatus,
  type StockTone,
} from '@/utils/product';
import { Link } from 'react-router-dom';

import { Price } from '../common/Price';
import { QuantityStepper } from '../common/QuantityStepper';
import { ProductImage } from './ProductImage';
import styles from './ProductDetails.module.css';

interface ProductDetailsProps {
  product: Product;
}

const STOCK_CLASS: Readonly<Record<StockTone, string | undefined>> = {
  'in-stock': styles.stockInStock,
  'low-stock': styles.stockLowStock,
  'out-of-stock': styles.stockOutOfStock,
};

export function ProductDetails({ product }: ProductDetailsProps) {
  const { add, isAdding } = useAddToCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const images = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [product.thumbnail];
  const selectedImage = images[selectedImageIndex] ?? product.thumbnail;
  const maxQuantity = getMaxQuantity(product.stock);
  const outOfStock = product.stock !== undefined && product.stock <= 0;
  const stockStatus = getStockStatus(product.stock);
  const discount = Math.round(product.discountPercentage);

  return (
    <div className={cn('container', styles.layout)}>
      <div className={styles.gallery}>
        <div className={styles.mainImageWrap}>
          <ProductImage
            src={selectedImage}
            alt={product.title}
            className={styles.mainImage}
            eager
            fetchPriority="high"
          />
        </div>

        {images.length > 1 && (
          <div className={styles.thumbs} aria-label="Product images">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                className={cn(
                  styles.thumb,
                  index === selectedImageIndex && styles.thumbActive,
                )}
                aria-label={`View image ${index + 1} of ${images.length}`}
                aria-pressed={index === selectedImageIndex}
                onClick={() => setSelectedImageIndex(index)}
              >
                <ProductImage src={image} alt="" className={styles.thumbImage} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={styles.info}>
        <Link
          to={buildCategoryPath(product.category)}
          className={styles.categoryLink}
        >
          {formatCategoryLabel(product.category)}
        </Link>

        <h1 className={styles.title}>{product.title}</h1>

        <div className={styles.ratingRow}>
          <Rate
            disabled
            allowHalf
            value={product.rating}
            className={styles.rate}
          />
          <span>
            {formatRating(product.rating)} out of 5
          </span>
          {product.brand && <span className={styles.brand}>{product.brand}</span>}
        </div>

        <div className={styles.priceRow}>
          <Price
            price={product.price}
            discountPercentage={product.discountPercentage}
            size="lg"
          />
          {discount > 0 && (
            <Tag className={styles.discountTag}>{discount}% off</Tag>
          )}
        </div>

        {product.description && (
          <p className={styles.description}>{product.description}</p>
        )}

        {stockStatus && (
          <div className={styles.stockRow}>
            <Tag
              className={cn(styles.stockTag, STOCK_CLASS[stockStatus.tone])}
            >
              {stockStatus.label}
            </Tag>
          </div>
        )}

        <div className={styles.purchase}>
          <QuantityStepper
            value={quantity}
            onChange={(next) =>
              setQuantity(Math.min(Math.max(1, next), maxQuantity))
            }
            max={maxQuantity}
            disabled={outOfStock}
            ariaLabel="Product quantity"
          />

          <Button
            type="primary"
            size="large"
            className={styles.addButton}
            disabled={outOfStock}
            loading={isAdding(product.id)}
            icon={<ShoppingBag size={17} aria-hidden="true" />}
            onClick={() => {
              void add(product, quantity);
            }}
          >
            {outOfStock ? 'Out of stock' : 'Add to cart'}
          </Button>
        </div>

        <ul className={styles.metaList}>
          {product.shippingInformation && (
            <li className={styles.metaItem}>
              <Truck size={17} aria-hidden="true" />
              <div>
                <strong>Shipping</strong>
                <span>{product.shippingInformation}</span>
              </div>
            </li>
          )}
          {product.warrantyInformation && (
            <li className={styles.metaItem}>
              <ShieldCheck size={17} aria-hidden="true" />
              <div>
                <strong>Warranty</strong>
                <span>{product.warrantyInformation}</span>
              </div>
            </li>
          )}
          {product.returnPolicy && (
            <li className={styles.metaItem}>
              <RotateCcw size={17} aria-hidden="true" />
              <div>
                <strong>Returns</strong>
                <span>{product.returnPolicy}</span>
              </div>
            </li>
          )}
        </ul>

        {product.sku && <p className={styles.sku}>SKU: {product.sku}</p>}
      </div>
    </div>
  );
}
