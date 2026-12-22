import React from 'react';

type DietDotProps = {
  dietType: 'Veg' | 'Non-Veg' | 'Jain';
  showLabel?: boolean;
  className?: string;
};

/**
 * Indian FSSAI-style dietary marker square with accessible text label.
 */
export const DietDot: React.FC<DietDotProps> = ({ dietType, showLabel = true, className = '' }) => {
  const styles =
    dietType === 'Veg'
      ? {
          box: 'border-emerald-700',
          dot: 'bg-emerald-700 rounded-full',
          text: 'text-emerald-800',
        }
      : dietType === 'Jain'
      ? {
          box: 'border-purple-700',
          dot: 'bg-purple-700 rounded-full',
          text: 'text-purple-800',
        }
      : {
          box: 'border-red-700',
          dot: 'bg-red-700 rounded-sm rotate-45',
          text: 'text-red-800',
        };

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${className}`}
      title={`${dietType} meal`}
    >
      <span
        aria-hidden="true"
        className={`w-3.5 h-3.5 rounded-[3px] border-2 bg-white inline-flex items-center justify-center shrink-0 ${styles.box}`}
      >
        <span className={`w-1.5 h-1.5 block ${styles.dot}`} />
      </span>
      {showLabel && (
        <span className={`text-xs font-bold leading-none ${styles.text}`}>{dietType}</span>
      )}
    </span>
  );
};
