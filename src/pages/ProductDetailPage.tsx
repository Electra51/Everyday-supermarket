import { Package } from 'lucide-react';
import { useParams } from 'react-router-dom';

import { ApiError } from '@/api/client';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/common/Breadcrumbs';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { LinkButton } from '@/components/common/LinkButton';
import { SectionHeader } from '@/components/common/SectionHeader';
import { ProductDetails } from '@/components/product/ProductDetails';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductGridSkeleton } from '@/components/product/ProductGridSkeleton';
import { useProduct, useRelatedProducts } from '@/hooks/queries/useProducts';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AntdTheme } from '@/theme/AntdTheme';
import { buildCategoryPath, formatCategoryLabel } from '@/utils/category';
import { cn } from '@/utils/cn';

import styles from './ProductDetailPage.module.css';

const BASE_CRUMBS: BreadcrumbItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
];

export function ProductDetailPage() {
  return (
    <AntdTheme>
      <ProductDetailPageContent />
    </AntdTheme>
  );
}

function ProductDetailPageContent() {
  const { productId: productIdParam } = useParams<{ productId: string }>();
  const productId = Number(productIdParam);
  const productQuery = useProduct(productId);
  const product = productQuery.data;
  const relatedQuery = useRelatedProducts(product?.category, productId);

  useDocumentTitle(product?.title ?? 'Product');

  if (productQuery.isPending) {
    return (
      <section className={styles.page}>
        <div className="container">
          <div className={styles.head}>
            <Breadcrumbs items={[...BASE_CRUMBS, { label: 'Product' }]} />
          </div>
          <div className={styles.skeletonLayout} aria-hidden="true">
            <div className={styles.imageSkeleton} />
            <div className={styles.infoSkeleton}>
              <div className={cn(styles.skeletonLine, styles.lineShort)} />
              <div className={cn(styles.skeletonLine, styles.lineTitle)} />
              <div className={cn(styles.skeletonLine, styles.lineMedium)} />
              <div className={cn(styles.skeletonLine, styles.linePrice)} />
              <div className={cn(styles.skeletonLine, styles.lineBody)} />
              <div className={cn(styles.skeletonLine, styles.lineBody)} />
              <div className={cn(styles.skeletonLine, styles.lineButton)} />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (productQuery.isError || !product) {
    const isNotFound =
      productQuery.error instanceof ApiError && productQuery.error.status === 404;

    return (
      <section className={styles.page}>
        <div className="container">
          <div className={styles.head}>
            <Breadcrumbs items={[...BASE_CRUMBS, { label: 'Product' }]} />
          </div>

          {isNotFound ? (
            <EmptyState
              icon={<Package size={24} aria-hidden="true" />}
              title="Product not found"
              description="This product may have been removed, or the link is incorrect."
              action={
                <LinkButton to="/products" type="primary">
                  Browse all products
                </LinkButton>
              }
            />
          ) : (
            <ErrorState
              description="We couldn't load this product. Please try again."
              onRetry={() => void productQuery.refetch()}
              isRetrying={productQuery.isFetching}
            />
          )}
        </div>
      </section>
    );
  }

  const categoryLabel = formatCategoryLabel(product.category);
  const breadcrumbs: BreadcrumbItem[] = [
    ...BASE_CRUMBS,
    { label: categoryLabel, to: buildCategoryPath(product.category) },
    { label: product.title },
  ];

  return (
    <section className={styles.page}>
      <div className={cn('container', styles.head)}>
        <Breadcrumbs items={breadcrumbs} />
      </div>

      <ProductDetails key={product.id} product={product} />

      {relatedQuery.isPending ? (
        <div className={cn('section', styles.related)} aria-hidden="true">
          <div className="container">
            <SectionHeader eyebrow="Keep exploring" title="You may also like" />
            <ProductGridSkeleton count={4} />
          </div>
        </div>
      ) : relatedQuery.data && relatedQuery.data.length > 0 ? (
        <section className={cn('section', styles.related)} aria-label="Related products">
          <div className="container">
            <SectionHeader
              eyebrow="Keep exploring"
              title="You may also like"
              action={
                <LinkButton to={buildCategoryPath(product.category)}>
                  More in {categoryLabel}
                </LinkButton>
              }
            />
            <ProductGrid products={relatedQuery.data} ariaLabel="Related products" />
          </div>
        </section>
      ) : null}
    </section>
  );
}
