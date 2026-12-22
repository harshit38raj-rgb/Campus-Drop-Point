import React from 'react';

type SharedBowlLogoProps = {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  variant?: 'full' | 'short' | 'icon-only';
  inverted?: boolean;
};

export const SharedBowlLogo: React.FC<SharedBowlLogoProps> = ({
  size = 'md',
  showWordmark = true,
  variant = 'full',
  inverted = false,
}) => {
  const dimensions =
    size === 'sm' ? 'w-8 h-8' :
    size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';

  const textSize =
    size === 'sm' ? 'text-sm' :
    size === 'lg' ? 'text-xl' : 'text-base';

  return (
    <div className="flex items-center gap-2.5 group cursor-pointer shrink-0">
      {/* Custom Vector SVG Logo Mark (No image dependency) */}
      <div className={`${dimensions} shrink-0 bg-gradient-to-tr from-[#0B3C29] via-emerald-800 to-orange-600 rounded-2xl flex items-center justify-center shadow-md shadow-orange-500/25 group-hover:scale-105 transition-transform duration-200 relative overflow-hidden p-1.5`}>
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Map Pin / Drop Icon background */}
          <path
            d="M18 3C12.4772 3 8 7.47715 8 13C8 19.5 18 31 18 31C18 31 28 19.5 28 13C28 7.47715 23.5228 3 18 3Z"
            fill="#EA580C"
            className="drop-shadow-sm"
          />
          <circle cx="18" cy="12" r="6" fill="#FFF9F4" />
          {/* Graduation Cap in center */}
          <path
            d="M18 9L23 11.5L18 14L13 11.5L18 9Z"
            fill="#0B3C29"
          />
          <path
            d="M14.5 13.5V16.5C14.5 18 16.5 19 18 19C19.5 19 21.5 18 21.5 16.5V13.5"
            stroke="#0B3C29"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M22.5 12.5V16"
            stroke="#0B3C29"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Green accent dot for savings */}
          <circle cx="27" cy="6" r="3" fill="#10B981" stroke="#FFF9F4" strokeWidth="1" />
        </svg>
      </div>

      {/* Wordmark */}
      {showWordmark && variant !== 'icon-only' && (
        <div className="flex flex-col shrink-0">
          <div className="flex items-center gap-1 leading-tight whitespace-nowrap">
            <span className={`font-black tracking-tight ${inverted ? 'text-white' : 'text-gray-900'} ${textSize}`}>
              Campus
            </span>
            <span className={`font-black tracking-tight ${inverted ? 'text-orange-400' : 'text-orange-600'} ${textSize}`}>
              {variant === 'short' ? 'Drops' : 'Drop Point'}
            </span>
          </div>
          {size !== 'sm' && (
            <span className={`text-[10px] font-bold tracking-wide whitespace-nowrap ${inverted ? 'text-emerald-300' : 'text-emerald-800'}`}>
              Pick • Drop • Done
            </span>
          )}
        </div>
      )}
    </div>
  );
};
