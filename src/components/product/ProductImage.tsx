import { ImageOff } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/utils/cn';

import styles from './ProductImage.module.css';

interface ProductImageProps {
  src?: string;
  alt: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ProductImage({
  src,
  alt,
  className,
  eager = false,
  width = 300,
  height = 300,
  fetchPriority = 'auto',
}: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasFailed = src !== undefined && failedSrc === src;

  if (!src || hasFailed) {
    const isDecorative = alt === '';

    return (
      <span
        className={cn(styles.fallback, className)}
        role={isDecorative ? undefined : 'img'}
        aria-label={isDecorative ? undefined : alt}
        aria-hidden={isDecorative || undefined}
      >
        <ImageOff size={26} strokeWidth={1.5} aria-hidden="true" />
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFailedSrc(src)}
    />
  );
}
