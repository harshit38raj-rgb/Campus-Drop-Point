import React, { useState, useEffect } from 'react';
import { FoodImageCategory } from '../types';
import { getCategoryFallbackImage } from '../data/foodImages';

type FoodImageProps = {
  src: string;
  alt: string;
  category?: FoodImageCategory;
  titleHint?: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  imgClassName?: string;
};

/**
 * Resilient food image component with:
 * - Soft skeleton shimmer while loading
 * - Smooth opacity fade-in once loaded
 * - Category-matched SVG placeholder fallback on error
 * - Lazy loading by default (use eager for above-the-fold hero imagery)
 */
export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  category,
  titleHint,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  imgClassName = '',
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setHasFailed(false);
    setIsLoaded(false);
  }, [src]);

  const handleError = () => {
    if (!hasFailed) {
      setHasFailed(true);
      setCurrentSrc(getCategoryFallbackImage(category, titleHint || alt));
      setIsLoaded(true);
    }
  };

  return (
    <div
      className={`relative overflow-hidden bg-orange-50 ${!isLoaded ? 'food-skeleton-shimmer' : ''} ${containerClassName} ${className}`}
    >
      <img
        src={currentSrc}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
};
