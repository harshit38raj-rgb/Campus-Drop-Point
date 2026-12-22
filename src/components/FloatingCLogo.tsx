import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export const FloatingCLogo: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-50 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Floating Tooltip Card on Hover */}
      {isHovered && (
        <div className="absolute bottom-16 right-0 bg-gray-900 text-white rounded-2xl p-3.5 shadow-2xl border border-orange-500/30 w-64 text-xs space-y-1.5 animate-in fade-in zoom-in-95 duration-200 pointer-events-none">
          <div className="flex items-center gap-1.5 text-orange-400 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Meal Drops (C)</span>
          </div>
          <p className="text-gray-300 leading-relaxed">
            Swiggy Food for Thought 2.0 Challenge Prototype. Group food ordering for Indian campuses.
          </p>
        </div>
      )}

      {/* Floating Circular 'C' Button */}
      <button
        type="button"
        aria-label="Campus Meal Drops Prototype Badge"
        className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-500 text-white font-black text-xl lg:text-2xl shadow-xl border-2 border-white flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 active:scale-95 focus:outline-none focus:ring-4 focus:ring-orange-500/40"
      >
        <span className="drop-shadow-md">C</span>
      </button>
    </div>
  );
};
