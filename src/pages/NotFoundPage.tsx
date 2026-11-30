import { LinkButton } from '@/components/common/LinkButton';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AntdTheme } from '@/theme/AntdTheme';
import { cn } from '@/utils/cn';

import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <AntdTheme>
      <section className={styles.page}>
        <div className={cn('container', styles.inner)}>
          <span className={styles.code} aria-hidden="true">
            404
          </span>
          <h1 className={styles.title}>This aisle doesn&apos;t exist.</h1>
          <p className={styles.text}>
            The page you&apos;re looking for has moved, or was never here. Let&apos;s get
            you back to the shelves.
          </p>
          <div className={styles.actions}>
            <LinkButton to="/" type="primary" size="large">
              Back to home
            </LinkButton>
            <LinkButton to="/products" size="large">
              Browse products
            </LinkButton>
          </div>
        </div>
      </section>
    </AntdTheme>
  );
}
