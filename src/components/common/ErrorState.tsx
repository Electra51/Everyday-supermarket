import { AlertCircle, RefreshCw } from 'lucide-react';

import { cn } from '@/utils/cn';

import styles from './Feedback.module.css';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  className?: string;
}

export function ErrorState({
  title = "We couldn't load this page",
  description = 'Something went wrong while fetching products. Please try again.',
  onRetry,
  isRetrying = false,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn(styles.feedback, className)} role="alert">
      <span className={cn(styles.iconWrap, styles.errorIcon)}>
        <AlertCircle size={24} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
      {onRetry && (
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.retryButton}
            onClick={onRetry}
            disabled={isRetrying}
            aria-busy={isRetrying}
          >
            {isRetrying ? (
              <span className={styles.retrySpinner} aria-hidden="true" />
            ) : (
              <RefreshCw size={15} aria-hidden="true" />
            )}
            {isRetrying ? 'Trying again…' : 'Try again'}
          </button>
        </div>
      )}
    </div>
  );
}
