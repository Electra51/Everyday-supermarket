import { Menu, ShoppingBag } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { BRAND_TAGLINE, SUPPORT_EMAIL } from "@/constants/app";
import { useCartSummary } from "@/hooks/useCartSummary";
import { useNavigationGroups } from "@/hooks/useNavigationGroups";
import type { NavigationGroup } from "@/utils/category";
import { buildCategoryPath } from "@/utils/category";
import { cn } from "@/utils/cn";

import { Brand } from "./Brand";
import styles from "./Header.module.css";
import { MegaMenu } from "./MegaMenu";
import { SearchBar } from "./SearchBar";

const loadMobileNav = () => import("./MobileNav");
const MobileNav = lazy(() =>
  loadMobileNav().then((module) => ({ default: module.MobileNav })),
);

const PRIMARY_GROUP_KEYS = new Set(["men", "women", "beauty"]);

const MEGA_MENU_DESCRIPTIONS: Record<string, string> = {
  men: "Everyday staples, footwear and finishing touches for a considered wardrobe.",
  women: "Dresses, shoes and accessories selected to make getting ready feel easy.",
  beauty: "Skincare, fragrance and beauty essentials for a quiet daily ritual.",
  more: "Home, tech and the extras that round out everyday living.",
};

function getActiveCategory(pathname: string): string | null {
  const prefix = "/category/";
  return pathname.startsWith(prefix)
    ? decodeURIComponent(pathname.slice(prefix.length))
    : null;
}

function isGroupActive(
  group: NavigationGroup,
  activeCategory: string | null,
): boolean {
  return (
    activeCategory !== null &&
    group.items.some((item) => item.slug === activeCategory)
  );
}

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return cn(styles.navLink, isActive && styles.navLinkActive);
}

export function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isNavRequested, setIsNavRequested] = useState(false);
  const { groups } = useNavigationGroups();
  const { itemCount } = useCartSummary();
  const { pathname } = useLocation();
  const activeCategory = getActiveCategory(pathname);

  const primaryGroups = groups.filter((group) =>
    PRIMARY_GROUP_KEYS.has(group.key),
  );
  const moreGroups = groups.filter(
    (group) => !PRIMARY_GROUP_KEYS.has(group.key),
  );
  const moreItems = moreGroups.flatMap((group) => group.items);
  const moreActive =
    activeCategory !== null &&
    moreItems.some((item) => item.slug === activeCategory);

  const openNavigation = () => {
    setIsNavRequested(true);
    setIsNavOpen(true);
  };

  return (
    <>
      <div className={styles.topbar}>
        <div className={cn("container", styles.topbarInner)}>
          <span>{BRAND_TAGLINE}</span>
          <span className={styles.support}>
            Need help? <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </span>
        </div>
      </div>

      <header className={styles.header}>
        <div className={cn("container", styles.bar)}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={openNavigation}
            onPointerEnter={() => {
              void loadMobileNav();
            }}
            aria-label="Open navigation menu"
          >
            <Menu size={22} aria-hidden="true" />
          </button>

          <Brand className={styles.brand} />

          <nav className={styles.desktopNav} aria-label="Primary">
            <NavLink to="/products" className={navLinkClass}>
              Shop all
            </NavLink>

            {primaryGroups.map((group) => {
              if (group.items.length === 1) {
                const item = group.items[0];

                if (!item) {
                  return null;
                }

                return (
                  <NavLink
                    key={group.key}
                    to={buildCategoryPath(item.slug)}
                    className={cn(
                      styles.navLink,
                      activeCategory === item.slug && styles.navLinkActive,
                    )}
                  >
                    {group.label}
                  </NavLink>
                );
              }

              return (
                <MegaMenu
                  key={group.key}
                  label={group.label}
                  description={
                    MEGA_MENU_DESCRIPTIONS[group.key] ??
                    "Explore this part of the collection."
                  }
                  items={group.items}
                  active={isGroupActive(group, activeCategory)}
                  activeSlug={activeCategory}
                  triggerClassName={styles.navLink}
                  activeClassName={styles.navLinkActive}
                />
              );
            })}

            {moreItems.length > 0 && (
              <MegaMenu
                label="More"
                description={
                  MEGA_MENU_DESCRIPTIONS.more ??
                  "Explore this part of the collection."
                }
                items={moreItems}
                active={moreActive}
                activeSlug={activeCategory}
                triggerClassName={styles.navLink}
                activeClassName={styles.navLinkActive}
              />
            )}
          </nav>

          <div className={styles.actions}>
            <SearchBar />
            <Link
              to="/cart"
              className={styles.iconButton}
              aria-label={
                itemCount > 0 ? `Cart, ${itemCount} items` : "Cart, empty"
              }
            >
              <ShoppingBag size={21} strokeWidth={1.7} aria-hidden="true" />
              {itemCount > 0 && (
                <span className={styles.cartCount} aria-hidden="true">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {isNavRequested && (
        <Suspense
          fallback={
            <div className={styles.navFallback} role="status">
              <span className={styles.navSpinner} aria-hidden="true" />
              <span className="sr-only">Opening menu…</span>
            </div>
          }
        >
          <MobileNav open={isNavOpen} onClose={() => setIsNavOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
