import { Button, Collapse, Drawer, Skeleton } from 'antd';
import { Link } from 'react-router-dom';

import { SUPPORT_EMAIL, SUPPORT_HOURS } from '@/constants/app';
import { useNavigationGroups } from '@/hooks/useNavigationGroups';
import { AntdTheme } from '@/theme/AntdTheme';
import { buildCategoryPath } from '@/utils/category';

import { Brand } from './Brand';
import styles from './MobileNav.module.css';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const { groups, isLoading, isError, refetch } = useNavigationGroups();

  return (
    <AntdTheme>
      <Drawer
        open={open}
        onClose={onClose}
        placement="left"
        size={330}
        title={<Brand onClick={onClose} />}
        className={styles.drawer}
      >
        <nav className={styles.nav} aria-label="Mobile navigation">
          <div className={styles.primaryLinks}>
            <Link to="/" onClick={onClose} className={styles.primaryLink}>
              Home
            </Link>
            <Link to="/products" onClick={onClose} className={styles.primaryLink}>
              All products
            </Link>
            <Link to="/cart" onClick={onClose} className={styles.primaryLink}>
              Your cart
            </Link>
          </div>

          <p className={styles.sectionLabel}>Browse categories</p>

          {isLoading && (
            <div className={styles.loading}>
              <Skeleton active paragraph={{ rows: 6 }} title={false} />
            </div>
          )}

          {isError && (
            <div className={styles.error}>
              <p>Categories could not be loaded.</p>
              <Button size="small" onClick={() => void refetch()}>
                Try again
              </Button>
            </div>
          )}

          {!isLoading && !isError && (
            <Collapse
              ghost
              size="small"
              className={styles.collapse}
              items={groups.map((group) => ({
                key: group.key,
                label: group.label,
                children: (
                  <ul className={styles.categoryList}>
                    {group.items.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={buildCategoryPath(item.slug)}
                          onClick={onClose}
                          className={styles.categoryLink}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
          )}
        </nav>

        <div className={styles.footer}>
          <p className={styles.sectionLabel}>Need a hand?</p>
          <a href={`mailto:${SUPPORT_EMAIL}`} className={styles.supportLink}>
            {SUPPORT_EMAIL}
          </a>
          <p className={styles.hours}>{SUPPORT_HOURS}</p>
        </div>
      </Drawer>
    </AntdTheme>
  );
}
