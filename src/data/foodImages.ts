import { FoodImageCategory } from '../types';

/**
 * Single centralized registry of verified, unique food photography assets.
 * Local generated images live under /src/assets/images/ (copied to dist by Vite).
 * Verified local photography lives under /assets/aistudio/ and /assets/food/.
 */
export const FOOD_IMAGES = {
  // Primary story & hero meals
  vegBiryaniCombo: '/src/assets/images/veg_biryani_combo_1797932223050.jpg',
  studentLunchCombo: '/src/assets/images/student_lunch_combo_1797932223849.jpg',
  paneerRiceBowl: '/assets/aistudio/image_668329bb.png',
  southIndianIdliMeal: '/assets/food/south_indian_idli.jpg',

  // Existing local assets matched to real food photos
  chickenDumBiryani: '/assets/aistudio/image_4614d403.png',
  dalTadkaJeeraRice: '/assets/aistudio/image_791b5d17.png',
  rajmaChawal: '/assets/aistudio/image_2402bd91.png',
  dalKhichdi: '/assets/food/dal_khichdi.jpg',
  chickenWrapSalad: '/assets/food/chicken_wrap.jpg',

  // Extra requested meals
  masalaDosaCombo: '/src/assets/images/masala_dosa_combo_1797932224321.jpg',
  choleBhaturePlate: '/src/assets/images/chole_bhature_plate_1797932224391.jpg',
  vegHakkaNoodles: '/src/assets/images/veg_hakka_noodles_1797932226351.jpg',
  paneerRollCombo: '/src/assets/images/paneer_roll_combo_1797932225696.jpg',
  vegBurgerFries: '/assets/food/veg_burger_fries.jpg',
  margheritaPizza: '/assets/food/margherita_pizza.jpg',
  pohaAndChai: '/assets/food/poha_chai.jpg',
  jainVegThali: '/assets/food/jain_veg_thali.jpg',
  chickenBiryaniBowl: '/assets/food/chicken_biryani_bowl.jpg',

  // Home page categories, budget store & restaurants
  vadaPav: '/assets/food/vada_pav.jpg',
  grilledSandwich: '/assets/food/grilled_sandwich.jpg',
  northIndianThali: '/assets/food/north_indian_thali.jpg',
  vegCurryRice: '/assets/food/veg_curry_rice.jpg',
  samosaSnacks: '/assets/food/samosa_snacks.jpg',
  dessertsGulabJamun: '/assets/food/desserts.jpg',
  healthySaladBowl: '/assets/food/healthy_bowl.jpg',
  veggieGrainBowl: '/assets/food/veggie_salad_bowl.jpg',
} as const;

export const DROP_CREATOR_IMAGE_PRESETS: Array<{
  label: string;
  url: string;
  category: FoodImageCategory;
  alt: string;
}> = [
  {
    label: 'Veg Biryani Combo',
    url: FOOD_IMAGES.vegBiryaniCombo,
    category: 'biryani',
    alt: 'Veg dum biryani served in a bowl with raita and salan',
  },
  {
    label: 'North Indian Thali',
    url: FOOD_IMAGES.studentLunchCombo,
    category: 'thali',
    alt: 'Dal makhani, paneer lababdar, and three rotis on a steel thali plate',
  },
  {
    label: 'Paneer Rice Bowl',
    url: FOOD_IMAGES.paneerRiceBowl,
    category: 'bowl',
    alt: 'Spiced rice bowl topped with golden paneer cubes and red bell peppers',
  },
  {
    label: 'Masala Dosa Combo',
    url: FOOD_IMAGES.masalaDosaCombo,
    category: 'dosa',
    alt: 'Crispy golden masala dosa with sambar and coconut and tomato chutneys',
  },
  {
    label: 'Veg Hakka Noodles',
    url: FOOD_IMAGES.vegHakkaNoodles,
    category: 'noodles',
    alt: 'Steaming veg hakka noodles in a kraft bowl with chili garlic sauce',
  },
  {
    label: 'Paneer Roll & Fries',
    url: FOOD_IMAGES.paneerRollCombo,
    category: 'roll',
    alt: 'Grilled paneer tikka kathi roll halved with mint chutney and masala fries',
  },
];

type FallbackSpec = {
  label: string;
  bgStart: string;
  bgEnd: string;
  accent: string;
  plate: string;
  iconSvg: string;
};

const FALLBACK_SPECS: Record<FoodImageCategory, FallbackSpec> = {
  biryani: {
    label: 'Biryani Placeholder',
    bgStart: '#FFF4E6',
    bgEnd: '#FDE0B5',
    accent: '#B45309',
    plate: '#FFFFFF',
    iconSvg:
      '<ellipse cx="400" cy="285" rx="95" ry="30" fill="#F59E0B" opacity="0.28"/><path d="M315 275c0 45 38 78 85 78s85-33 85-78H315z" fill="#92400E"/><path d="M325 275c15-36 135-36 150 0z" fill="#FBBF24"/><circle cx="375" cy="260" r="7" fill="#EA580C"/><circle cx="410" cy="255" r="6" fill="#15803D"/><circle cx="435" cy="264" r="5" fill="#B45309"/><path d="M380 228c-6-12 6-18 0-30M402 222c-6-12 6-18 0-30M424 228c-6-12 6-18 0-30" stroke="#B45309" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.55"/>',
  },
  thali: {
    label: 'Thali & Curry Placeholder',
    bgStart: '#FFF7ED',
    bgEnd: '#FED7AA',
    accent: '#9A3412',
    plate: '#F8FAFC',
    iconSvg:
      '<circle cx="400" cy="275" r="102" fill="#E2E8F0" stroke="#94A3B8" stroke-width="6"/><circle cx="362" cy="245" r="24" fill="#7C2D12"/><circle cx="434" cy="245" r="24" fill="#EA580C"/><circle cx="400" cy="296" r="22" fill="#F59E0B"/><path d="M352 315c22-18 68-18 96 0" stroke="#D97706" stroke-width="10" stroke-linecap="round" fill="none"/>',
  },
  bowl: {
    label: 'Rice Bowl Placeholder',
    bgStart: '#FEF9C3',
    bgEnd: '#FDE68A',
    accent: '#92400E',
    plate: '#FFFFFF',
    iconSvg:
      '<path d="M312 272h176c0 54-40 88-88 88s-88-34-88-88z" fill="#B45309"/><rect x="346" y="246" width="26" height="22" rx="4" fill="#FBBF24"/><rect x="386" y="238" width="28" height="24" rx="4" fill="#EA580C"/><rect x="424" y="248" width="24" height="20" rx="4" fill="#F59E0B"/><path d="M332 270c22-14 114-14 136 0" stroke="#16A34A" stroke-width="7" stroke-linecap="round" fill="none"/>',
  },
  dosa: {
    label: 'South Indian Placeholder',
    bgStart: '#ECFDF5',
    bgEnd: '#BBF7D0',
    accent: '#166534',
    plate: '#FFFFFF',
    iconSvg:
      '<path d="M295 298L485 245c14 18 14 48-6 64L305 322c-16-4-18-16-10-24z" fill="#D97706"/><circle cx="345" cy="235" r="20" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="4"/><circle cx="400" cy="222" r="20" fill="#EA580C" stroke="#FED7AA" stroke-width="4"/>',
  },
  noodles: {
    label: 'Noodles Box Placeholder',
    bgStart: '#FFF1F2',
    bgEnd: '#FECDD3',
    accent: '#9F1239',
    plate: '#FFFFFF',
    iconSvg:
      '<path d="M335 280h130l-16 74h-98z" fill="#D97706"/><path d="M342 270c20-26 96-26 116 0" stroke="#F59E0B" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M352 260c20-16 76-16 96 0" stroke="#FBBF24" stroke-width="6" stroke-linecap="round" fill="none"/><line x1="425" y1="205" x2="480" y2="262" stroke="#78350F" stroke-width="6" stroke-linecap="round"/><line x1="442" y1="198" x2="492" y2="256" stroke="#92400E" stroke-width="6" stroke-linecap="round"/>',
  },
  roll: {
    label: 'Wrap & Roll Placeholder',
    bgStart: '#FEF3C7',
    bgEnd: '#FDBA74',
    accent: '#9A3412',
    plate: '#FFFFFF',
    iconSvg:
      '<g transform="rotate(-18 400 275)"><rect x="315" y="242" width="170" height="62" rx="31" fill="#D97706"/><circle cx="454" cy="273" r="24" fill="#FEF3C7"/><circle cx="448" cy="266" r="6" fill="#16A34A"/><circle cx="462" cy="278" r="7" fill="#EA580C"/></g>',
  },
  burger: {
    label: 'Burger & Fries Placeholder',
    bgStart: '#FFF7ED',
    bgEnd: '#FED7AA',
    accent: '#9A3412',
    plate: '#FFFFFF',
    iconSvg:
      '<path d="M325 270c0-42 150-42 150 0H325z" fill="#D97706"/><rect x="320" y="274" width="160" height="14" rx="7" fill="#16A34A"/><rect x="325" y="290" width="150" height="18" rx="6" fill="#78350F"/><rect x="328" y="310" width="144" height="22" rx="10" fill="#B45309"/>',
  },
  pizza: {
    label: 'Pizza Placeholder',
    bgStart: '#FEF2F2',
    bgEnd: '#FED7AA',
    accent: '#B91C1C',
    plate: '#FFFFFF',
    iconSvg:
      '<path d="M400 198l92 150H308z" fill="#FBBF24" stroke="#B45309" stroke-width="8" stroke-linejoin="round"/><circle cx="385" cy="285" r="10" fill="#DC2626"/><circle cx="418" cy="312" r="9" fill="#DC2626"/><circle cx="404" cy="256" r="7" fill="#16A34A"/>',
  },
  breakfast: {
    label: 'Breakfast & Chai Placeholder',
    bgStart: '#FEFCE8',
    bgEnd: '#FDE047',
    accent: '#854D0E',
    plate: '#FFFFFF',
    iconSvg:
      '<ellipse cx="368" cy="296" rx="66" ry="30" fill="#F59E0B"/><path d="M446 250h44l-8 76h-28z" fill="#9A3412"/><path d="M460 232c-4-10 4-14 0-24M474 232c-4-10 4-14 0-24" stroke="#9A3412" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.6"/>',
  },
  snacks: {
    label: 'Snacks Placeholder',
    bgStart: '#FFF7ED',
    bgEnd: '#FDBA74',
    accent: '#9A3412',
    plate: '#FFFFFF',
    iconSvg:
      '<path d="M325 325l52-95 52 95z" fill="#D97706"/><path d="M392 325l50-85 50 85z" fill="#B45309"/><circle cx="352" cy="325" r="12" fill="#16A34A"/>',
  },
  dessert: {
    label: 'Dessert Placeholder',
    bgStart: '#FFFBEB',
    bgEnd: '#FCD34D',
    accent: '#92400E',
    plate: '#FFFFFF',
    iconSvg:
      '<ellipse cx="400" cy="318" rx="92" ry="26" fill="#FDE68A"/><circle cx="372" cy="285" r="24" fill="#9A3412"/><circle cx="426" cy="285" r="24" fill="#9A3412"/><circle cx="400" cy="252" r="24" fill="#B45309"/>',
  },
  default: {
    label: 'Campus Meal Placeholder',
    bgStart: '#FFF7ED',
    bgEnd: '#FFEDD5',
    accent: '#9A3412',
    plate: '#FFFFFF',
    iconSvg:
      '<circle cx="400" cy="272" r="88" fill="#FFFFFF" stroke="#FDBA74" stroke-width="8"/><circle cx="400" cy="272" r="56" fill="#EA580C" opacity="0.18"/><path d="M372 246v54M362 246v22c0 8 20 8 20 0v-22M428 246v54c0-18-14-30-14-44v-10" stroke="#C2410C" stroke-width="6" stroke-linecap="round" fill="none"/>',
  },
};

export function inferFoodImageCategory(hint?: string, fallbackCategory?: FoodImageCategory): FoodImageCategory {
  if (fallbackCategory) return fallbackCategory;
  const text = (hint || '').toLowerCase();
  if (text.includes('biryani')) return 'biryani';
  if (text.includes('dosa') || text.includes('idli') || text.includes('south indian')) return 'dosa';
  if (text.includes('noodle') || text.includes('hakka') || text.includes('wok')) return 'noodles';
  if (text.includes('roll') || text.includes('wrap') || text.includes('kathi')) return 'roll';
  if (text.includes('burger') || text.includes('fries')) return 'burger';
  if (text.includes('pizza') || text.includes('margherita')) return 'pizza';
  if (text.includes('poha') || text.includes('chai') || text.includes('breakfast')) return 'breakfast';
  if (text.includes('vada pav') || text.includes('samosa') || text.includes('snack') || text.includes('sandwich')) return 'snacks';
  if (text.includes('gulab') || text.includes('dessert') || text.includes('sweet')) return 'dessert';
  if (text.includes('rice bowl') || text.includes('rajma') || text.includes('khichdi') || text.includes('salad')) return 'bowl';
  if (text.includes('thali') || text.includes('dal') || text.includes('chole') || text.includes('lunch') || text.includes('roti')) return 'thali';
  return 'default';
}

export function getCategoryFallbackImage(category?: FoodImageCategory, titleHint?: string): string {
  const key = inferFoodImageCategory(titleHint, category);
  const spec = FALLBACK_SPECS[key] || FALLBACK_SPECS.default;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" role="img" aria-label="${spec.label}">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${spec.bgStart}"/>
        <stop offset="100%" stop-color="${spec.bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g)"/>
    ${spec.iconSvg}
    <text x="400" y="420" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" text-anchor="middle" fill="${spec.accent}">${spec.label}</text>
    <text x="400" y="458" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="500" text-anchor="middle" fill="${spec.accent}" opacity="0.78">Image temporarily unavailable</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
