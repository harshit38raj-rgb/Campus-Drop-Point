export type Campus = {
  id: string;
  name: string;
  city: string;
  lat?: number;
  lng?: number;
  pickupPoints: string[];
};

export type MealCategory = 'All' | 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks' | 'Budget Meals';

export type DropStatus = 'Active' | 'Target Reached' | 'Preparing' | 'Ready for Pickup' | 'Completed' | 'Cancelled';

export type MealDrop = {
  id: string;
  title: string;
  restaurantName: string;
  restaurantRating: number;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks' | 'Budget Meals';
  originalPrice: number;
  dropPrice: number;
  savingsPercent: number;
  currentParticipants: number;
  targetParticipants: number;
  closingTimeMinutes: number; // minutes left
  pickupPoint: string;
  pickupSlot: string;
  image: string;
  imageAlt?: string;
  imageCategory?: FoodImageCategory;
  description: string;
  ingredients: string[];
  dietType: 'Veg' | 'Non-Veg' | 'Jain';
  allergens: string[];
  campusId: string;
  status: DropStatus;
  creatorName?: string;
  isUserCreated?: boolean;
  isBudget?: boolean;
  secondaryCategory?: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks' | 'Budget Meals';
};

export type FoodImageCategory =
  | 'biryani'
  | 'thali'
  | 'bowl'
  | 'dosa'
  | 'noodles'
  | 'roll'
  | 'burger'
  | 'pizza'
  | 'breakfast'
  | 'snacks'
  | 'dessert'
  | 'default';

export type Order = {
  id: string;
  dropId: string;
  mealTitle: string;
  restaurantName: string;
  quantity: number;
  totalPaid: number;
  originalTotal: number;
  savings: number;
  date: string;
  status: DropStatus;
  pickupPoint: string;
  pickupSlot: string;
  rewardPointsEarned: number;
  qrCode: string;
};

export type RewardBadge = {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  progress?: { current: number; total: number };
};

export type LeaderboardUser = {
  rank: number;
  name: string;
  campus: string;
  dropsJoined: number;
  points: number;
  badge: string;
};

export type UserProfile = {
  name: string;
  email: string;
  campusId: string;
  rewardPoints: number;
  dropsCompleted: number;
  totalSaved: number;
  badges: RewardBadge[];
};

export type OrganizerStats = {
  totalParticipants: number;
  activeDropsCount: number;
  completedDropsCount: number;
  totalOrders: number;
  totalSavingsDelivered: number;
  fillRate: number;
};
