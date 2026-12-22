export type LeafletPickupPoint = {
  id: string;
  name: string;
  building: string;
  lat: number;
  lng: number;
  slot: string;
  crowdLevel: 'Low' | 'Moderate' | 'High';
  crowdCount: number;
  distanceMeters: number;
  etaMinutes: number;
};

export type LeafletRestaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  lat: number;
  lng: number;
  dropsToday: number;
};

export type LeafletDemandZone = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radiusMeters: number;
  timeSlot: 'Breakfast' | 'Lunch' | 'Evening' | 'Late Night';
  activeOrders: number;
};

export type LeafletCampusMapConfig = {
  campusId: string;
  campusName: string;
  center: [number, number];
  zoom: number;
  pickupPoints: LeafletPickupPoint[];
  restaurants: LeafletRestaurant[];
  demandZones: LeafletDemandZone[];
};

export const LEAFLET_CAMPUS_MAPS: Record<string, LeafletCampusMapConfig> = {
  'iit-delhi': {
    campusId: 'iit-delhi',
    campusName: 'IIT Delhi',
    center: [28.545, 77.192],
    zoom: 16,
    pickupPoints: [
      {
        id: 'p1',
        name: 'Main Gate Kiosk',
        building: 'Security Gate 1 Plaza',
        lat: 28.545,
        lng: 77.192,
        slot: '1:15 PM - 1:30 PM',
        crowdLevel: 'Moderate',
        crowdCount: 14,
        distanceMeters: 220,
        etaMinutes: 3,
      },
      {
        id: 'p2',
        name: 'Hostel Vindhyachal Lobby',
        building: 'Vindhyachal Quad',
        lat: 28.547,
        lng: 77.190,
        slot: '1:15 PM - 1:30 PM',
        crowdLevel: 'Low',
        crowdCount: 8,
        distanceMeters: 350,
        etaMinutes: 5,
      },
      {
        id: 'p3',
        name: 'Library Quadrangle',
        building: 'Central Library Steps',
        lat: 28.546,
        lng: 77.194,
        slot: '1:30 PM - 1:45 PM',
        crowdLevel: 'High',
        crowdCount: 26,
        distanceMeters: 280,
        etaMinutes: 4,
      },
    ],
    restaurants: [
      { id: 'r1', name: 'Campus Kitchen', cuisine: 'North Indian Thali & Biryani', rating: 4.8, lat: 28.544, lng: 77.191, dropsToday: 18 },
      { id: 'r2', name: 'Bowl Nation Express', cuisine: 'Paneer Rice Bowls', rating: 4.7, lat: 28.546, lng: 77.193, dropsToday: 12 },
      { id: 'r3', name: 'Dosa Hub', cuisine: 'South Indian & Tiffin', rating: 4.6, lat: 28.543, lng: 77.190, dropsToday: 9 },
    ],
    demandZones: [
      { id: 'dz1', name: 'Vindhyachal & Kumaon Hostels', lat: 28.547, lng: 77.189, radiusMeters: 150, timeSlot: 'Lunch', activeOrders: 34 },
      { id: 'dz2', name: 'Central Library & Lecture Hall Complex', lat: 28.546, lng: 77.195, radiusMeters: 180, timeSlot: 'Lunch', activeOrders: 42 },
      { id: 'dz3', name: 'SAC Indoor Sports Area', lat: 28.549, lng: 77.188, radiusMeters: 120, timeSlot: 'Evening', activeOrders: 28 },
      { id: 'dz4', name: 'Hostel Night Canteen Cluster', lat: 28.547, lng: 77.190, radiusMeters: 100, timeSlot: 'Late Night', activeOrders: 56 },
    ],
  },
  'christ-uni': {
    campusId: 'christ-uni',
    campusName: 'Christ University',
    center: [12.934, 77.606],
    zoom: 16,
    pickupPoints: [
      {
        id: 'cp1',
        name: 'Central Block Plaza',
        building: 'Central Block Foyer',
        lat: 12.934,
        lng: 77.606,
        slot: '12:45 PM - 1:00 PM',
        crowdLevel: 'Moderate',
        crowdCount: 16,
        distanceMeters: 180,
        etaMinutes: 2,
      },
      {
        id: 'cp2',
        name: 'Gate 2 Food Court',
        building: 'Gate 2 Security Post',
        lat: 12.933,
        lng: 77.605,
        slot: '1:00 PM - 1:15 PM',
        crowdLevel: 'Low',
        crowdCount: 9,
        distanceMeters: 240,
        etaMinutes: 3,
      },
    ],
    restaurants: [
      { id: 'cr1', name: 'Thali Co.', cuisine: 'Homestyle Thalis & Dal Tadka', rating: 4.6, lat: 12.935, lng: 77.607, dropsToday: 15 },
      { id: 'cr2', name: 'Rolls & Wraps Hub', cuisine: 'Peri Peri Chicken Wraps', rating: 4.3, lat: 12.932, lng: 77.604, dropsToday: 11 },
    ],
    demandZones: [
      { id: 'cdz1', name: 'Auditorium & Central Block', lat: 12.934, lng: 77.606, radiusMeters: 140, timeSlot: 'Lunch', activeOrders: 38 },
      { id: 'cdz2', name: 'Block IV Quadrangle', lat: 12.932, lng: 77.607, radiusMeters: 120, timeSlot: 'Breakfast', activeOrders: 22 },
    ],
  },
  'pes-uni': {
    campusId: 'pes-uni',
    campusName: 'PES University',
    center: [12.935, 77.535],
    zoom: 16,
    pickupPoints: [
      {
        id: 'pp1',
        name: 'B-Block Entrance',
        building: 'Block B Foyer',
        lat: 12.935,
        lng: 77.535,
        slot: '1:00 PM - 1:15 PM',
        crowdLevel: 'Low',
        crowdCount: 7,
        distanceMeters: 150,
        etaMinutes: 2,
      },
    ],
    restaurants: [
      { id: 'pr1', name: 'Sattva Pure Veg', cuisine: 'Pure Veg & Jain Meals', rating: 4.8, lat: 12.936, lng: 77.536, dropsToday: 14 },
    ],
    demandZones: [
      { id: 'pdz1', name: 'B-Block & MRD Complex', lat: 12.935, lng: 77.535, radiusMeters: 150, timeSlot: 'Lunch', activeOrders: 31 },
    ],
  },
  'your-college': {
    campusId: 'your-college',
    campusName: 'Your College',
    center: [28.6139, 77.2090],
    zoom: 16,
    pickupPoints: [
      {
        id: 'yp1',
        name: 'Main College Cafeteria',
        building: 'Student Dining Hall',
        lat: 28.6139,
        lng: 77.2090,
        slot: '1:00 PM - 1:15 PM',
        crowdLevel: 'Moderate',
        crowdCount: 12,
        distanceMeters: 200,
        etaMinutes: 3,
      },
      {
        id: 'yp2',
        name: 'Hostel Gate Plaza',
        building: 'Hostel Security Arch',
        lat: 28.6150,
        lng: 77.2110,
        slot: '1:15 PM - 1:30 PM',
        crowdLevel: 'Low',
        crowdCount: 6,
        distanceMeters: 310,
        etaMinutes: 4,
      },
    ],
    restaurants: [
      { id: 'yr1', name: 'Campus Spice Kitchen', cuisine: 'Student Combos & Thalis', rating: 4.7, lat: 28.6130, lng: 77.2080, dropsToday: 16 },
      { id: 'yr2', name: 'Urban Bowl Co.', cuisine: 'Rice Bowls & Rolls', rating: 4.5, lat: 28.6145, lng: 77.2100, dropsToday: 10 },
    ],
    demandZones: [
      { id: 'ydz1', name: 'Main Academic Block', lat: 28.6139, lng: 77.2090, radiusMeters: 150, timeSlot: 'Lunch', activeOrders: 35 },
      { id: 'ydz2', name: 'Hostel Residential Quad', lat: 28.6150, lng: 77.2110, radiusMeters: 120, timeSlot: 'Evening', activeOrders: 20 },
    ],
  },
};

export const getLeafletCampusConfig = (campusId: string): LeafletCampusMapConfig => {
  return LEAFLET_CAMPUS_MAPS[campusId] || LEAFLET_CAMPUS_MAPS['iit-delhi'];
};
