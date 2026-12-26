import React, { useState } from 'react';
import { Droplets, ShoppingBag, Package } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTone?: 'meat' | 'fish' | 'grains' | 'produce' | 'oil' | 'household' | 'default';
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTone = 'default',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    const toneStyles: Record<string, { bg: string; iconColor: string; labelColor: string }> = {
      oil: {
        bg: 'bg-[#ECE5D3]',
        iconColor: 'text-[#8A6826]',
        labelColor: 'text-[#5A471E]',
      },
      household: {
        bg: 'bg-[#E3E7E3]',
        iconColor: 'text-[#0C2D22]',
        labelColor: 'text-[#26332D]',
      },
      meat: {
        bg: 'bg-[#EBE4DF]',
        iconColor: 'text-[#5E3A32]',
        labelColor: 'text-[#4A302A]',
      },
      fish: {
        bg: 'bg-[#E1E7E7]',
        iconColor: 'text-[#2A4A52]',
        labelColor: 'text-[#263B40]',
      },
      grains: {
        bg: 'bg-[#ECE6D8]',
        iconColor: 'text-[#735A2C]',
        labelColor: 'text-[#4E3E21]',
      },
      produce: {
        bg: 'bg-[#E3E8E0]',
        iconColor: 'text-[#1F4A37]',
        labelColor: 'text-[#0C2D22]',
      },
      default: {
        bg: 'bg-[#EAE4D5]',
        iconColor: 'text-[#0C2D22]',
        labelColor: 'text-[#26332D]',
      },
    };

    const style = toneStyles[fallbackTone] || toneStyles.default;

    return (
      <div
        className={`flex flex-col items-center justify-center p-6 text-center ${style.bg} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C8A45D]/40 bg-white/70">
          {fallbackTone === 'oil' ? (
            <Droplets className={`h-5 w-5 ${style.iconColor}`} strokeWidth={1.6} />
          ) : fallbackTone === 'household' ? (
            <Package className={`h-5 w-5 ${style.iconColor}`} strokeWidth={1.6} />
          ) : (
            <ShoppingBag className={`h-5 w-5 ${style.iconColor}`} strokeWidth={1.6} />
          )}
        </div>
        <span className={`font-serif-display text-sm font-medium ${style.labelColor}`}>
          {fallbackLabel || alt}
        </span>
        <span className="mt-1 text-[11px] text-[#54635C]">Illustrative studio item</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
