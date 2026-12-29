import React, { useEffect, useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  ariaHidden?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
}

const DEFAULT_FALLBACK = '/images/hero/hero-slide-1-contemporary-extension.jpg';

export function EditorialImage({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  decoding = 'async',
  ariaHidden = false,
  fetchPriority,
}: EditorialImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  const handleError = () => {
    if (currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      aria-hidden={ariaHidden || undefined}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={handleError}
      className={className}
    />
  );
}
