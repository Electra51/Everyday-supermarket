import { Button } from 'antd';
import { Link } from 'react-router-dom';

import { buildCategoryPath, formatCategoryLabel } from '@/utils/category';
import { cn } from '@/utils/cn';

import styles from './CategoryFilter.module.css';

interface CategoryFilterProps {
  categories: readonly string[];
  activeSlug?: string;
  allActive: boolean;
  onNavigate?: () => void;
  isLoading?: boolean;
  isError?: boolean;
  isRetrying?: boolean;
  onRetry?: () => void;
  scrollable?: boolean;
}

export function CategoryFilter({
  categories,
  activeSlug,
  allActive,
  onNavigate,
  isLoading = false,
  isError = false,
  isRetrying = false,
  onRetry,
  scrollable = true,
}: CategoryFilterProps) {
  return (
    <nav className={styles.nav} aria-label="Filter by category">
      <h2 className={styles.heading}>Categories</h2>

      {isLoading && (
        <div className={styles.skeleton} aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index} className={styles.skeletonLine} />
          ))}
        </div>
      )}

      {isError && (
        <div className={styles.error} role="alert">
          <p>Categories are unavailable.</p>
          {onRetry && (
            <Button size="small" loading={isRetrying} onClick={onRetry}>
              Retry
            </Button>
          )}
        </div>
      )}

      {!isLoading && (
        <ul className={cn(styles.list, scrollable && styles.listScrollable)}>
          <li>
            <Link
              to="/products"
              onClick={onNavigate}
              className={cn(styles.link, allActive && styles.active)}
              aria-current={allActive ? 'page' : undefined}
            >
              All products
            </Link>
          </li>
          {categories.map((slug) => {
            const isActive = slug === activeSlug;

            return (
              <li key={slug}>
                <Link
                  to={buildCategoryPath(slug)}
                  onClick={onNavigate}
                  className={cn(styles.link, isActive && styles.active)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {formatCategoryLabel(slug)}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
}
