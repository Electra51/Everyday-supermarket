import { Breadcrumb } from 'antd';
import { Link } from 'react-router-dom';

import styles from './Breadcrumbs.module.css';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <Breadcrumb
      className={styles.breadcrumb}
      items={items.map((item, index) => ({
        title:
          item.to && index < items.length - 1 ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            item.label
          ),
      }))}
    />
  );
}
