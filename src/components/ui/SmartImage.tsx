import { useState } from 'react';
import { Globe2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  fetchPriority,
  fallbackLabel,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(eager);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#071A35] via-[#153E75] to-[#0C2344] p-6 text-center text-white ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(198,161,91,0.45) 0%, transparent 55%)',
          }}
          aria-hidden="true"
        />
        <Globe2 className="relative mb-2 h-8 w-8 text-[#C6A15B]" aria-hidden="true" />
        <span className="relative font-display text-xs tracking-[0.16em] text-[#C6A15B] uppercase">
          {fallbackLabel ?? 'YZ Consultant'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0C2344] ${className}`}>
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={fetchPriority ?? (eager ? 'high' : 'auto')}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
