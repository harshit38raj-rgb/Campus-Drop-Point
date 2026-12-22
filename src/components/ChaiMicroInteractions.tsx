import React, { useState } from 'react';

type ChaiCupBadgeProps = {
  isHovered?: boolean;
};

export const ChaiCupBadge: React.FC<ChaiCupBadgeProps> = ({ isHovered = false }) => {
  return (
    <div className="absolute top-3 right-3 flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-1 rounded-full shadow-xs pointer-events-none transition-all duration-300">
      {/* Inline SVG Chai Kulhad / Cup */}
      <svg className="w-4 h-4 text-amber-800" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 8h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6V8zm2 10h12v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-1zM20 9h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2V9z" />
      </svg>
      {/* Steam lines */}
      <div className="flex gap-0.5 items-end h-3 relative">
        <span className={`w-0.5 h-2.5 bg-amber-600 rounded-full ${isHovered ? 'animate-chai-steam' : 'opacity-70'}`} />
        <span className={`w-0.5 h-2 bg-amber-700 rounded-full ${isHovered ? 'animate-chai-steam' : 'opacity-70'}`} style={{ animationDelay: '0.2s' }} />
      </div>
    </div>
  );
};

type ChaiButtonContentProps = {
  label: string;
  isHovered?: boolean;
};

export const ChaiButtonContent: React.FC<ChaiButtonContentProps> = ({ label, isHovered }) => {
  return (
    <span className="flex items-center gap-2">
      <span>{label}</span>
      <span className={`inline-flex items-center transition-all duration-300 ${isHovered ? 'translate-x-1 opacity-100' : 'translate-x-0 opacity-80'}`}>
        <svg className="w-4 h-4 text-amber-200" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 8h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6V8zm2 10h12v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-1zM20 9h2a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2V9z" />
        </svg>
      </span>
    </span>
  );
};
