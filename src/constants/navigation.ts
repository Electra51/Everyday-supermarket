export interface NavGroupDefinition {
  key: string;
  label: string;
  slugs?: readonly string[];
  matches?: (slug: string) => boolean;
}

/**
 * Orders the primary navigation. Groups reference live category slugs from
 * `/products/category-list`; nothing here calls the API by a hardcoded list of
 * products, and the UI only renders groups that actually exist in the response.
 */
export const NAV_GROUP_DEFINITIONS: readonly NavGroupDefinition[] = [
  { key: 'men', label: 'Men', matches: (slug) => slug.startsWith('mens-') },
  { key: 'women', label: 'Women', matches: (slug) => slug.startsWith('womens-') },
  { key: 'fragrances', label: 'Fragrances', slugs: ['fragrances'] },
  { key: 'beauty', label: 'Beauty', slugs: ['beauty', 'skin-care'] },
  {
    key: 'home',
    label: 'Home & Living',
    slugs: ['furniture', 'home-decoration', 'kitchen-accessories'],
  },
  {
    key: 'tech',
    label: 'Tech',
    slugs: ['laptops', 'smartphones', 'tablets', 'mobile-accessories'],
  },
];

/** Preferred categories for the homepage tiles, in display order. */
export const FEATURED_CATEGORY_SLUGS: readonly string[] = [
  'womens-dresses',
  'mens-shirts',
  'fragrances',
  'beauty',
  'home-decoration',
  'kitchen-accessories',
  'smartphones',
  'groceries',
];
