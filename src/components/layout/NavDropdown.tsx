import { ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { FocusEvent } from 'react';
import { Link } from 'react-router-dom';

import { buildCategoryPath } from '@/utils/category';
import { cn } from '@/utils/cn';

import styles from './NavDropdown.module.css';

interface NavItem {
  slug: string;
  label: string;
}

interface NavDropdownProps {
  label: string;
  items: readonly NavItem[];
  active: boolean;
  activeSlug: string | null;
  triggerClassName?: string;
  activeClassName?: string;
}

/**
 * Dependency-free disclosure menu for the primary navigation. Replacing
 * antd's Dropdown here keeps ~40 KB of menu/trigger code off the critical path
 * while preserving hover, click, keyboard and outside-click behaviour.
 */
export function NavDropdown({
  label,
  items,
  active,
  activeSlug,
  triggerClassName,
  activeClassName,
}: NavDropdownProps) {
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
    <div
      ref={groupRef}
      className={styles.group}
      onBlur={handleBlur}
    >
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
        <div id={menuId} className={styles.menu}>
          {items.map((item) => {
            const isActive = item.slug === activeSlug;

            return (
              <Link
                key={item.slug}
                to={buildCategoryPath(item.slug)}
                className={cn(styles.item, isActive && styles.itemActive)}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
