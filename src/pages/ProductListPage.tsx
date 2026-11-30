import { Button, Drawer, Pagination, Select } from 'antd';
import { Package, Search, SlidersHorizontal } from 'lucide-react';
import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';

import { Breadcrumbs, type BreadcrumbItem } from '@/components/common/Breadcrumbs';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LinkButton } from '@/components/common/LinkButton';
import { CategoryFilter } from '@/components/product/CategoryFilter';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton';
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS } from '@/constants/pagination';
import { DEFAULT_SORT, parseSortParam, SORT_OPTIONS } from '@/constants/sorting';
import { useCategories } from '@/hooks/queries/useCategories';
import { useProducts } from '@/hooks/queries/useProducts';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AntdTheme } from '@/theme/AntdTheme';
import type { ProductSort } from '@/types';
import { formatCategoryLabel } from '@/utils/category';
import { cn } from '@/utils/cn';
import { readPageParam, readPageSizeParam } from '@/utils/queryParams';

import styles from './ProductListPage.module.css';

export function ProductListPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const isSearchPage = location.pathname === '/search';
  const searchTerm = isSearchPage ? (searchParams.get('q') ?? '').trim() : '';
  const page = readPageParam(searchParams.get('page'));
  const pageSize = readPageSizeParam(searchParams.get('size'));
  const sort = parseSortParam(searchParams.get('sort'));

  const categoriesQuery = useCategories();
  const productsQuery = useProducts(
    {
      page,
      pageSize,
      sort,
      category: categorySlug,
      query: isSearchPage ? searchTerm : undefined,
    },
    { enabled: !isSearchPage || searchTerm.length > 0 },
  );

  const categoryLabel = categorySlug ? formatCategoryLabel(categorySlug) : null;
  const pageTitle = isSearchPage
    ? searchTerm
      ? `Results for “${searchTerm}”`
      : 'Search'
    : (categoryLabel ?? 'All products');

  useDocumentTitle(
    isSearchPage
      ? searchTerm
        ? `Search: ${searchTerm}`
        : 'Search'
      : (categoryLabel ?? 'All products'),
  );

  const breadcrumbs: BreadcrumbItem[] = isSearchPage
    ? [{ label: 'Home', to: '/' }, { label: 'Search' }]
    : categorySlug
      ? [
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/products' },
          { label: categoryLabel ?? categorySlug },
        ]
      : [
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/products' },
        ];

  const description = isSearchPage
    ? searchTerm
      ? `Everything matching “${searchTerm}” across every department.`
      : 'Search by product name, brand or simply what you need.'
    : categorySlug
      ? `Browse the ${categoryLabel} department.`
      : 'The full catalogue — sort by price, rating or name, and browse by department.';

  const products = productsQuery.data?.products ?? [];
  const total = productsQuery.data?.total ?? 0;
  const skip = productsQuery.data?.skip ?? 0;
  const countLabel = productsQuery.data
    ? total === 0
      ? 'No products'
      : `${skip + 1}–${skip + products.length} of ${total} products`
    : 'Loading products…';

  function scrollToResults(): void {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleSortChange(value: ProductSort): void {
    const next = new URLSearchParams(searchParams);

    if (value === DEFAULT_SORT) {
      next.delete('sort');
    } else {
      next.set('sort', value);
    }

    next.delete('page');
    setSearchParams(next);
    scrollToResults();
  }

  function handlePageChange(nextPage: number, nextPageSize: number): void {
    const sizeChanged = nextPageSize !== pageSize;
    const effectivePage = sizeChanged ? 1 : nextPage;
    const next = new URLSearchParams(searchParams);

    if (effectivePage <= 1) {
      next.delete('page');
    } else {
      next.set('page', String(effectivePage));
    }

    if (nextPageSize === DEFAULT_PAGE_SIZE) {
      next.delete('size');
    } else {
      next.set('size', String(nextPageSize));
    }

    setSearchParams(next);
    scrollToResults();
  }

  const renderCategoryFilter = (scrollable: boolean) => (
    <CategoryFilter
      categories={categoriesQuery.data ?? []}
      activeSlug={categorySlug}
      allActive={!categorySlug && !isSearchPage}
      onNavigate={() => setFiltersOpen(false)}
      isLoading={categoriesQuery.isPending}
      isError={categoriesQuery.isError}
      isRetrying={categoriesQuery.isFetching}
      onRetry={() => void categoriesQuery.refetch()}
      scrollable={scrollable}
    />
  );

  let content: ReactNode;

  if (isSearchPage && !searchTerm) {
    content = (
      <EmptyState
        icon={<Search size={24} aria-hidden="true" />}
        title="Search the catalogue"
        description="Try “shirt”, “phone”, “fragrance” — the search bar above updates as you type."
        action={<LinkButton to="/products">Browse all products</LinkButton>}
      />
    );
  } else if (productsQuery.isPending) {
    content = <ProductGridSkeleton count={Math.min(pageSize, 12)} />;
  } else if (productsQuery.isError) {
    content = (
      <ErrorState
        description="We couldn't load these products. Please check your connection and try again."
        onRetry={() => void productsQuery.refetch()}
        isRetrying={productsQuery.isFetching}
      />
    );
  } else if (products.length === 0) {
    content = (
      <EmptyState
        icon={<Package size={24} aria-hidden="true" />}
        title="No products found"
        description={
          isSearchPage
            ? `Nothing matched “${searchTerm}”. Try a broader term or browse a department.`
            : 'There are no products in this department right now.'
        }
        action={<LinkButton to="/products">Clear filters</LinkButton>}
      />
    );
  } else {
    content = (
      <>
        <div
          className={cn(styles.gridWrap, productsQuery.isFetching && styles.isUpdating)}
        >
          <ProductGrid
            products={products}
            ariaLabel={`${pageTitle} products`}
            eagerCount={4}
          />
        </div>

        {total > pageSize && (
          <div className={styles.pagination}>
            <Pagination
              current={page}
              pageSize={pageSize}
              total={total}
              pageSizeOptions={[...PAGE_SIZE_OPTIONS]}
              showSizeChanger
              showLessItems
              onChange={handlePageChange}
              aria-label="Product pagination"
            />
          </div>
        )}
      </>
    );
  }

  return (
    <AntdTheme>
      <section className={styles.page}>
        <div className={cn('container', styles.head)}>
          <Breadcrumbs items={breadcrumbs} />
          <h1 className={styles.title}>{pageTitle}</h1>
          <p className={styles.description}>{description}</p>
        </div>

        <div className={cn('container', styles.layout)}>
          <aside className={styles.sidebar}>{renderCategoryFilter(true)}</aside>

          <div className={styles.results} ref={resultsRef}>
            <div className={styles.toolbar}>
              <div className={styles.resultMeta} aria-live="polite">
                <span>{countLabel}</span>
                {productsQuery.isFetching && !productsQuery.isPending && (
                  <span className={styles.updating}>Updating…</span>
                )}
              </div>

              <div className={styles.controls}>
                <Button
                  className={styles.filterButton}
                  icon={<SlidersHorizontal size={15} aria-hidden="true" />}
                  onClick={() => setFiltersOpen(true)}
                >
                  Filters
                </Button>

                <span className={styles.sortLabel}>Sort by</span>
                <Select<ProductSort>
                  className={styles.select}
                  value={sort}
                  onChange={handleSortChange}
                  options={SORT_OPTIONS.map((option) => ({
                    value: option.value,
                    label: option.label,
                  }))}
                  aria-label="Sort products"
                />
              </div>
            </div>

            <div aria-busy={productsQuery.isFetching}>{content}</div>
          </div>
        </div>

        <Drawer
          open={filtersOpen}
          onClose={() => setFiltersOpen(false)}
          placement="left"
          size={320}
          title="Filter products"
          footer={
            <Button block type="primary" onClick={() => setFiltersOpen(false)}>
              Show results
            </Button>
          }
        >
          {renderCategoryFilter(false)}
        </Drawer>
      </section>
    </AntdTheme>
  );
}
