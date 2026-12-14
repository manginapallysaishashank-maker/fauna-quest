import React, { useState } from 'react';

interface SpeciesImageProps {
  src: string;
  alt: string;
  fallbackGradient?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  className?: string;
}

export const SpeciesImage: React.FC<SpeciesImageProps> = ({
  src,
  alt,
  fallbackGradient = 'linear-gradient(180deg, #0f172a 0%, #1e3a5f 55%, #2fa09f 100%)',
  fallbackIcon = 'pets',
  fallbackLabel,
  className = 'w-full h-full object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-gutter-sm text-white/90 select-none"
        style={{ background: fallbackGradient }}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-display-lg opacity-85" aria-hidden="true">
          {fallbackIcon}
        </span>
        {fallbackLabel && (
          <span className="font-label text-label-sm tracking-wide opacity-80">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
