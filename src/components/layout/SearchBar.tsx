import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useSearchSuggestions } from '@/hooks/queries/useProducts';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { formatCategoryLabel } from '@/utils/category';
import { cn } from '@/utils/cn';
import { formatCurrency } from '@/utils/format';

import { ProductImage } from '../product/ProductImage';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  className?: string;
}

function readSearchTerm(pathname: string, search: string): string {
  if (pathname !== '/search') {
    return '';
  }

  return new URLSearchParams(search).get('q') ?? '';
}

function keepFocus(event: MouseEvent): void {
  event.preventDefault();
}

export function SearchBar({ className }: SearchBarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [term, setTerm] = useState(() =>
    readSearchTerm(location.pathname, location.search),
  );
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const normalizedTerm = term.trim();
  const debouncedTerm = useDebouncedValue(normalizedTerm, 250);
  const suggestionsQuery = useSearchSuggestions(debouncedTerm);
  const products = suggestionsQuery.data?.products ?? [];
  const showPopup = isOpen && isFocused && normalizedTerm.length >= 2;
  const optionCount = products.length + (products.length > 0 ? 1 : 0);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen]);

  function closeSearch(): void {
    setIsOpen(false);
    setIsFocused(false);
    setActiveIndex(-1);
    inputRef.current?.blur();
  }

  function submitSearch(): void {
    if (!normalizedTerm) {
      return;
    }

    closeSearch();
    navigate(`/search?q=${encodeURIComponent(normalizedTerm)}`);
  }

  function openProduct(productId: number): void {
    closeSearch();
    navigate(`/product/${productId}`);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === 'Escape') {
      closeSearch();
      return;
    }

    if (!showPopup || optionCount === 0) {
      if (event.key === 'Enter') {
        event.preventDefault();
        submitSearch();
      }

      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % optionCount);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => (current <= 0 ? optionCount - 1 : current - 1));
      return;
    }

    if (event.key === 'Enter') {
      event.preventDefault();
      const activeProduct = activeIndex >= 0 ? products[activeIndex] : undefined;

      if (activeProduct) {
        openProduct(activeProduct.id);
      } else {
        submitSearch();
      }
    }
  }

  const activeDescendant =
    activeIndex < 0
      ? undefined
      : activeIndex === products.length
        ? 'search-option-all'
        : products[activeIndex]
          ? `search-option-${products[activeIndex].id}`
          : undefined;

  return (
    <div
      ref={wrapperRef}
      className={cn(styles.wrapper, isOpen && styles.open, className)}
    >
      {!isOpen && (
        <button
          type="button"
          className={styles.toggle}
          aria-label="Open search"
          onClick={() => setIsOpen(true)}
        >
          <Search size={21} strokeWidth={1.7} aria-hidden="true" />
        </button>
      )}

      {isOpen && (
        <>
          <div className={styles.field}>
            <Search size={17} className={styles.icon} aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              className={styles.input}
              placeholder="Search products, brands…"
              value={term}
              onChange={(event) => {
                setTerm(event.target.value);
                setActiveIndex(-1);
              }}
              onFocus={() => setIsFocused(true)}
              onBlur={() => {
                setIsFocused(false);
                setActiveIndex(-1);
              }}
              onKeyDown={handleKeyDown}
              role="combobox"
              aria-label="Search products"
              aria-expanded={showPopup}
              aria-controls={showPopup ? 'search-suggestions' : undefined}
              aria-autocomplete="list"
              aria-activedescendant={activeDescendant}
            />

            {term.length > 0 && (
              <button
                type="button"
                className={styles.clear}
                aria-label="Clear search"
                onMouseDown={keepFocus}
                onClick={() => {
                  setTerm('');
                  setActiveIndex(-1);
                  inputRef.current?.focus();
                }}
              >
                <X size={15} aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              className={styles.close}
              aria-label="Close search"
              onClick={closeSearch}
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>

          {showPopup && (
            <div
              className={styles.popup}
              id="search-suggestions"
              role={products.length > 0 ? 'listbox' : 'status'}
              aria-label={products.length > 0 ? 'Search suggestions' : undefined}
              aria-live="polite"
            >
              {suggestionsQuery.isFetching && products.length === 0 && (
                <div className={styles.status}>
                  <span className={styles.spinner} aria-hidden="true" />
                  <span>Searching…</span>
                </div>
              )}

              {suggestionsQuery.isError && (
                <div className={styles.status}>
                  Search is unavailable right now. Please try again.
                </div>
              )}

              {!suggestionsQuery.isFetching &&
                !suggestionsQuery.isError &&
                products.length === 0 && (
                  <div className={styles.status}>
                    No products match “{debouncedTerm}”.
                  </div>
                )}

              {products.map((product, index) => (
                <button
                  key={product.id}
                  id={`search-option-${product.id}`}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === index}
                  className={cn(
                    styles.option,
                    activeIndex === index && styles.optionActive,
                  )}
                  onMouseDown={keepFocus}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => openProduct(product.id)}
                >
                  <ProductImage
                    src={product.thumbnail}
                    alt=""
                    className={styles.thumb}
                  />
                  <span className={styles.optionText}>
                    <span className={styles.optionTitle}>{product.title}</span>
                    <span className={styles.optionMeta}>
                      {formatCategoryLabel(product.category)}
                      {product.brand ? ` · ${product.brand}` : ''}
                    </span>
                  </span>
                  <span className={styles.optionPrice}>
                    {formatCurrency(product.price)}
                  </span>
                </button>
              ))}

              {products.length > 0 && (
                <button
                  id="search-option-all"
                  type="button"
                  role="option"
                  aria-selected={activeIndex === products.length}
                  className={cn(
                    styles.seeAll,
                    activeIndex === products.length && styles.optionActive,
                  )}
                  onMouseDown={keepFocus}
                  onClick={submitSearch}
                >
                  <span>See all results for “{normalizedTerm}”</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
