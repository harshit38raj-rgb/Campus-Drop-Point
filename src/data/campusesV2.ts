export type CampusHubItem = {
  id: string;
  name: string;
  city: string;
  status: 'Live Pilot' | 'Coming Soon' | 'Vote to Unlock';
  studentCount: number;
  partnerRestaurants: number;
  activeDropsToday: number;
  pickupPointsCount: number;
  avgSavings: number;
  votes: number;
  whyItWorks: string;
};

export const INITIAL_CAMPUSES_V2: CampusHubItem[] = [
  {
    id: 'iit-delhi',
    name: 'IIT Delhi',
    city: 'New Delhi',
    status: 'Live Pilot',
    studentCount: 11400,
    partnerRestaurants: 14,
    activeDropsToday: 8,
    pickupPointsCount: 4,
    avgSavings: 45,
    votes: 840,
    whyItWorks: 'High hostel density across Vindhyachal and Kumaon, synchronized 1:00 PM lecture breaks, and strong student volunteer networks.',
  },
  {
    id: 'christ-uni',
    name: 'Christ University',
    city: 'Bengaluru',
    status: 'Live Pilot',
    studentCount: 18500,
    partnerRestaurants: 16,
    activeDropsToday: 6,
    pickupPointsCount: 4,
    avgSavings: 42,
    votes: 960,
    whyItWorks: 'Central block plaza footfall and dense PG housing clusters surrounding the main campus perimeter.',
  },
  {
    id: 'pes-uni',
    name: 'PES University',
    city: 'Bengaluru',
    status: 'Live Pilot',
    studentCount: 14200,
    partnerRestaurants: 12,
    activeDropsToday: 5,
    pickupPointsCount: 3,
    avgSavings: 40,
    votes: 720,
    whyItWorks: 'Hostel mess crowd seeking weekend dinner treats and late-night study group snack drops.',
  },
  {
    id: 'bits-pilani',
    name: 'BITS Pilani',
    city: 'Pilani, Rajasthan',
    status: 'Live Pilot',
    studentCount: 4800,
    partnerRestaurants: 8,
    activeDropsToday: 4,
    pickupPointsCount: 3,
    avgSavings: 48,
    votes: 610,
    whyItWorks: 'Remote residential campus with high demand for outside restaurant variety consolidated via ANC Canteen drops.',
  },
  {
    id: 'iit-bombay',
    name: 'IIT Bombay',
    city: 'Mumbai',
    status: 'Vote to Unlock',
    studentCount: 13500,
    partnerRestaurants: 22,
    activeDropsToday: 0,
    pickupPointsCount: 5,
    avgSavings: 50,
    votes: 245,
    whyItWorks: 'Expansive campus spread across Powai hostel quadrangles requiring structured bicycle-volunteer drop delivery.',
  },
  {
    id: 'dtu-delhi',
    name: 'Delhi Technological University',
    city: 'New Delhi',
    status: 'Vote to Unlock',
    studentCount: 12000,
    partnerRestaurants: 18,
    activeDropsToday: 0,
    pickupPointsCount: 4,
    avgSavings: 44,
    votes: 180,
    whyItWorks: 'High concentration of day-scholars and hostelites looking for affordable group lunch combos.',
  },
  {
    id: 'vit-vellore',
    name: 'VIT Vellore',
    city: 'Vellore, Tamil Nadu',
    status: 'Coming Soon',
    studentCount: 35000,
    partnerRestaurants: 28,
    activeDropsToday: 0,
    pickupPointsCount: 8,
    avgSavings: 52,
    votes: 290,
    whyItWorks: 'Massive student population inside mega-hostel blocks needing automated bulk drop coordination.',
  },
];
