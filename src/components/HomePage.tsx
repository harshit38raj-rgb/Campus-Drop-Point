import React, { useState } from 'react';
import { Search, MapPin, ChevronDown, Clock, Users, ArrowRight, Sparkles, Flame } from 'lucide-react';
import { Campus, MealDrop, UserProfile } from '../types';
import { SharedBowlLogo } from './SharedBowlLogo';
import { CinematicVideoSection } from './CinematicVideoSection';
import { FoodImage } from './FoodImage';
import { DietDot } from './DietDot';
import { FOOD_IMAGES } from '../data/foodImages';
import { getProgressPercent } from '../utils/mealHelpers';
import { CampusLeafletMap } from './v2/CampusLeafletMap';

type HomePageProps = {
  setActiveTab: (tab: string) => void;
  selectedCampus: Campus;
  onSelectCampus: () => void;
  mealDrops: MealDrop[];
  onSelectDrop: (drop: MealDrop) => void;
  userProfile: UserProfile;
  onOpenRecommender: () => void;
};

export const HomePage: React.FC<HomePageProps> = ({
  setActiveTab,
  selectedCampus,
  onSelectCampus,
  mealDrops,
  onSelectDrop,
  userProfile,
  onOpenRecommender,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [restaurantFilter, setRestaurantFilter] = useState<string>('All');

  const foodCategories = [
    { name: 'All', image: FOOD_IMAGES.studentLunchCombo, category: 'thali' as const, alt: 'Student lunch thali combo with dal makhani, paneer curry, and rotis' },
    { name: 'Meals', image: FOOD_IMAGES.vegCurryRice, category: 'thali' as const, alt: 'Homestyle vegetable curry and steamed basmati rice' },
    { name: 'Burger', image: FOOD_IMAGES.vegBurgerFries, category: 'burger' as const, alt: 'Crispy veg burger with golden fries' },
    { name: 'Pizza', image: FOOD_IMAGES.margheritaPizza, category: 'pizza' as const, alt: 'Margherita cheese pizza slices' },
    { name: 'Biryani', image: FOOD_IMAGES.chickenBiryaniBowl, category: 'biryani' as const, alt: 'Saffron biryani served in a metal bowl' },
    { name: 'South Indian', image: FOOD_IMAGES.masalaDosaCombo, category: 'dosa' as const, alt: 'Golden masala dosa with sambar and chutneys' },
    { name: 'Thali', image: FOOD_IMAGES.northIndianThali, category: 'thali' as const, alt: 'North Indian vegetarian thali platter' },
    { name: 'Snacks', image: FOOD_IMAGES.samosaSnacks, category: 'snacks' as const, alt: 'Crispy golden samosas with mint chutney' },
    { name: 'Desserts', image: FOOD_IMAGES.dessertsGulabJamun, category: 'dessert' as const, alt: 'Warm golden gulab jamun in sugar syrup' },
  ];

  const studentBudgetItems = [
    {
      id: 'b-1',
      name: 'Masala Vada Pav',
      restaurant: 'Campus Canteen',
      price: 59,
      originalPrice: 89,
      rating: 4.4,
      image: FOOD_IMAGES.vadaPav,
      category: 'snacks' as const,
      alt: 'Spiced potato vada pav with charred green chili and mint chutney',
      dietType: 'Veg' as const,
    },
    {
      id: 'b-2',
      name: 'Grilled Veg Sandwich',
      restaurant: 'Cafe 99',
      price: 79,
      originalPrice: 110,
      rating: 4.6,
      image: FOOD_IMAGES.grilledSandwich,
      category: 'snacks' as const,
      alt: 'Toasted grilled vegetable and corn sandwich with chutneys',
      dietType: 'Veg' as const,
    },
    {
      id: 'b-3',
      name: 'Mini Veg Thali',
      restaurant: 'Campus Kitchen',
      price: 99,
      originalPrice: 149,
      rating: 4.5,
      image: FOOD_IMAGES.jainVegThali,
      category: 'thali' as const,
      alt: 'Mini vegetarian thali with dal, sabzi, rotis, and buttermilk',
      dietType: 'Veg' as const,
    },
    {
      id: 'b-4',
      name: 'Paneer Rice Bowl',
      restaurant: 'Bowl Nation',
      price: 119,
      originalPrice: 149,
      rating: 4.7,
      image: FOOD_IMAGES.paneerRiceBowl,
      category: 'bowl' as const,
      alt: 'Spiced rice bowl with seared paneer cubes and bell peppers',
      dietType: 'Veg' as const,
    },
  ];

  const regularRestaurants = [
    {
      id: 'r-1',
      name: 'Bowl Nation Express',
      cuisine: 'Healthy Bowls, Rice, Salads',
      rating: 4.7,
      time: '20-25 mins',
      offer: '60% OFF up to ₹120',
      image: FOOD_IMAGES.healthySaladBowl,
      category: 'bowl' as const,
      alt: 'Colorful fresh healthy veggie bowl from Bowl Nation Express',
    },
    {
      id: 'r-2',
      name: 'Biryani House & More',
      cuisine: 'Biryani, Mughlai, Kebabs',
      rating: 4.5,
      time: '25-30 mins',
      offer: '₹100 OFF above ₹399',
      image: FOOD_IMAGES.chickenDumBiryani,
      category: 'biryani' as const,
      alt: 'Clay pot royal dum chicken biryani from Biryani House & More',
    },
    {
      id: 'r-3',
      name: 'Dosa Hub South',
      cuisine: 'South Indian, Dosa, Idli',
      rating: 4.6,
      time: '15-20 mins',
      offer: 'Free Delivery',
      image: FOOD_IMAGES.southIndianIdliMeal,
      category: 'dosa' as const,
      alt: 'Steamed idlis with coconut chutney on banana leaf from Dosa Hub South',
    },
    {
      id: 'r-4',
      name: 'Campus Kitchen & Thalis',
      cuisine: 'North Indian, Thali, Home Food',
      rating: 4.4,
      time: '20-25 mins',
      offer: '40% OFF up to ₹80',
      image: FOOD_IMAGES.choleBhaturePlate,
      category: 'thali' as const,
      alt: 'Chole bhature plate with pickled onions from Campus Kitchen',
    },
  ];

  const featuredDrop: MealDrop = mealDrops.find((d) => d.id === 'drop-1') || mealDrops[0];
  const heroProgress = getProgressPercent(featuredDrop.currentParticipants, featuredDrop.targetParticipants);
  const heroSavingsRupees = featuredDrop.originalPrice - featuredDrop.dropPrice;

  const filteredHomeDrops = mealDrops.filter((d) => {
    const matchesDiet = !vegOnly || d.dietType === 'Veg' || d.dietType === 'Jain';
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      d.title.toLowerCase().includes(q) ||
      d.restaurantName.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q);
    return matchesDiet && matchesQuery;
  });

  const filteredRestaurants = regularRestaurants.filter((r) => {
    if (restaurantFilter === 'Fast Delivery') return r.time.startsWith('15') || r.time.startsWith('20');
    if (restaurantFilter === 'Highly Rated') return r.rating >= 4.6;
    if (restaurantFilter === 'Best Offers') return r.offer.includes('OFF');
    return true;
  });

  return (
    <div className="space-y-10 sm:space-y-12 pb-24 lg:pb-16">


      {/* 2. SEARCH BAR & VEG TOGGLE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-20">
        <div className="bg-white rounded-3xl p-3 sm:p-4 shadow-xl border border-orange-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              aria-label="Search meals, restaurants, biryani"
              placeholder="Search meals, restaurants, biryani..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] bg-gray-50 border border-gray-200 rounded-2xl pl-11 pr-4 py-2.5 text-sm font-medium text-gray-900 placeholder:text-gray-500 focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end">
            <label className="flex items-center gap-2 cursor-pointer min-h-[44px] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-emerald-900 transition-colors whitespace-nowrap">
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
                className="w-4 h-4 accent-emerald-700 rounded"
              />
              <span>Pure Veg Only</span>
            </label>

            <button
              onClick={onOpenRecommender}
              className="min-h-[44px] bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-900 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors active:scale-[0.98] whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-orange-700 shrink-0" />
              <span>Smart Recommender</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. FOOD CATEGORY NAVIGATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg sm:text-xl font-black text-gray-900">What's on your mind, Hungry Student?</h3>
          <button
            onClick={() => setActiveTab('explore')}
            className="text-sm font-bold text-orange-700 hover:text-orange-800 whitespace-nowrap min-h-[44px] inline-flex items-center"
          >
            See All →
          </button>
        </div>

        <div className="flex items-start gap-4 overflow-x-auto pb-2 scrollbar-none">
          {foodCategories.map((cat, idx) => {
            const isSelected = activeCategory === cat.name;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActiveCategory(cat.name);
                  setActiveTab('explore');
                }}
                className="flex flex-col items-center gap-2 shrink-0 group focus:outline-none w-20"
              >
                <div
                  className={`w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 transition-transform duration-200 group-hover:scale-105 ${
                    isSelected
                      ? 'border-orange-700 shadow-md shadow-orange-500/25'
                      : 'border-gray-200 group-hover:border-orange-300'
                  }`}
                >
                  <FoodImage
                    src={cat.image}
                    alt={cat.alt}
                    category={cat.category}
                    containerClassName="w-full h-full"
                    imgClassName="group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span
                  className={`text-xs font-bold text-center leading-tight ${
                    isSelected ? 'text-orange-700' : 'text-gray-800'
                  }`}
                >
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. MAIN HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-600 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 bg-black/25 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs">
                <Flame className="w-4 h-4 text-amber-200 shrink-0" />
                <span>TODAY'S CAMPUS MEAL DROPS • SWIGGY INNOVATION CHALLENGE</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1] text-balance">
                Your Campus. Your Food. <span className="text-amber-100">Your Savings.</span>
              </h1>

              <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-xl">
                Why order alone when your entire campus can eat together and save more? Join scheduled meal drops and unlock group pricing.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onSelectDrop(featuredDrop)}
                  className="bg-white hover:bg-orange-50 text-orange-900 font-extrabold px-6 sm:px-7 py-3 min-h-[48px] rounded-2xl shadow-lg transition-transform active:scale-[0.98] flex items-center gap-2 text-sm"
                >
                  <Sparkles className="w-4 h-4 text-orange-700 shrink-0" />
                  <span>JOIN MEAL DROP (₹{featuredDrop.dropPrice})</span>
                </button>

                <button
                  onClick={() => setActiveTab('explore')}
                  className="bg-black/35 hover:bg-black/45 text-white font-bold px-6 py-3 min-h-[48px] rounded-2xl border border-white/25 transition-colors text-sm active:scale-[0.98]"
                >
                  Explore All Drops →
                </button>
              </div>

              <p className="text-xs text-white/90 pt-1 font-medium">
                More campus participation unlocks better group deals and consolidated delivery.
              </p>
            </div>

            {/* Featured Hero Meal Drop Card (Veg Biryani Combo) */}
            <div className="lg:col-span-6">
              <div className="bg-white text-gray-900 rounded-3xl p-4 sm:p-6 shadow-2xl border border-orange-100 space-y-4">
                <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-orange-50">
                  <FoodImage
                    src={featuredDrop.image}
                    alt={featuredDrop.imageAlt || featuredDrop.title}
                    category={featuredDrop.imageCategory}
                    titleHint={featuredDrop.title}
                    loading="eager"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-orange-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {featuredDrop.category} Drop
                  </div>
                  <div className="absolute top-3 right-3 bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    Save ₹{heroSavingsRupees} ({featuredDrop.savingsPercent}% OFF)
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-gray-600">
                    <div className="flex items-center gap-2 min-w-0">
                      <DietDot dietType={featuredDrop.dietType} />
                      <span className="truncate">{featuredDrop.restaurantName}</span>
                    </div>
                    <span className="text-orange-700 flex items-center gap-1 whitespace-nowrap font-bold">
                      <Clock className="w-3.5 h-3.5 shrink-0" /> Closing in {featuredDrop.closingTimeMinutes}m
                    </span>
                  </div>

                  <h3 className="font-extrabold text-gray-900 text-base sm:text-lg leading-snug break-words">
                    {featuredDrop.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                    {featuredDrop.description}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="space-y-2 bg-orange-50 p-3.5 rounded-2xl border border-orange-100">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold gap-2">
                    <span className="text-gray-800 flex items-center gap-1.5 tabular-nums">
                      <Users className="w-4 h-4 text-orange-700 shrink-0" />
                      {featuredDrop.currentParticipants} Students Joined
                    </span>
                    <span className="text-orange-800 font-bold tabular-nums whitespace-nowrap">
                      Target: {featuredDrop.targetParticipants}
                    </span>
                  </div>
                  <div
                    className="w-full bg-orange-200/80 h-2.5 rounded-full overflow-hidden"
                    role="progressbar"
                    aria-valuenow={heroProgress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Group drop participation progress"
                  >
                    <div
                      className="bg-gradient-to-r from-orange-600 to-amber-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${heroProgress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="min-w-0">
                    <span className="text-xs sm:text-sm text-gray-500 line-through tabular-nums">
                      ₹{featuredDrop.originalPrice}
                    </span>
                    <p className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight tabular-nums">
                      ₹{featuredDrop.dropPrice}{' '}
                      <span className="text-xs sm:text-sm font-medium text-gray-600">/ meal</span>
                    </p>
                  </div>

                  <button
                    onClick={() => onSelectDrop(featuredDrop)}
                    className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-5 sm:px-6 py-3 min-h-[48px] rounded-2xl shadow-md text-sm transition-transform active:scale-[0.98] flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span>Join Meal Drop</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CINEMATIC FOOD VIDEO SECTION (unchanged video & poster) */}
      <CinematicVideoSection onJoinDrop={onSelectDrop} />

      {/* LIVE CAMPUS MAP SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-200 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-orange-100 pb-4">
            <div>
              <span className="bg-orange-100 text-orange-900 font-bold text-xs px-3 py-1 rounded-full inline-block mb-1">
                OpenStreetMap &amp; Leaflet Live Tracking
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                Explore {selectedCampus.name} Pickup Nodes &amp; Demand Zones
              </h3>
            </div>
            <p className="text-xs text-gray-500 max-w-xs">
              Real-time map view of designated campus pickup points, active partner restaurants, and walking routes.
            </p>
          </div>

          <CampusLeafletMap />
        </div>
      </section>

      {/* 5. AVAILABLE MEAL DROP CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-orange-800 uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full border border-orange-200 inline-block">
              Active Group Drops {vegOnly ? '(Pure Veg)' : ''}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">More Campus Meal Deals</h3>
          </div>
          <button
            onClick={() => setActiveTab('explore')}
            className="text-sm font-bold text-orange-700 hover:text-orange-800 min-h-[44px] inline-flex items-center whitespace-nowrap"
          >
            View All ({filteredHomeDrops.length}) →
          </button>
        </div>

        {filteredHomeDrops.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredHomeDrops.slice(0, 4).map((drop) => {
              const progress = getProgressPercent(drop.currentParticipants, drop.targetParticipants);
              return (
                <article
                  key={drop.id}
                  onClick={() => onSelectDrop(drop)}
                  className="bg-white rounded-3xl overflow-hidden shadow-md border border-orange-100 hover:shadow-xl hover:border-orange-300 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-orange-50">
                      <FoodImage
                        src={drop.image}
                        alt={drop.imageAlt || drop.title}
                        category={drop.imageCategory}
                        titleHint={drop.title}
                        containerClassName="w-full h-full"
                        imgClassName="group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3 bg-emerald-700 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-xs">
                        Save {drop.savingsPercent}%
                      </div>
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-xs text-white text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-orange-300 shrink-0" /> {drop.closingTimeMinutes}m left
                      </div>
                    </div>

                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-gray-600">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <DietDot dietType={drop.dietType} showLabel={false} />
                          <span className="truncate font-medium">{drop.restaurantName}</span>
                        </div>
                        <span className="text-emerald-800 font-bold whitespace-nowrap tabular-nums">
                          ★ {drop.restaurantRating}
                        </span>
                      </div>

                      <h4 className="font-bold text-gray-900 text-sm sm:text-base leading-snug line-clamp-2 min-h-[2.6rem] group-hover:text-orange-700 transition-colors">
                        {drop.title}
                      </h4>

                      <div className="space-y-1.5 bg-orange-50/70 p-2.5 rounded-xl border border-orange-100/80">
                        <div className="flex justify-between text-xs font-semibold text-gray-800 tabular-nums">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-orange-700" /> {drop.currentParticipants} joined
                          </span>
                          <span className="text-orange-800 font-bold">Target: {drop.targetParticipants}</span>
                        </div>
                        <div className="w-full bg-orange-200/70 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-orange-600 h-full rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-3 flex items-center justify-between gap-3 border-t border-gray-100">
                    <div className="tabular-nums">
                      <span className="text-xs text-gray-500 line-through block leading-none">
                        ₹{drop.originalPrice}
                      </span>
                      <p className="text-xl font-black text-gray-900 mt-0.5">₹{drop.dropPrice}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectDrop(drop);
                      }}
                      className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm shadow-sm transition-transform active:scale-[0.98] whitespace-nowrap"
                    >
                      Join Drop
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 text-center border border-orange-100 space-y-3">
            <h4 className="font-bold text-gray-900 text-base">No matching meal drops</h4>
            <p className="text-sm text-gray-600">Try clearing your search or turning off the Pure Veg filter.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setVegOnly(false);
              }}
              className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-5 py-2.5 min-h-[44px] rounded-xl text-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* 6. PROMOTIONAL BANNERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between gap-4 overflow-hidden">
            <div className="space-y-3 z-10 flex-1 min-w-0">
              <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                STUDENT SPECIAL
              </span>
              <h3 className="text-lg sm:text-xl font-black leading-snug">College Lunch Fest • Flat 40% Off</h3>
              <button
                onClick={() => setActiveTab('explore')}
                className="bg-white hover:bg-purple-50 text-purple-950 font-bold px-5 py-2.5 min-h-[44px] rounded-xl text-sm shadow-md transition-colors active:scale-[0.98]"
              >
                Order Now
              </button>
            </div>
            <FoodImage
              src={FOOD_IMAGES.chickenBiryaniBowl}
              alt="Steaming saffron biryani bowl from College Lunch Fest"
              category="biryani"
              containerClassName="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl shadow-md shrink-0"
            />
          </div>

          <div className="bg-gradient-to-r from-emerald-900 to-teal-900 rounded-3xl p-6 text-white shadow-xl flex items-center justify-between gap-4 overflow-hidden">
            <div className="space-y-3 z-10 flex-1 min-w-0">
              <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                REFERRAL BONUS
              </span>
              <h3 className="text-lg sm:text-xl font-black leading-snug">Invite Hostel Friends & Earn 30 Points</h3>
              <button
                onClick={() => setActiveTab('rewards')}
                className="bg-white hover:bg-emerald-50 text-emerald-950 font-bold px-5 py-2.5 min-h-[44px] rounded-xl text-sm shadow-md transition-colors active:scale-[0.98]"
              >
                Invite Now
              </button>
            </div>
            <FoodImage
              src={FOOD_IMAGES.veggieGrainBowl}
              alt="Fresh roasted vegetable grain bowl with chickpeas and greens"
              category="bowl"
              containerClassName="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl shadow-md shrink-0"
            />
          </div>
        </div>
      </section>

      {/* 7. REGULAR RESTAURANT DEALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-xl sm:text-2xl font-black text-gray-900">Discover Restaurants Near Your Campus</h3>
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
            {['All', 'Best Offers', 'Fast Delivery', 'Highly Rated'].map((filter) => (
              <button
                key={filter}
                onClick={() => setRestaurantFilter(filter)}
                className={`px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                  restaurantFilter === filter
                    ? 'bg-orange-700 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredRestaurants.map((resto) => (
            <div
              key={resto.id}
              onClick={() => setActiveTab('explore')}
              className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all duration-200 cursor-pointer group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <FoodImage
                  src={resto.image}
                  alt={resto.alt}
                  category={resto.category}
                  containerClassName="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent flex items-end p-4 pointer-events-none">
                  <span className="text-white font-extrabold text-xs sm:text-sm bg-black/50 backdrop-blur-xs px-3 py-1 rounded-lg">
                    {resto.offer}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-1.5">
                <h4 className="font-bold text-gray-900 text-base truncate">{resto.name}</h4>
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-700">
                  <span className="text-emerald-800 tabular-nums">★ {resto.rating}</span>
                  <span aria-hidden="true">·</span>
                  <span>{resto.time}</span>
                </div>
                <p className="text-sm text-gray-600 truncate">{resto.cuisine}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. STUDENT BUDGET STORE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-3xl p-6 sm:p-8 shadow-lg space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="bg-emerald-700 text-white font-bold text-xs px-3 py-1 rounded-full inline-block">
                Student Budget Store
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-2">
                Good food doesn't have to cost more.
              </h3>
            </div>
            <button
              onClick={() => setActiveTab('explore')}
              className="text-sm font-bold text-emerald-900 hover:underline min-h-[44px] inline-flex items-center whitespace-nowrap"
            >
              View All Budget Meals →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentBudgetItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-emerald-100 flex items-center gap-3.5"
              >
                <FoodImage
                  src={item.image}
                  alt={item.alt}
                  category={item.category}
                  containerClassName="w-20 h-20 rounded-xl shrink-0 shadow-xs"
                />
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <DietDot dietType={item.dietType} showLabel={false} />
                    <span className="truncate">{item.restaurant}</span>
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{item.name}</h4>
                  <div className="flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-base font-black text-emerald-800">₹{item.price}</span>
                    <span className="text-xs text-gray-500 line-through">₹{item.originalPrice}</span>
                  </div>
                  <button
                    onClick={() => setActiveTab('explore')}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 min-h-[44px] rounded-xl text-xs shadow-xs mt-1 transition-colors active:scale-[0.98]"
                  >
                    + View Drop
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. GROUP ORDER SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gray-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left">
            <span className="inline-block bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-bold px-3 py-1 rounded-full">
              Hostel & Study Group Orders
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">Eating with friends from your campus?</h3>
            <p className="text-sm text-gray-300 max-w-xl leading-relaxed">
              Create a custom group meal drop and invite friends from your college. Combine orders to unlock maximum group savings.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button
              onClick={() => setActiveTab('creator')}
              className="bg-orange-700 hover:bg-orange-800 text-white font-bold px-6 py-3.5 min-h-[48px] rounded-2xl shadow-lg text-sm transition-colors active:scale-[0.98] whitespace-nowrap"
            >
              Create Group Order Drop
            </button>
            <button
              onClick={() => setActiveTab('explore')}
              className="bg-white/15 hover:bg-white/25 text-white font-bold px-6 py-3.5 min-h-[48px] rounded-2xl text-sm transition-colors active:scale-[0.98] whitespace-nowrap"
            >
              Join Existing Drop
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
