import {
  FEATURED_CATEGORY_SLUGS,
  NAV_GROUP_DEFINITIONS,
} from '@/constants/navigation';

const SPECIAL_WORDS: Readonly<Record<string, string>> = {
  mens: "Men's",
  womens: "Women's",
};

/** `mens-shirts` → `Men's Shirts`, `home-decoration` → `Home Decoration`. */
export function formatCategoryLabel(slug: string): string {
  if (!slug) {
    return '';
  }

  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => SPECIAL_WORDS[word] ?? word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function buildCategoryPath(slug: string): string {
  return `/category/${encodeURIComponent(slug)}`;
}

export interface NavigationGroup {
  key: string;
  label: string;
  items: Array<{ slug: string; label: string }>;
}

/**
 * Turns the live category list into the header navigation. Only categories that
 * exist in the API response are rendered, so a removed category can never leave
 * a dead link behind.
 */
export function buildNavigationGroups(categories: readonly string[]): NavigationGroup[] {
  const matchedSlugs = new Set<string>();

  const groups: NavigationGroup[] = NAV_GROUP_DEFINITIONS.map((definition) => {
    const items = categories
      .filter((slug) => {
        const isMatch = definition.matches
          ? definition.matches(slug)
          : (definition.slugs?.includes(slug) ?? false);

        if (isMatch) {
          matchedSlugs.add(slug);
        }

        return isMatch;
      })
      .map((slug) => ({ slug, label: formatCategoryLabel(slug) }));

    return { key: definition.key, label: definition.label, items };
  });

  const rest = categories
    .filter((slug) => !matchedSlugs.has(slug))
    .map((slug) => ({ slug, label: formatCategoryLabel(slug) }));

  if (rest.length > 0) {
    groups.push({ key: 'more', label: 'More', items: rest });
  }

  return groups.filter((group) => group.items.length > 0);
}

export function pickFeaturedCategories(
  categories: readonly string[],
  limit = 8,
): string[] {
  const available = new Set(categories);
  const picked = FEATURED_CATEGORY_SLUGS.filter((slug) => available.has(slug));

  for (const slug of categories) {
    if (picked.length >= limit) {
      break;
    }

    if (!picked.includes(slug)) {
      picked.push(slug);
    }
  }

  return picked.slice(0, limit);
}
