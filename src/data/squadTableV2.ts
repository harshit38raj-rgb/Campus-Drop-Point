export type SquadSpot = {
  id: string;
  name: string;
  cuisine: string;
  vibe: string;
  distanceKm: number;
  avgCostPerHead: number;
  groupFriendlyTag: string;
  rating: number;
  sampleSpeciality: string;
  image: string;
};

export const SQUAD_SPOTS_V2: SquadSpot[] = [
  {
    id: 'sq-1',
    name: 'The Quad BrewPub & Rooftop',
    cuisine: 'Multi-Cuisine & Wood-Fired Pizza',
    vibe: 'Best for Birthday Dinners & Club Celebrations',
    distanceKm: 1.4,
    avgCostPerHead: 550,
    groupFriendlyTag: 'Up to 20 Seater Tables Available',
    rating: 4.8,
    sampleSpeciality: 'Peri Peri Cottage Cheese Pizza & Virgin Mojito Pitchers',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sq-2',
    name: 'Campus Courtyard Pasta & Shake Bar',
    cuisine: 'Italian, Cafe & Shakes',
    vibe: 'Cozy Study Group & Casual Hangout',
    distanceKm: 0.8,
    avgCostPerHead: 380,
    groupFriendlyTag: 'Swiggy Dineout 20% Off Bill',
    rating: 4.6,
    sampleSpeciality: 'Pink Sauce Penne Pasta & Thick Oreo Brownie Shakes',
    image: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sq-3',
    name: 'Dhaba 99 North Indian Courtyard',
    cuisine: 'North Indian & Tandoori Kebabs',
    vibe: 'Loud, Vibrant & Late Night Dinner Spot',
    distanceKm: 2.2,
    avgCostPerHead: 420,
    groupFriendlyTag: 'Outdoor Charpoy Seating',
    rating: 4.5,
    sampleSpeciality: 'Butter Chicken Handi, Dal Makhani & Garlic Naan Platters',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
  },
];
