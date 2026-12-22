import { Campus, MealDrop, Order, UserProfile } from '../types';
import { INITIAL_MEAL_DROPS, CAMPUSES, INITIAL_BADGES, SEED_DATA_VERSION } from '../data/mockData';
import { mergeSeedDropsWithUserDrops } from './mealHelpers';

const STORAGE_KEYS = {
  SEED_VERSION: 'cmd_seed_version',
  CAMPUS: 'cmd_selected_campus',
  CAMPUS_V2: 'cmd_v2_selected_campus',
  MEAL_DROPS: 'cmd_meal_drops',
  ORDERS: 'cmd_orders',
  USER_PROFILE: 'cmd_user_profile',
  ACTIVE_TAB: 'cmd_active_tab',
};

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ORD-9842',
    dropId: 'drop-1',
    mealTitle: 'Veg Biryani Combo (Veg Dum Biryani + Raita + Salan)',
    restaurantName: 'Campus Kitchen',
    quantity: 1,
    totalPaid: 99,
    originalTotal: 149,
    savings: 50,
    date: 'Today, 12:30 PM',
    status: 'Active',
    pickupPoint: 'Hostel Vindhyachal Lobby',
    pickupSlot: '1:15 PM - 1:30 PM',
    rewardPointsEarned: 50,
    qrCode: 'CMD-QR-9842-SECURE-TOKEN',
  },
];

export const getStoredCampus = (): Campus => {
  try {
    const storedV2 = localStorage.getItem(STORAGE_KEYS.CAMPUS_V2);
    if (storedV2) return JSON.parse(storedV2);
    const stored = localStorage.getItem(STORAGE_KEYS.CAMPUS);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.error(e);
  }
  return CAMPUSES[0];
};

export const setStoredCampus = (campus: Campus) => {
  localStorage.setItem(STORAGE_KEYS.CAMPUS_V2, JSON.stringify(campus));
  localStorage.setItem(STORAGE_KEYS.CAMPUS, JSON.stringify(campus));
};

export const getStoredMealDrops = (): MealDrop[] => {
  try {
    const storedVersion = localStorage.getItem(STORAGE_KEYS.SEED_VERSION);
    const storedRaw = localStorage.getItem(STORAGE_KEYS.MEAL_DROPS);
    const storedDrops = storedRaw ? (JSON.parse(storedRaw) as MealDrop[]) : null;
    const merged = mergeSeedDropsWithUserDrops(
      storedDrops,
      INITIAL_MEAL_DROPS,
      storedVersion,
      SEED_DATA_VERSION
    );
    if (storedVersion !== SEED_DATA_VERSION) {
      localStorage.setItem(STORAGE_KEYS.SEED_VERSION, SEED_DATA_VERSION);
      localStorage.setItem(STORAGE_KEYS.MEAL_DROPS, JSON.stringify(merged));
    }
    return merged;
  } catch (e) {
    console.error(e);
  }
  return INITIAL_MEAL_DROPS;
};

export const saveStoredMealDrops = (drops: MealDrop[]) => {
  localStorage.setItem(STORAGE_KEYS.SEED_VERSION, SEED_DATA_VERSION);
  localStorage.setItem(STORAGE_KEYS.MEAL_DROPS, JSON.stringify(drops));
};

export const getStoredOrders = (): Order[] => {
  try {
    const storedVersion = localStorage.getItem(STORAGE_KEYS.SEED_VERSION);
    const storedRaw = localStorage.getItem(STORAGE_KEYS.ORDERS);
    if (storedRaw) {
      const parsed = JSON.parse(storedRaw) as Order[];
      // Migrate the seeded sample order ORD-9842 if its title or restaurant is outdated
      const migrated = parsed.map((o) => {
        if (
          o.id === 'ORD-9842' &&
          o.dropId === 'drop-1' &&
          (storedVersion !== SEED_DATA_VERSION ||
            o.mealTitle.includes('Dal Makhani') ||
            o.restaurantName.includes('Thali Co.'))
        ) {
          return {
            ...o,
            mealTitle: 'Veg Biryani Combo (Veg Dum Biryani + Raita + Salan)',
            restaurantName: 'Campus Kitchen',
          };
        }
        return o;
      });
      if (JSON.stringify(migrated) !== storedRaw) {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(migrated));
      }
      return migrated;
    }
  } catch (e) {
    console.error(e);
  }
  return DEFAULT_ORDERS;
};

export const saveStoredOrders = (orders: Order[]) => {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
};

export const getStoredUserProfile = (): UserProfile => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (stored) return JSON.parse(stored);
  } catch (e) {
    console.error(e);
  }
  return {
    name: 'Neha Gupta',
    email: 'neha.gupta@iitd.ac.in',
    campusId: 'iit-delhi',
    rewardPoints: 490,
    dropsCompleted: 8,
    totalSaved: 480,
    badges: INITIAL_BADGES,
  };
};

export const saveStoredUserProfile = (profile: UserProfile) => {
  localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
};

export const resetDemoData = () => {
  localStorage.removeItem(STORAGE_KEYS.SEED_VERSION);
  localStorage.removeItem(STORAGE_KEYS.CAMPUS);
  localStorage.removeItem(STORAGE_KEYS.MEAL_DROPS);
  localStorage.removeItem(STORAGE_KEYS.ORDERS);
  localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
  localStorage.removeItem(STORAGE_KEYS.ACTIVE_TAB);
  window.location.reload();
};
