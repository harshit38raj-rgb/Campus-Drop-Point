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
    size === 'sm' ? 'w-9 h-9' :
    size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';

  const textSize =
    size === 'sm' ? 'text-sm' :
    size === 'lg' ? 'text-xl' : 'text-base';

  return (
    <div className="flex items-center gap-2.5 group cursor-pointer shrink-0">
      {/* Updated Logo Graphic matching attached reference image */}
      <div className={`${dimensions} shrink-0 bg-white rounded-2xl flex items-center justify-center shadow-md border border-orange-200/80 group-hover:scale-105 transition-transform duration-200 relative overflow-hidden p-1`}>
        <img
          src="/public/assets/aistudio/image_9ff75df6.png"
          alt="Campus Drop Point Logo"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Wordmark matching updated logo aesthetic */}
      {showWordmark && variant !== 'icon-only' && (
        <div className="flex flex-col shrink-0">
          <div className="flex items-center gap-1 leading-tight whitespace-nowrap">
            <span className={`font-black tracking-tight text-[#0A192F] ${inverted ? 'text-white' : ''} ${textSize}`}>
              Campus
            </span>
            <span className={`font-black tracking-tight text-orange-600 ${textSize}`}>
              {variant === 'short' ? 'Drops' : 'Drop Point'}
            </span>
          </div>
          {size !== 'sm' && (
            <span className={`text-[10px] font-bold tracking-wide whitespace-nowrap text-emerald-800 ${inverted ? 'text-emerald-200' : ''}`}>
              Pick • Drop • Done
            </span>
          )}
        </div>
      )}
    </div>
  );
};
