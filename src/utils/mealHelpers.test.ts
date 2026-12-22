import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOrderBreakdown,
  filterAndSortMealDrops,
  getProgressPercent,
  mergeSeedDropsWithUserDrops,
} from './mealHelpers';
import { INITIAL_MEAL_DROPS } from '../data/mockData';
import { getCategoryFallbackImage, inferFoodImageCategory } from '../data/foodImages';

test('hero drop-1 keeps exact price, participants, title, and Veg Biryani image', () => {
  const hero = INITIAL_MEAL_DROPS.find((d) => d.id === 'drop-1');
  assert.ok(hero, 'drop-1 must exist');
  assert.equal(hero.title, 'Veg Biryani Combo (Veg Dum Biryani + Raita + Salan)');
  assert.equal(hero.restaurantName, 'Campus Kitchen');
  assert.equal(hero.originalPrice, 149);
  assert.equal(hero.dropPrice, 99);
  assert.equal(hero.currentParticipants, 18);
  assert.equal(hero.targetParticipants, 30);
  assert.equal(hero.closingTimeMinutes, 42);
  assert.equal(hero.savingsPercent, 34);
  assert.equal(hero.dietType, 'Veg');
});

test('every seeded meal has a unique image URL and non-empty alt text', () => {
  const seen = new Set<string>();
  for (const drop of INITIAL_MEAL_DROPS) {
    assert.ok(drop.image && drop.image.length > 0, `Missing image for ${drop.id}`);
    assert.ok(!seen.has(drop.image), `Duplicate image used on ${drop.id}: ${drop.image}`);
    seen.add(drop.image);
    assert.ok(drop.imageAlt && drop.imageAlt.length > 10, `Missing descriptive imageAlt for ${drop.id}`);
    assert.ok(drop.allergens.length > 0, `Missing allergens note for ${drop.id}`);
    assert.ok(drop.pickupSlot.length > 0, `Missing pickupSlot for ${drop.id}`);
  }
});

test('filterAndSortMealDrops matches primary and secondary categories and search', () => {
  const breakfastDrops = filterAndSortMealDrops(INITIAL_MEAL_DROPS, {
    campusId: 'iit-delhi',
    category: 'Breakfast',
    searchQuery: '',
    sortBy: 'popular',
  });
  assert.ok(breakfastDrops.some((d) => d.title === 'Masala Dosa Combo'));
  assert.ok(breakfastDrops.some((d) => d.title === 'Poha and Chai'));
  assert.ok(breakfastDrops.some((d) => d.title.includes('South Indian')));

  const jainDrops = filterAndSortMealDrops(INITIAL_MEAL_DROPS, {
    campusId: 'iit-delhi',
    category: 'All',
    searchQuery: 'jain',
    sortBy: 'price',
  });
  assert.ok(jainDrops.some((d) => d.title === 'Jain Veg Thali'));
  assert.equal(jainDrops[0].dropPrice <= jainDrops[jainDrops.length - 1].dropPrice, true);
});

test('calculateOrderBreakdown computes accurate prices and savings', () => {
  const b1 = calculateOrderBreakdown({ dropPrice: 99, originalPrice: 149 }, 1);
  assert.equal(b1.totalMealPrice, 99);
  assert.equal(b1.platformFee, 5);
  assert.equal(b1.taxes, 5);
  assert.equal(b1.finalTotal, 109);
  assert.equal(b1.totalSavings, 50);
  assert.equal(b1.rewardPointsEarned, 50);

  const b2 = calculateOrderBreakdown({ dropPrice: 99, originalPrice: 149 }, 2);
  assert.equal(b2.totalMealPrice, 198);
  assert.equal(b2.totalSavings, 100);
  assert.equal(b2.rewardPointsEarned, 100);
});

test('mergeSeedDropsWithUserDrops upgrades stale seeds while preserving user-created drops', () => {
  const oldDrops = [
    { ...INITIAL_MEAL_DROPS[0], title: 'OLD STALE TITLE' },
    { ...INITIAL_MEAL_DROPS[1], id: 'user-1', title: 'Hostel Maggi Drop', isUserCreated: true },
  ];
  const merged = mergeSeedDropsWithUserDrops(oldDrops, INITIAL_MEAL_DROPS, '1', '2');
  assert.equal(merged.some((d) => d.title === 'OLD STALE TITLE'), false);
  assert.equal(merged.some((d) => d.id === 'user-1'), true);
  assert.equal(merged.find((d) => d.id === 'drop-1')?.title, 'Veg Biryani Combo (Veg Dum Biryani + Raita + Salan)');
});

test('category fallback images return matching food placeholder SVGs', () => {
  assert.equal(inferFoodImageCategory('Veg Biryani Combo'), 'biryani');
  assert.equal(inferFoodImageCategory('Masala Dosa Combo'), 'dosa');
  assert.equal(inferFoodImageCategory('Veg Hakka Noodles Box'), 'noodles');
  assert.equal(inferFoodImageCategory('Poha and Chai'), 'breakfast');
  assert.match(getCategoryFallbackImage('biryani'), /Biryani%20Placeholder/);
  assert.match(getCategoryFallbackImage('dosa'), /South%20Indian%20Placeholder/);
  assert.equal(getProgressPercent(18, 30), 60);
});
