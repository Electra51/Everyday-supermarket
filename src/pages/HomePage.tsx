import {
  ArrowRight,
  Headphones,
  Leaf,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";

import { CategoryIcon } from "@/components/common/CategoryIcon";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductGridSkeleton } from "@/components/product/ProductGridSkeleton";
import { ProductImage } from "@/components/product/ProductImage";
import { BRAND_NAME } from "@/constants/app";
import { useCategories } from "@/hooks/queries/useCategories";
import { useProducts } from "@/hooks/queries/useProducts";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import {
  buildCategoryPath,
  formatCategoryLabel,
  pickFeaturedCategories,
} from "@/utils/category";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/format";

import styles from "./HomePage.module.css";

const VALUE_PROPS = [
  {
    icon: Sparkles,
    title: "Curated essentials",
    description: "A focused catalogue across fashion, beauty, home and tech.",
  },
  {
    icon: Truck,
    title: "Reliable delivery",
    description: "Clear stock information before you add anything to cart.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    description: "A simple, cash-on-delivery demo flow with no surprises.",
  },
  {
    icon: Headphones,
    title: "Here to help",
    description: "Questions about an order? Our support inbox is open.",
  },
] as const;

/** Homepage: live categories, top-rated products and editorial content. */
export function HomePage() {
  useDocumentTitle();

  const featuredQuery = useProducts({
    page: 1,
    pageSize: 8,
    sort: "rating-desc",
  });
  const categoriesQuery = useCategories();

  const featuredProducts = featuredQuery.data?.products ?? [];
  const heroProducts = featuredProducts.slice(0, 3);
  const showcaseCategories = pickFeaturedCategories(
    categoriesQuery.data ?? [],
    8,
  );

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={cn("container", styles.heroInner)}>
          <div className={styles.heroCopy}>
            <span className="eyebrow">{BRAND_NAME}</span>
            <h1 id="hero-title" className={styles.heroTitle}>
              Good things, gathered for every day.
            </h1>
            <p className={styles.heroText}>
              From wardrobe staples to home and tech finds — a curated products
              with clear prices and a checkout that stays out of your way.
            </p>

            <div className={styles.heroActions}>
              <Link
                to="/products"
                className={cn(
                  styles.action,
                  styles.actionPrimary,
                  styles.actionLarge,
                )}
              >
                Shop all products
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className={cn(styles.action, styles.actionLarge)}
                onClick={() =>
                  document
                    .getElementById("categories")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
              >
                Browse categories
              </button>
            </div>

            {featuredQuery.data && (
              <p className={styles.heroMeta}>
                {featuredQuery.data.total} products
                {categoriesQuery.data
                  ? ` · ${categoriesQuery.data.length} categories`
                  : ""}
              </p>
            )}
          </div>

          <div className={styles.collage} aria-label="Featured products">
            {[0, 1, 2].map((index) => {
              const product = heroProducts[index];

              if (!product) {
                return (
                  <div
                    key={`placeholder-${index}`}
                    className={cn(
                      styles.tile,
                      index === 0 && styles.tileLarge,
                      styles.tilePlaceholder,
                    )}
                    aria-hidden="true"
                  >
                    <Leaf size={30} strokeWidth={1.3} />
                  </div>
                );
              }

              return (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className={cn(styles.tile, index === 0 && styles.tileLarge)}
                >
                  <ProductImage
                    src={product.thumbnail}
                    alt={product.title}
                    className={styles.tileImage}
                    eager
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                  <span className={styles.tileCaption}>
                    <span className={styles.tileLabel}>
                      {formatCategoryLabel(product.category)}
                    </span>
                    <span className={styles.tileTitle}>{product.title}</span>
                    <strong className={styles.tilePrice}>
                      {formatCurrency(product.price)}
                    </strong>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.valueStrip} aria-label="Why shop with us">
        <div className={cn("container", styles.valueInner)}>
          {VALUE_PROPS.map(({ icon: Icon, title, description }) => (
            <div className={styles.valueItem} key={title}>
              <span className={styles.valueIcon}>
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <h2 className={styles.valueTitle}>{title}</h2>
                <p className={styles.valueText}>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Browse the aisles"
            title="Shop by category"
            description="Every department, one calm storefront. Start with the shelves you know."
            action={
              <Link
                to="/products"
                className={cn(styles.action, styles.actionSmall)}
              >
                All categories
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            }
          />

          {categoriesQuery.isError ? (
            <div className={styles.inlineError} role="alert">
              <span>Categories are unavailable right now.</span>
              <button
                type="button"
                className={styles.inlineRetry}
                onClick={() => void categoriesQuery.refetch()}
                disabled={categoriesQuery.isFetching}
                aria-busy={categoriesQuery.isFetching}
              >
                {categoriesQuery.isFetching ? "Trying…" : "Try again"}
              </button>
            </div>
          ) : (
            <div className={styles.categoryGrid}>
              {categoriesQuery.isPending
                ? Array.from({ length: 8 }, (_, index) => (
                    <div
                      key={index}
                      className={cn(
                        styles.categoryCard,
                        styles.categorySkeleton,
                      )}
                      aria-hidden="true"
                    />
                  ))
                : showcaseCategories.map((slug) => (
                    <Link
                      key={slug}
                      to={buildCategoryPath(slug)}
                      className={styles.categoryCard}
                    >
                      <span className={styles.categoryIcon}>
                        <CategoryIcon slug={slug} size={22} />
                      </span>
                      <span className={styles.categoryLabel}>
                        {formatCategoryLabel(slug)}
                      </span>
                      <span className={styles.categoryCta}>
                        Shop now
                        <ArrowRight size={13} aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Customer favourites"
            title="Top rated this season"
            description="The pieces and products shoppers keep coming back for."
            action={
              <Link
                to="/products?sort=rating-desc"
                className={cn(styles.action, styles.actionSmall)}
              >
                View all
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            }
          />

          {featuredQuery.isError ? (
            <ErrorState
              description="We couldn't load the featured products. Please try again."
              onRetry={() => void featuredQuery.refetch()}
              isRetrying={featuredQuery.isFetching}
            />
          ) : featuredQuery.isPending ? (
            <ProductGridSkeleton count={8} />
          ) : featuredProducts.length > 0 ? (
            <ProductGrid
              products={featuredProducts}
              ariaLabel="Top rated products"
            />
          ) : (
            <EmptyState
              icon={<RotateCcw size={24} aria-hidden="true" />}
              title="Nothing to show yet"
              description="New arrivals are on their way. Check back soon."
              action={
                <Link
                  to="/products"
                  className={cn(styles.action, styles.actionPrimary)}
                >
                  Browse all products
                </Link>
              }
            />
          )}
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <div className={styles.ctaBand}>
            <div className={styles.ctaCopy}>
              <span className={styles.ctaEyebrow}>Ready when you are</span>
              <h2 className={styles.ctaTitle}>
                Everything you need, in one place.
              </h2>
              <p className={styles.ctaText}>
                Search the full catalogue, filter by department, and build a
                cart that stays with you.
              </p>
            </div>
            <Link to="/products" className={styles.ctaButton}>
              Browse the products
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Leaf className={styles.ctaLeaf} size={220} aria-hidden="true" />
          </div>
        </div>
      </section>
    </div>
  );
}
