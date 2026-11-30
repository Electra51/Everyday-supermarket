import { Link } from 'react-router-dom';

import logo from '@/assets/family-supermarket-logo.webp';
import {
  BRAND_DESCRIPTION,
  BRAND_NAME,
  DATA_SOURCE_URL,
  SUPPORT_EMAIL,
  SUPPORT_HOURS,
} from '@/constants/app';
import { cn } from '@/utils/cn';

import styles from './Footer.module.css';

const SHOP_LINKS = [
  { label: 'All products', to: '/products' },
  { label: "Men's shirts", to: '/category/mens-shirts' },
  { label: "Women's dresses", to: '/category/womens-dresses' },
  { label: 'Fragrances', to: '/category/fragrances' },
  { label: 'Beauty', to: '/category/beauty' },
  { label: 'Home & living', to: '/category/home-decoration' },
  { label: 'Smartphones', to: '/category/smartphones' },
] as const;

const CATEGORY_LINKS = [
  { label: 'Groceries', to: '/category/groceries' },
  { label: 'Kitchen accessories', to: '/category/kitchen-accessories' },
  { label: 'Furniture', to: '/category/furniture' },
  { label: 'Laptops', to: '/category/laptops' },
  { label: 'Sports accessories', to: '/category/sports-accessories' },
  { label: 'Sunglasses', to: '/category/sunglasses' },
] as const;

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={cn('container', styles.inner)}>
        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <Link
              to="/"
              className={styles.logoLink}
              aria-label={`${BRAND_NAME} — home`}
            >
              <img
                src={logo}
                alt={BRAND_NAME}
                className={styles.logo}
                width={336}
                height={199}
                loading="lazy"
              />
            </Link>
            <p className={styles.description}>{BRAND_DESCRIPTION}</p>
            <p className={styles.demoNote}>
              A portfolio demo storefront. Product data from{' '}
              <a href={DATA_SOURCE_URL} target="_blank" rel="noreferrer">
                DummyJSON
              </a>
              .
            </p>
          </div>

          <nav className={styles.column} aria-label="Shop">
            <h2 className={styles.heading}>Shop</h2>
            <ul>
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="Categories">
            <h2 className={styles.heading}>Categories</h2>
            <ul>
              {CATEGORY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.column}>
            <h2 className={styles.heading}>Contact</h2>
            <ul className={styles.contactList}>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </li>
              <li>{SUPPORT_HOURS}</li>
              <li>
                <Link to="/cart">Your cart</Link>
              </li>
            </ul>
            <p className={styles.contactNote}>
              Placeholder contact details for this demo storefront.
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {CURRENT_YEAR} {BRAND_NAME}. All rights reserved.
          </span>
          <span>Built with React, TypeScript, Vite &amp; Ant Design.</span>
        </div>
      </div>
    </footer>
  );
}
