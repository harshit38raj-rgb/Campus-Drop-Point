export type MapPickupPoint = {
  id: string;
  name: string;
  x: number; // percentage coordinates 0-100
  y: number;
  slot: string;
  crowdLevel: 'Low' | 'Moderate' | 'High';
  walkingTimeMinutes: number;
  activeDropsCount: number;
};

export type MapRestaurant = {
  id: string;
  name: string;
  cuisine: string;
  x: number;
  y: number;
  distanceKm: number;
  dropsToday: number;
  rating: number;
};

export type DineoutSpot = {
  id: string;
  name: string;
  vibe: string;
  x: number;
  y: number;
  avgCostForTwo: number;
};

export const CAMPUS_MAP_DATA = {
  pickupPoints: [
    { id: 'p-1', name: 'Hostel Vindhyachal Lobby', x: 25, y: 35, slot: '1:15 PM - 1:30 PM', crowdLevel: 'High' as const, walkingTimeMinutes: 3, activeDropsCount: 4 },
    { id: 'p-2', name: 'Main Gate Kiosk', x: 50, y: 75, slot: '1:30 PM - 1:45 PM', crowdLevel: 'Moderate' as const, walkingTimeMinutes: 6, activeDropsCount: 3 },
    { id: 'p-3', name: 'Library Quadrangle', x: 70, y: 40, slot: '1:15 PM - 1:30 PM', crowdLevel: 'High' as const, walkingTimeMinutes: 4, activeDropsCount: 5 },
    { id: 'p-4', name: 'Student Activity Center (SAC)', x: 40, y: 20, slot: '1:00 PM - 1:15 PM', crowdLevel: 'Low' as const, walkingTimeMinutes: 5, activeDropsCount: 2 },
  ],
  hostelBlocks: [
    { id: 'h-1', name: 'Hostel Vindhyachal (A & B)', x: 22, y: 30 },
    { id: 'h-2', name: 'Hostel Kumaon & Nilgiri', x: 30, y: 55 },
    { id: 'h-3', name: 'Hostel Aravali & Shivalik', x: 60, y: 25 },
  ],
  landmarks: [
    { id: 'l-1', name: 'Main Academic Building', x: 55, y: 48 },
    { id: 'l-2', name: 'Central Library', x: 68, y: 45 },
    { id: 'l-3', name: 'Sports Ground & Stadium', x: 80, y: 70 },
    { id: 'l-4', name: 'Main Cafeteria', x: 45, y: 50 },
  ],
  restaurants: [
    { id: 'r-1', name: 'Campus Kitchen & Thalis', cuisine: 'North Indian', x: 12, y: 82, distanceKm: 1.2, dropsToday: 4, rating: 4.4 },
    { id: 'r-2', name: 'Biryani House & More', cuisine: 'Mughlai & Biryani', x: 88, y: 85, distanceKm: 1.8, dropsToday: 3, rating: 4.8 },
    { id: 'r-3', name: 'Bowl Nation Express', cuisine: 'Healthy Bowls', x: 15, y: 15, distanceKm: 1.5, dropsToday: 3, rating: 4.7 },
    { id: 'r-4', name: 'Dosa Hub South', cuisine: 'South Indian', x: 85, y: 18, distanceKm: 2.1, dropsToday: 2, rating: 4.6 },
  ],
  dineoutSpots: [
    { id: 'd-1', name: 'The Quad BrewPub & Cafe', vibe: 'Rooftop & Group Friendly', x: 10, y: 50, avgCostForTwo: 900 },
    { id: 'd-2', name: 'Campus Courtyard Bistro', vibe: 'Cozy Study & Pasta', x: 90, y: 52, avgCostForTwo: 750 },
  ],
  heatmapZones: {
    'Breakfast': [{ x: 24, y: 34, intensity: 0.6 }, { x: 51, y: 74, intensity: 0.8 }],
    'Lunch': [{ x: 25, y: 35, intensity: 0.95 }, { x: 70, y: 40, intensity: 0.9 }, { x: 50, y: 75, intensity: 0.7 }],
    'Evening': [{ x: 40, y: 20, intensity: 0.85 }, { x: 80, y: 70, intensity: 0.75 }],
    'Late Night': [{ x: 22, y: 30, intensity: 0.9 }, { x: 60, y: 25, intensity: 0.85 }],
  },
};
