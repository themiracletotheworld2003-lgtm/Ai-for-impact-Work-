import React, { useId } from 'react';

interface BrandLogoProps {
  variant?: 'gold-on-dark' | 'emerald-on-light' | 'dark' | 'light';
  compact?: boolean;
  showSubtitle?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'gold-on-dark',
  compact = false,
  showSubtitle = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `fl-gold-grad-${uid}`;
  const isLightMode = variant === 'emerald-on-light' || variant === 'dark';

  const emblemBg = isLightMode ? '#0C2D22' : '#081F17';
  const wordmarkClass = isLightMode ? 'text-[#0C2D22]' : 'text-[#F6F0E0]';
  const subtitleClass = isLightMode ? 'text-[#8A6826]' : 'text-[#DEC07E]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap select-none">
      {/* Engraved octagonal luxury emerald & satin gold FL crest */}
      <svg
        width={showSubtitle ? '44' : '36'}
        height={showSubtitle ? '44' : '36'}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="2" x2="44" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F0D898" />
            <stop offset="45%" stopColor="#C8A45D" />
            <stop offset="100%" stopColor="#94702B" />
          </linearGradient>
        </defs>

        {/* Outer chamfered emerald crest */}
        <path
          d="M14 2H34L46 14V34L34 46H14L2 34V14L14 2Z"
          fill={emblemBg}
          stroke={`url(#${gradId})`}
          strokeWidth="1.75"
        />
        {/* Inner fine double border */}
        <path
          d="M15.8 5.5H32.2L42.5 15.8V32.2L32.2 42.5H15.8L5.5 32.2V15.8L15.8 5.5Z"
          stroke={`url(#${gradId})`}
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />

        {/* Serif-inspired engraved F */}
        <path
          d="M13.5 15H24.2M13.5 23.4H21.8M15.8 15V33M13.2 33H18.4"
          stroke={`url(#${gradId})`}
          strokeWidth="2.1"
          strokeLinecap="square"
        />

        {/* Serif-inspired engraved L */}
        <path
          d="M25 15V33H34.5M22.8 15H27.2M34.5 29.2V33"
          stroke={`url(#${gradId})`}
          strokeWidth="2.1"
          strokeLinecap="square"
        />

        {/* Botanical leaf flourish */}
        <path
          d="M27.2 18.8C29.5 14.8 34.4 14.2 36.2 14.5C35.8 16.5 33.4 20.4 29 20.8C28 20.9 27.3 19.9 27.2 18.8Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.92"
        />
        <path
          d="M28.2 19.6C30.4 18 32.8 16.8 34.8 15.6"
          stroke={emblemBg}
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Crown diamond accent */}
        <path d="M24 8.2L25.5 10L24 11.8L22.5 10L24 8.2Z" fill={`url(#${gradId})`} />
      </svg>

      {!compact && (
        <span className="inline-flex flex-col leading-none">
          <span
            className={`font-serif-display font-semibold tracking-[0.14em] uppercase ${
              showSubtitle ? 'text-xl' : 'text-[17px]'
            } ${wordmarkClass}`}
          >
            Faith Line
          </span>
          {showSubtitle && (
            <span
              className={`mt-1.5 text-[10px] font-medium tracking-[0.34em] uppercase ${subtitleClass}`}
            >
              Groceries
            </span>
          )}
        </span>
      )}
    </span>
  );
};
