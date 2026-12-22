import React from 'react';
import { Clock, Users, Star, ArrowRight } from 'lucide-react';
import { MealDrop } from '../types';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';
import { getProgressPercent } from '../utils/mealHelpers';

type MealCardProps = {
  drop: MealDrop;
  onSelectDrop: (drop: MealDrop) => void;
};

export const MealCard: React.FC<MealCardProps> = ({ drop, onSelectDrop }) => {
  const progressPercent = getProgressPercent(drop.currentParticipants, drop.targetParticipants);
  const isTargetReached = drop.currentParticipants >= drop.targetParticipants || drop.status === 'Target Reached';

  return (
    <article className="bg-white rounded-3xl overflow-hidden shadow-md border border-orange-100 hover:shadow-xl hover:border-orange-300 transition-all duration-200 flex flex-col justify-between group">
      <div>
        {/* Image & Badges */}
        <div className="relative aspect-[4/3] overflow-hidden bg-orange-50">
          <FoodImage
            src={drop.image}
            alt={drop.imageAlt || drop.title}
            category={drop.imageCategory}
            titleHint={drop.title}
            containerClassName="w-full h-full"
            imgClassName="group-hover:scale-105 transition-transform duration-300"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="bg-white/95 backdrop-blur-md text-orange-900 font-bold text-xs px-3 py-1 rounded-full shadow-xs">
              {drop.category}
            </span>
            <span className="bg-emerald-700 text-white font-bold text-xs px-3 py-1 rounded-full shadow-xs whitespace-nowrap">
              Save {drop.savingsPercent}%
            </span>
          </div>

          {/* Bottom image overlay info */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white text-xs">
            <div className="flex items-center gap-1 bg-black/65 backdrop-blur-xs px-2.5 py-1 rounded-full min-w-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
              <span className="font-bold tabular-nums">{drop.restaurantRating}</span>
              <span className="text-white/90 truncate">{drop.restaurantName}</span>
            </div>

            <div className="flex items-center gap-1 bg-black/65 backdrop-blur-xs px-2.5 py-1 rounded-full font-semibold whitespace-nowrap shrink-0">
              <Clock className="w-3.5 h-3.5 text-orange-300 shrink-0" />
              <span>{drop.closingTimeMinutes}m left</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <DietDot dietType={drop.dietType} />
              <span className="text-xs text-gray-600 font-medium truncate">
                Pickup: {drop.pickupPoint}
              </span>
            </div>

            <h3 className="font-bold text-gray-900 text-base leading-snug line-clamp-2 min-h-[2.75rem] group-hover:text-orange-700 transition-colors">
              {drop.title}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
              {drop.description}
            </p>
          </div>

          {/* Group Progress Bar */}
          <div className="space-y-1.5 bg-orange-50/70 p-3 rounded-2xl border border-orange-100">
            <div className="flex justify-between text-xs font-semibold gap-2 tabular-nums">
              <span className="text-gray-800 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-orange-700 shrink-0" />
                {drop.currentParticipants} joined
              </span>
              <span className={isTargetReached ? 'text-emerald-700 font-bold' : 'text-orange-800 font-bold'}>
                Target: {drop.targetParticipants} {isTargetReached ? '✓ Reached' : ''}
              </span>
            </div>

            <div
              className="w-full bg-orange-200/70 h-2 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${drop.title} participation progress`}
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isTargetReached ? 'bg-emerald-600' : 'bg-gradient-to-r from-orange-600 to-amber-500'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Price & CTA */}
      <div className="px-5 pb-5 pt-3 flex items-center justify-between gap-3 border-t border-gray-100">
        <div className="tabular-nums">
          <span className="text-xs sm:text-sm text-gray-500 line-through block leading-none">
            ₹{drop.originalPrice}
          </span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-2xl font-black text-gray-900">₹{drop.dropPrice}</span>
            <span className="text-xs text-gray-600 font-medium">/ meal</span>
          </div>
        </div>

        <button
          onClick={() => onSelectDrop(drop)}
          className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-5 py-3 min-h-[44px] rounded-xl shadow-sm flex items-center gap-1.5 text-sm transition-transform active:scale-[0.98] whitespace-nowrap"
        >
          <span>Join Drop</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
