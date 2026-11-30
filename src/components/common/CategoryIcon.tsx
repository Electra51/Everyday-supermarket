import type { LucideIcon } from 'lucide-react';
import { createElement } from 'react';
import {
  Armchair,
  Bike,
  Car,
  CookingPot,
  Dumbbell,
  Footprints,
  Gem,
  Glasses,
  Handbag,
  Headphones,
  Lamp,
  Laptop,
  Package,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  SprayCan,
  Tablet,
  Watch,
} from 'lucide-react';

const ICON_BY_SLUG: Readonly<Record<string, LucideIcon>> = {
  beauty: Sparkles,
  'skin-care': Sparkles,
  fragrances: SprayCan,
  furniture: Armchair,
  'home-decoration': Lamp,
  'kitchen-accessories': CookingPot,
  groceries: ShoppingBasket,
  laptops: Laptop,
  smartphones: Smartphone,
  tablets: Tablet,
  'mobile-accessories': Headphones,
  'mens-shirts': Shirt,
  'mens-shoes': Footprints,
  'mens-watches': Watch,
  'womens-dresses': Sparkles,
  'womens-shoes': Footprints,
  'womens-watches': Watch,
  'womens-bags': Handbag,
  'womens-jewellery': Gem,
  motorcycle: Bike,
  vehicle: Car,
  'sports-accessories': Dumbbell,
  sunglasses: Glasses,
  tops: Shirt,
};

function iconForSlug(slug: string): LucideIcon {
  const icon = ICON_BY_SLUG[slug];

  if (icon) {
    return icon;
  }

  if (slug.startsWith('mens-')) {
    return Shirt;
  }

  if (slug.startsWith('womens-')) {
    return Sparkles;
  }

  return Package;
}

interface CategoryIconProps {
  slug: string;
  size?: number;
  className?: string;
}

export function CategoryIcon({ slug, size = 20, className }: CategoryIconProps) {
  const Icon = iconForSlug(slug);

  return createElement(Icon, {
    size,
    strokeWidth: 1.7,
    className,
    'aria-hidden': true,
    focusable: 'false',
  });
}
