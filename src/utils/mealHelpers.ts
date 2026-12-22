import { MealCategory, MealDrop } from '../types';
import { matchMealSearch } from './searchUtils';

export type SortOption = 'popular' | 'price' | 'closing';

export function filterAndSortMealDrops(
  drops: MealDrop[],
  options: {
    campusId: string;
    category: MealCategory;
    searchQuery: string;
    sortBy: SortOption;
    dietFilter?: 'All' | 'Veg' | 'Non-Veg' | 'Jain';
    pureVegOnly?: boolean;
  }
): MealDrop[] {
  return drops
    .filter((drop) => {
      const matchesCampus = drop.campusId === options.campusId || drop.campusId === 'iit-delhi';
      const matchesCategory =
        options.category === 'All' ||
        drop.category === options.category ||
        drop.secondaryCategory === options.category;

      const matchesDietFilter =
        !options.dietFilter || options.dietFilter === 'All' || drop.dietType === options.dietFilter;

      const matchesPureVeg =
        !options.pureVegOnly || drop.dietType === 'Veg' || drop.dietType === 'Jain';

      const matchesSearch = matchMealSearch(drop, options.searchQuery);

      return matchesCampus && matchesCategory && matchesDietFilter && matchesPureVeg && matchesSearch;
    })
    .sort((a, b) => {
      if (options.sortBy === 'price') return a.dropPrice - b.dropPrice;
      if (options.sortBy === 'closing') return a.closingTimeMinutes - b.closingTimeMinutes;
      return b.currentParticipants - a.currentParticipants;
    });
}

export function calculateOrderBreakdown(drop: Pick<MealDrop, 'dropPrice' | 'originalPrice'>, quantity: number) {
  const safeQty = Math.max(1, Math.floor(quantity));
  const totalMealPrice = drop.dropPrice * safeQty;
  const platformFee = 5 * safeQty;
  const taxes = Math.round(totalMealPrice * 0.05);
  const campusPickupFee = 0;
  const finalTotal = totalMealPrice + platformFee + taxes + campusPickupFee;
  const totalSavings = (drop.originalPrice - drop.dropPrice) * safeQty;
  const rewardPointsEarned = 50 * safeQty;
  return {
    quantity: safeQty,
    totalMealPrice,
    platformFee,
    taxes,
    campusPickupFee,
    finalTotal,
    totalSavings,
    rewardPointsEarned,
  };
}

export function getProgressPercent(current: number, target: number): number {
  if (target <= 0) return 0;
  return Math.min(100, Math.round((current / target) * 100));
}

export function mergeSeedDropsWithUserDrops(
  storedDrops: MealDrop[] | null | undefined,
  seedDrops: MealDrop[],
  storedVersion: string | null,
  currentVersion: string
): MealDrop[] {
  if (!storedDrops || storedDrops.length === 0) {
    return seedDrops;
  }
  if (storedVersion !== currentVersion) {
    // Preserve any user-created drops across seed upgrades, while replacing stale seed meals.
    const userCreated = storedDrops.filter((d) => d.isUserCreated);
    return [...userCreated, ...seedDrops];
  }
  return storedDrops;
}
