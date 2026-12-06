import {useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}

export function ResilientImage({src, alt, className = '', fallbackTitle}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#16161B] via-[#0E0E12] to-[#1A1508] border border-[#D4AF37]/25 p-8 text-center ${className}`}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 mb-3 text-[#D4AF37]"
          fill="none"
          aria-hidden="true"
        >
          <polygon
            points="32,4 56,18 56,46 32,60 8,46 8,18"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="32,14 47,23 47,41 32,50 17,41 17,23"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <path d="M25 25L39 39M39 25L25 39" stroke="currentColor" strokeWidth="2.2" />
        </svg>
        <span className="font-display text-sm font-semibold tracking-wide text-[#F6E27F]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
