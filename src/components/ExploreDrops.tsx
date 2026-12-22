import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Compass, Sparkles, X } from 'lucide-react';
import { Campus, MealCategory, MealDrop } from '../types';
import { MealCard } from './MealCard';
import { filterAndSortMealDrops, SortOption } from '../utils/mealHelpers';

type ExploreDropsProps = {
  mealDrops: MealDrop[];
  selectedCampus: Campus;
  onSelectDrop: (drop: MealDrop) => void;
  onOpenRecommender: () => void;
};

export const ExploreDrops: React.FC<ExploreDropsProps> = ({
  mealDrops,
  selectedCampus,
  onSelectDrop,
  onOpenRecommender,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MealCategory>('All');
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Non-Veg' | 'Jain'>('All');
  const [pureVegOnly, setPureVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const categories: MealCategory[] = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Budget Meals'];
  const dietOptions: Array<'All' | 'Veg' | 'Non-Veg' | 'Jain'> = ['All', 'Veg', 'Non-Veg', 'Jain'];

  const filteredDrops = useMemo(() => {
    return filterAndSortMealDrops(mealDrops, {
      campusId: selectedCampus.id,
      category: selectedCategory,
      searchQuery,
      sortBy,
      dietFilter,
      pureVegOnly,
    });
  }, [mealDrops, selectedCampus, selectedCategory, searchQuery, sortBy, dietFilter, pureVegOnly]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 bg-black/20 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-xs">
            <Compass className="w-4 h-4 shrink-0" />
            <span>Active Group Drops for {selectedCampus.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Today's Hot Meal Drops</h1>
          <p className="text-white/95 text-sm max-w-xl leading-relaxed">
            Join students from your college to unlock group discounts up to 38%. Orders close automatically when the timer expires or participant target is met.
          </p>
        </div>

        <button
          onClick={onOpenRecommender}
          className="bg-white hover:bg-orange-50 text-orange-900 font-bold px-6 py-3.5 min-h-[48px] rounded-2xl shadow-lg flex items-center gap-2 text-sm transition-colors active:scale-[0.98] whitespace-nowrap"
        >
          <Sparkles className="w-4 h-4 text-orange-700 shrink-0" />
          <span>Smart Recommender</span>
        </button>
      </div>

      {/* Search and Filters Toolbar */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-md border border-orange-100 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Input with Clear Button */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              aria-label="Search meals, restaurants, ingredients, or pickup spots"
              placeholder="Search meals, restaurants, or pickup spots..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-2xl pl-10 pr-10 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 flex items-center justify-center transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sorting Dropdown & Live Result Count */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            <span className="text-xs sm:text-sm text-gray-700 font-bold tabular-nums bg-orange-50 px-3 py-2 rounded-xl border border-orange-100">
              {filteredDrops.length} {filteredDrops.length === 1 ? 'meal found' : 'meals found'}
            </span>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-gray-600 shrink-0" />
              <label htmlFor="explore-sort" className="text-xs sm:text-sm text-gray-600 font-medium whitespace-nowrap">
                Sort:
              </label>
              <select
                id="explore-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-semibold text-gray-800"
              >
                <option value="popular">Most Popular</option>
                <option value="price">Lowest Price</option>
                <option value="closing">Closing Soon</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category & Pure Veg Only Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-orange-700 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Pure Veg Only Checkbox Toggle */}
            <label className="flex items-center gap-2 cursor-pointer bg-orange-50/80 px-3.5 py-2 min-h-[40px] rounded-xl border border-orange-200 shadow-xs">
              <input
                type="checkbox"
                checked={pureVegOnly}
                onChange={(e) => setPureVegOnly(e.target.checked)}
                className="w-4 h-4 text-orange-600 rounded border-gray-300 focus:ring-orange-500 cursor-pointer"
              />
              <span className="text-xs font-bold text-orange-950 whitespace-nowrap">Pure Veg Only</span>
            </label>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {dietOptions.map((diet) => {
                const isSelected = dietFilter === diet;
                const activeClass =
                  diet === 'Veg'
                    ? 'bg-emerald-700 text-white'
                    : diet === 'Jain'
                    ? 'bg-purple-700 text-white'
                    : diet === 'Non-Veg'
                    ? 'bg-red-700 text-white'
                    : 'bg-gray-900 text-white';
                return (
                  <button
                    key={diet}
                    onClick={() => setDietFilter(diet)}
                    className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                      isSelected ? activeClass : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {diet === 'All' ? 'All Diets' : diet}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Meal Cards Grid */}
      {filteredDrops.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDrops.map((drop) => (
            <MealCard key={drop.id} drop={drop} onSelectDrop={onSelectDrop} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-10 sm:p-12 text-center space-y-4 border border-orange-100 shadow-sm max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center mx-auto">
            <Compass className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">No meal drops found</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            No meal drops match your search or filters. Try a different word or clear filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setDietFilter('All');
              setPureVegOnly(false);
            }}
            className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-6 py-3 min-h-[44px] rounded-xl text-sm shadow-sm transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};
