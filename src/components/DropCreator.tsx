import React, { useState } from 'react';
import { PlusCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { Campus, MealDrop, FoodImageCategory } from '../types';
import { DROP_CREATOR_IMAGE_PRESETS } from '../data/foodImages';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';

type DropCreatorProps = {
  selectedCampus: Campus;
  onAddDrop: (newDrop: MealDrop) => void;
  onNavigateExplore: () => void;
};

export const DropCreator: React.FC<DropCreatorProps> = ({
  selectedCampus,
  onAddDrop,
  onNavigateExplore,
}) => {
  const [title, setTitle] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [category, setCategory] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks' | 'Budget Meals'>('Lunch');
  const [originalPrice, setOriginalPrice] = useState(160);
  const [dropPrice, setDropPrice] = useState(109);
  const [targetParticipants, setTargetParticipants] = useState(25);
  const [pickupPoint, setPickupPoint] = useState(selectedCampus.pickupPoints[0] || 'Main Gate');
  const [closingTimeMinutes] = useState(60);
  const [description, setDescription] = useState('');
  const [dietType, setDietType] = useState<'Veg' | 'Non-Veg' | 'Jain'>('Veg');
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [formError, setFormError] = useState('');
  const [successCreated, setSuccessCreated] = useState(false);

  const selectedPreset = DROP_CREATOR_IMAGE_PRESETS[selectedPresetIndex];
  const savingsPercent =
    originalPrice > 0 ? Math.max(0, Math.round(((originalPrice - dropPrice) / originalPrice) * 100)) : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !restaurantName.trim()) {
      setFormError('Please fill in both the meal title and restaurant name.');
      return;
    }
    setFormError('');

    const newDrop: MealDrop = {
      id: `drop-${Date.now()}`,
      title: title.trim(),
      restaurantName: restaurantName.trim(),
      restaurantRating: 4.6,
      category,
      originalPrice: Number(originalPrice),
      dropPrice: Number(dropPrice),
      savingsPercent: savingsPercent > 0 ? savingsPercent : 30,
      currentParticipants: 1,
      targetParticipants: Number(targetParticipants),
      closingTimeMinutes: Number(closingTimeMinutes),
      pickupPoint,
      pickupSlot: category === 'Breakfast' ? '8:30 AM - 8:45 AM' : category === 'Dinner' ? '8:00 PM - 8:15 PM' : '1:15 PM - 1:30 PM',
      image: selectedPreset.url,
      imageAlt: `${title.trim()} — ${selectedPreset.alt}`,
      imageCategory: selectedPreset.category as FoodImageCategory,
      description: description.trim() || `Student created ${category.toLowerCase()} meal drop for hostel group orders.`,
      ingredients: ['Fresh ingredients', 'Chef special spices'],
      dietType,
      allergens: ['May contain dairy or gluten — confirm with restaurant'],
      campusId: selectedCampus.id,
      status: 'Active',
      isUserCreated: true,
      creatorName: 'Neha Gupta',
    };

    onAddDrop(newDrop);
    setSuccessCreated(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-black/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xs">
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>Student Community Feature</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black">Create a Campus Meal Drop</h1>
        <p className="text-white/95 text-sm leading-relaxed">
          Want a specific meal from a local restaurant delivered to your hostel quad? Create a group drop and invite fellow students to join.
        </p>
      </div>

      {successCreated ? (
        <div className="bg-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl border border-orange-100 max-w-lg mx-auto">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="inline-block bg-emerald-50 text-emerald-800 font-bold text-xs px-3 py-1 rounded-full">
              Successfully Published!
            </span>
            <h2 className="text-2xl font-black text-gray-900">Your Meal Drop is Live!</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Your drop has been posted to <strong>{selectedCampus.name}</strong> Explore feed. Other students can now join your group order!
            </p>
          </div>

          <button
            onClick={onNavigateExplore}
            className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-3.5 min-h-[48px] rounded-2xl shadow-lg transition-colors text-sm"
          >
            View in Explore Drops Feed
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-100 space-y-5">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-3">Meal Drop Details</h3>

            {formError && (
              <div className="bg-red-50 border border-red-200 text-red-800 text-sm font-medium px-4 py-2.5 rounded-xl">
                {formError}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="dc-title" className="text-xs sm:text-sm font-bold text-gray-800 block">
                Meal Title
              </label>
              <input
                id="dc-title"
                type="text"
                required
                placeholder="e.g. Veg Biryani Combo"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="dc-rest" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Restaurant Name
                </label>
                <input
                  id="dc-rest"
                  type="text"
                  required
                  placeholder="e.g. Campus Kitchen"
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dc-cat" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Category
                </label>
                <select
                  id="dc-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as typeof category)}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-900"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snacks">Snacks</option>
                  <option value="Budget Meals">Budget Meals</option>
                </select>
              </div>
            </div>

            {/* Matching photo picker */}
            <div className="space-y-2">
              <label htmlFor="dc-photo" className="text-xs sm:text-sm font-bold text-gray-800 block">
                Matching Food Photo
              </label>
              <select
                id="dc-photo"
                value={selectedPresetIndex}
                onChange={(e) => setSelectedPresetIndex(Number(e.target.value))}
                className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-900"
              >
                {DROP_CREATOR_IMAGE_PRESETS.map((preset, idx) => (
                  <option key={preset.label} value={idx}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="dc-orig" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Regular Price (₹)
                </label>
                <input
                  id="dc-orig"
                  type="number"
                  required
                  min="50"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(Number(e.target.value))}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm tabular-nums"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dc-drop" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Drop Price (₹)
                </label>
                <input
                  id="dc-drop"
                  type="number"
                  required
                  min="30"
                  value={dropPrice}
                  onChange={(e) => setDropPrice(Number(e.target.value))}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm tabular-nums"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dc-target" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Target Students
                </label>
                <input
                  id="dc-target"
                  type="number"
                  required
                  min="5"
                  max="100"
                  value={targetParticipants}
                  onChange={(e) => setTargetParticipants(Number(e.target.value))}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="dc-pickup" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Campus Pickup Point
                </label>
                <select
                  id="dc-pickup"
                  value={pickupPoint}
                  onChange={(e) => setPickupPoint(e.target.value)}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-900"
                >
                  {selectedCampus.pickupPoints.map((pt, i) => (
                    <option key={i} value={pt}>
                      {pt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dc-diet" className="text-xs sm:text-sm font-bold text-gray-800 block">
                  Dietary Tag
                </label>
                <select
                  id="dc-diet"
                  value={dietType}
                  onChange={(e) => setDietType(e.target.value as typeof dietType)}
                  className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-900"
                >
                  <option value="Veg">Veg</option>
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Jain">Jain</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="dc-desc" className="text-xs sm:text-sm font-bold text-gray-800 block">
                Description & Highlights
              </label>
              <textarea
                id="dc-desc"
                rows={3}
                placeholder="Mention why this meal is great for group ordering..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-orange-700 hover:bg-orange-800 text-white font-bold py-3.5 min-h-[48px] rounded-2xl shadow-lg transition-colors text-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publish Meal Drop to Campus Feed</span>
            </button>
          </form>

          {/* Live Preview Card */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Live Preview Card</h3>

            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-orange-100 p-5 space-y-4">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-orange-50">
                <FoodImage
                  src={selectedPreset.url}
                  alt={title || selectedPreset.alt}
                  category={selectedPreset.category}
                  containerClassName="w-full h-full"
                />
                <div className="absolute top-3 left-3 bg-white/95 text-orange-900 text-xs font-bold px-2.5 py-1 rounded-full">
                  {category}
                </div>
                <div className="absolute top-3 right-3 bg-emerald-700 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  Save {savingsPercent > 0 ? savingsPercent : 30}%
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <DietDot dietType={dietType} showLabel={false} />
                    <span className="font-bold text-orange-700 truncate">
                      {restaurantName || 'Restaurant Name'}
                    </span>
                  </div>
                  <span className="text-gray-600 truncate">{pickupPoint}</span>
                </div>
                <h4 className="font-bold text-gray-900 text-base leading-snug">
                  {title || 'Your Meal Title Preview'}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {description || 'Meal description will appear here...'}
                </p>
              </div>

              <div className="bg-orange-50/70 p-3 rounded-2xl border border-orange-100 flex justify-between items-center text-xs sm:text-sm tabular-nums">
                <span className="font-semibold text-gray-800">Target: {targetParticipants} Students</span>
                <span className="text-orange-800 font-bold">1/{targetParticipants} joined</span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <div className="tabular-nums">
                  <span className="text-xs text-gray-500 line-through">₹{originalPrice}</span>
                  <p className="text-xl font-black text-gray-900">
                    ₹{dropPrice} <span className="text-xs font-normal text-gray-600">/ drop</span>
                  </p>
                </div>
                <span className="bg-orange-700 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl">
                  Join Drop
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
