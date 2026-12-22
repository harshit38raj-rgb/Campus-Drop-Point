export type OccasionDrop = {
  id: string;
  title: string;
  category: 'Exam Night' | 'Fest Day' | 'Match Day' | 'Hostel Birthday' | 'Club Meeting';
  dateOrTime: string;
  targetSize: number;
  joinedCount: number;
  sampleMenu: string;
  pickupPoint: string;
  restaurantName: string;
  pricePerHead: number;
  description: string;
  isUserCreated?: boolean;
};

export const INITIAL_OCCASIONS_V2: OccasionDrop[] = [
  {
    id: 'occ-1',
    title: 'Mid-Sem All-Nighter Pizza & Garlic Bread Drop',
    category: 'Exam Night',
    dateOrTime: 'Tonight, 11:30 PM',
    targetSize: 40,
    joinedCount: 34,
    sampleMenu: '2 Large Pizzas + Cheesy Garlic Bread + Coke Can per 3 students',
    pickupPoint: 'Hostel Vindhyachal Lobby',
    restaurantName: 'Slice Society',
    pricePerHead: 149,
    description: 'Surviving Algorithms and OS exams? Consolidate your study group midnight cravings with hot stone-baked pizzas delivered right to your hostel staircase.',
  },
  {
    id: 'occ-2',
    title: 'Annual Tech Fest Eve Biryani Feast',
    category: 'Fest Day',
    dateOrTime: 'This Friday, 8:00 PM',
    targetSize: 60,
    joinedCount: 48,
    sampleMenu: 'Royal Dum Chicken / Veg Biryani Handi + Mirchi Salan + Gulab Jamun',
    pickupPoint: 'Library Quadrangle',
    restaurantName: 'Biryani House & More',
    pricePerHead: 139,
    description: 'Post-stage setup and sponsor coordination hunger pangs solved with a massive bulk biryani handi drop for all fest core team volunteers.',
  },
  {
    id: 'occ-3',
    title: 'ICC World Cup India Match Screening Snacks',
    category: 'Match Day',
    dateOrTime: 'Sunday, 6:30 PM',
    targetSize: 50,
    joinedCount: 42,
    sampleMenu: 'Peri Peri Fries Bucket + Cheese Burgers + Hakka Noodles Box',
    pickupPoint: 'Student Activity Center (SAC)',
    restaurantName: 'Wok Express & Burger Barn',
    pricePerHead: 129,
    description: 'Big screen match in the common room needs proper stadium food without paying individual delivery premiums.',
  },
  {
    id: 'occ-4',
    title: 'Hostel Block 3 Birthday Bash Burger & Shake Drop',
    category: 'Hostel Birthday',
    dateOrTime: 'Saturday, 9:00 PM',
    targetSize: 25,
    joinedCount: 18,
    sampleMenu: 'Crispy Veg Burgers + Salted Fries + Brownie Squares',
    pickupPoint: 'Hostel Vindhyachal Lobby',
    restaurantName: 'Burger Barn',
    pricePerHead: 119,
    description: 'Treating the wing without breaking your monthly pocket money. Bulk-ordered burgers delivered instantly at your door.',
  },
];
