import React, { useState } from 'react';
import { Compass, Layers, User } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'landscape' | 'portrait';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'landscape',
}) => {
  const [errored, setErrored] = useState(false);

  const resolvedSrc = resolveAssetUrl(src);

  if (!resolvedSrc || errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1B36] via-[#132C54] to-[#1D4E89] text-white/85 p-4 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        {variant === 'portrait' ? (
          <User className="w-10 h-10 text-[#C89B3C] mb-2 opacity-90" strokeWidth={1.5} />
        ) : variant === 'landscape' ? (
          <Layers className="w-10 h-10 text-[#C89B3C] mb-2 opacity-90" strokeWidth={1.5} />
        ) : (
          <Compass className="w-10 h-10 text-[#C89B3C] mb-2 opacity-90" strokeWidth={1.5} />
        )}
        <span className="text-xs font-medium leading-relaxed text-slate-200 max-w-[20ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
};
