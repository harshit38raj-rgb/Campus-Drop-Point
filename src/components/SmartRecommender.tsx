import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { MealDrop } from '../types';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';

type SmartRecommenderProps = {
  mealDrops: MealDrop[];
  onSelectDrop: (drop: MealDrop) => void;
  onClose: () => void;
};

export const SmartRecommender: React.FC<SmartRecommenderProps> = ({
  mealDrops,
  onSelectDrop,
  onClose,
}) => {
  const [budget, setBudget] = useState<'under_80' | '80_120' | '120_180'>('80_120');
  const [preference, setPreference] = useState<'Veg' | 'Non-Veg' | 'Jain'>('Veg');
  const [mealTime, setMealTime] = useState<'Lunch' | 'Dinner' | 'Snacks' | 'Breakfast'>('Lunch');
  const [taste, setTaste] = useState<'Spicy' | 'Healthy' | 'Comfort Food'>('Healthy');

  const [recommended, setRecommended] = useState<MealDrop | null>(null);

  const handleRecommend = (e: React.FormEvent) => {
    e.preventDefault();
    const budgetOk = (price: number) =>
      budget === 'under_80'
        ? price <= 90
        : budget === '80_120'
        ? price > 90 && price <= 130
        : price > 120;

    // Prioritize exact diet + category + budget match, then gracefully broaden
    const exactMatch = mealDrops.find(
      (d) =>
        d.dietType === preference &&
        (d.category === mealTime || d.secondaryCategory === mealTime) &&
        budgetOk(d.dropPrice)
    );
    const dietAndTime = mealDrops.find(
      (d) =>
        d.dietType === preference &&
        (d.category === mealTime || d.secondaryCategory === mealTime || d.category === 'Budget Meals')
    );
    const dietOnly = mealDrops.find((d) => d.dietType === preference);

    setRecommended(exactMatch || dietAndTime || dietOnly || mealDrops[0]);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recommender-title"
    >
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-orange-100 relative">
        <button
          onClick={onClose}
          aria-label="Close smart recommender"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 font-bold transition-colors"
        >
          ✕
        </button>

        <div className="space-y-6">
          <div className="space-y-2 text-center pr-8 pl-8 sm:px-0">
            <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-orange-700" />
              <span>Smart Meal Recommender</span>
            </span>
            <h2 id="recommender-title" className="text-2xl font-black text-gray-900">
              Not sure what to eat today?
            </h2>
            <p className="text-sm text-gray-600">
              Select your preferences below and we'll match you with the best campus meal drop instantly.
            </p>
          </div>

          {!recommended ? (
            <form onSubmit={handleRecommend} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs sm:text-sm font-bold text-gray-800 block">Budget Range</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'under_80', label: 'Under ₹90' },
                    { id: '80_120', label: '₹90 - ₹130' },
                    { id: '120_180', label: '₹120+' },
                  ].map((b) => (
                    <button
                      type="button"
                      key={b.id}
                      onClick={() => setBudget(b.id as typeof budget)}
                      className={`py-2.5 px-3 min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                        budget === b.id
                          ? 'bg-orange-700 text-white border-orange-700 shadow-sm'
                          : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-orange-50'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs sm:text-sm font-bold text-gray-800 block">Dietary Preference</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Veg', 'Non-Veg', 'Jain'] as const).map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPreference(p)}
                      className={`py-2.5 px-3 min-h-[44px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                        preference === p
                          ? 'bg-orange-700 text-white border-orange-700 shadow-sm'
                          : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-orange-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rec-time" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Meal Time
                </label>
                <select
                  id="rec-time"
                  value={mealTime}
                  onChange={(e) => setMealTime(e.target.value as typeof mealTime)}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-900"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Dinner">Dinner</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="rec-taste" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Taste Profile
                </label>
                <select
                  id="rec-taste"
                  value={taste}
                  onChange={(e) => setTaste(e.target.value as typeof taste)}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-900"
                >
                  <option value="Healthy">Healthy & Wholesome</option>
                  <option value="Spicy">Spicy & Flavorful</option>
                  <option value="Comfort Food">Comfort Food</option>
                </select>
              </div>

              <p className="text-xs text-gray-500 text-center italic">
                * This recommendation uses demo rules and sample meal data.
              </p>

              <button
                type="submit"
                className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-3.5 min-h-[48px] rounded-2xl shadow-lg transition-colors text-sm flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Find My Perfect Meal Drop</span>
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="bg-orange-50 border border-orange-200 rounded-2xl overflow-hidden">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <FoodImage
                    src={recommended.image}
                    alt={recommended.imageAlt || recommended.title}
                    category={recommended.imageCategory}
                    titleHint={recommended.title}
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="p-4 text-center space-y-1.5">
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs font-bold text-orange-800 uppercase">Top Recommended For You</span>
                    <DietDot dietType={recommended.dietType} />
                  </div>
                  <h3 className="text-lg font-black text-gray-900 leading-snug">{recommended.title}</h3>
                  <p className="text-sm text-gray-700 tabular-nums">
                    {recommended.restaurantName} · <strong>₹{recommended.dropPrice}</strong>{' '}
                    <span className="text-gray-500 line-through text-xs">₹{recommended.originalPrice}</span>{' '}
                    <span className="text-emerald-800 font-bold">(Save {recommended.savingsPercent}%)</span>
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setRecommended(null)}
                  className="w-1/2 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-3 min-h-[48px] rounded-xl text-sm transition-colors"
                >
                  Adjust Preferences
                </button>
                <button
                  onClick={() => {
                    onSelectDrop(recommended);
                    onClose();
                  }}
                  className="w-1/2 bg-orange-700 hover:bg-orange-800 text-white font-bold py-3 min-h-[48px] rounded-xl text-sm shadow-md transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Join This Drop</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
