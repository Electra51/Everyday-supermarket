import {
  ArrowUpRight,
  Bike,
  Car,
  ChevronDown,
  CookingPot,
  Droplets,
  Dumbbell,
  Flower2,
  Footprints,
  Gem,
  Glasses,
  Lamp,
  Laptop,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  Smartphone,
  Sofa,
  Sparkles,
  Watch,
  Shapes,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { FocusEvent } from 'react';
import { Link } from 'react-router-dom';

import { buildCategoryPath } from '@/utils/category';
import { cn } from '@/utils/cn';

import styles from './MegaMenu.module.css';

interface MegaMenuItem {
  slug: string;
  label: string;
}

interface MegaMenuProps {
  label: string;
  description: string;
  items: readonly MegaMenuItem[];
  active: boolean;
  activeSlug: string | null;
  triggerClassName?: string;
  activeClassName?: string;
}

interface CategoryVisual {
  icon: LucideIcon;
  kind: string;
}

function categoryVisual(slug: string): CategoryVisual {
  if (slug.includes('shirt') || slug.includes('dress') || slug === 'tops') {
    return { icon: Shirt, kind: 'Clothing' };
  }

  if (slug.includes('shoe')) {
    return { icon: Footprints, kind: 'Footwear' };
  }

  if (slug.includes('bag')) {
    return { icon: ShoppingBag, kind: 'Bags' };
  }

  if (slug.includes('jewel')) {
    return { icon: Gem, kind: 'Jewellery' };
  }

  if (slug.includes('watch')) {
    return { icon: Watch, kind: 'Watches' };
  }

  if (slug.includes('sunglass')) {
    return { icon: Glasses, kind: 'Eyewear' };
  }

  if (slug === 'skin-care') {
    return { icon: Droplets, kind: 'Skincare' };
  }

  if (slug === 'fragrances') {
    return { icon: Flower2, kind: 'Fragrance' };
  }

  if (slug === 'beauty') {
    return { icon: Sparkles, kind: 'Beauty' };
  }

  if (slug === 'furniture') {
    return { icon: Sofa, kind: 'Home & Living' };
  }

  if (slug === 'home-decoration') {
    return { icon: Lamp, kind: 'Home & Living' };
  }

  if (slug === 'kitchen-accessories') {
    return { icon: CookingPot, kind: 'Home & Living' };
  }

  if (
    slug === 'laptops' ||
    slug === 'smartphones' ||
    slug === 'tablets' ||
    slug === 'mobile-accessories'
  ) {
    return { icon: slug === 'laptops' ? Laptop : Smartphone, kind: 'Tech' };
  }

  if (slug === 'groceries') {
    return { icon: ShoppingBasket, kind: 'Groceries' };
  }

  if (slug === 'motorcycle') {
    return { icon: Bike, kind: 'Motors' };
  }

  if (slug === 'vehicle') {
    return { icon: Car, kind: 'Motors' };
  }

  if (slug === 'sports-accessories') {
    return { icon: Dumbbell, kind: 'Sports' };
  }

  return { icon: Shapes, kind: 'Category' };
}

export function MegaMenu({
  label,
  description,
  items,
  active,
  activeSlug,
  triggerClassName,
  activeClassName,
}: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!groupRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setOpen(false);
    }
  };

  return (
    <div ref={groupRef} className={styles.group} onBlur={handleBlur}>
      <button
        ref={triggerRef}
        type="button"
        className={cn(styles.trigger, triggerClassName, active && activeClassName)}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((current) => !current)}
      >
        {label}
        <ChevronDown
          size={13}
          aria-hidden="true"
          className={cn(styles.chevron, open && styles.chevronOpen)}
        />
      </button>

      {open && (
        <div
          id={menuId}
          className={styles.panel}
          aria-label={`${label} categories`}
        >
          <div className={styles.intro}>
            <span className={styles.eyebrow}>Explore</span>
            <span className={styles.title}>{label}</span>
            <p className={styles.description}>{description}</p>
            <Link
              to="/products"
              className={styles.viewAll}
              onClick={() => setOpen(false)}
            >
              Shop all products
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.grid}>
            {items.map((item) => {
              const isActive = item.slug === activeSlug;
              const { icon: Icon, kind } = categoryVisual(item.slug);

              return (
                <Link
                  key={item.slug}
                  to={buildCategoryPath(item.slug)}
                  className={cn(styles.item, isActive && styles.itemActive)}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className={styles.iconWrap}>
                    <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className={styles.itemText}>
                    <span className={styles.itemLabel}>{item.label}</span>
                    <span className={styles.itemKind}>{kind}</span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className={styles.itemArrow}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
