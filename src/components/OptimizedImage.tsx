import React, { useState } from 'react';

interface OptimizedImageProps {
  srcSm: string;
  srcLg?: string;
  sizes?: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  srcSm,
  srcLg,
  sizes = '(max-width: 768px) 100vw, 50vw',
  alt,
  width,
  height,
  priority = false,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#14241B] text-[#B7C9BE] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div>
          <p className="text-xs font-mono tracking-wider text-[#FCB614] mb-1">
            Lakes Landscapes
          </p>
          <p className="text-sm font-medium text-white">
            {fallbackLabel || alt}
          </p>
        </div>
      </div>
    );
  }

  const srcSet = srcLg ? `${srcSm} 720w, ${srcLg} 1440w` : undefined;

  return (
    <img
      src={priority && srcLg ? srcLg : srcSm}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
