import styles from './ProductGrid.module.css';
import skeletonStyles from './ProductGridSkeleton.module.css';

interface ProductGridSkeletonProps {
  count?: number;
}

export function ProductGridSkeleton({ count = 8 }: ProductGridSkeletonProps) {
  return (
    <div className={styles.grid} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div className={skeletonStyles.card} key={index}>
          <div className={skeletonStyles.media} />
          <div className={skeletonStyles.body}>
            <div className={skeletonStyles.lineShort} />
            <div className={skeletonStyles.line} />
            <div className={skeletonStyles.lineMedium} />
            <div className={skeletonStyles.footer}>
              <div className={skeletonStyles.price} />
              <div className={skeletonStyles.button} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
