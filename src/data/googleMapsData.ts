export type CampusMapConfig = {
  id: string;
  campusId?: string;
  campusName: string;
  defaultQuery: string;
  searchQuery: string;
  pickupPoints: {
    name: string;
    building: string;
    coordinates: { lat: number; lng: number };
    etaMinutes: number;
    walkingDistance: string;
  }[];
};

export const CAMPUS_MAP_CONFIGS: Record<string, CampusMapConfig> = {
  'iit-delhi': {
    id: 'iit-delhi',
    campusName: 'IIT Delhi',
    defaultQuery: 'IIT Delhi Main Gate New Delhi',
    searchQuery: 'restaurants near IIT Delhi Hauz Khas New Delhi',
    pickupPoints: [
      {
        name: 'Main Gate Kiosk',
        building: 'Security Gate 1',
        coordinates: { lat: 28.545, lng: 77.192 },
        etaMinutes: 3,
        walkingDistance: '220m',
      },
      {
        name: 'Hostel Vindhyachal Lobby',
        building: 'Vindhyachal Hostel Quad',
        coordinates: { lat: 28.547, lng: 77.190 },
        etaMinutes: 5,
        walkingDistance: '350m',
      },
      {
        name: 'Library Quadrangle',
        building: 'Central Library Steps',
        coordinates: { lat: 28.546, lng: 77.194 },
        etaMinutes: 4,
        walkingDistance: '280m',
      },
      {
        name: 'Student Activity Center (SAC)',
        building: 'SAC Indoor Sports Foyer',
        coordinates: { lat: 28.548, lng: 77.188 },
        etaMinutes: 7,
        walkingDistance: '510m',
      },
    ],
  },
  'christ-uni': {
    id: 'christ-uni',
    campusName: 'Christ University',
    defaultQuery: 'Christ University Hosur Road Bengaluru',
    searchQuery: 'restaurants near Christ University Bangalore',
    pickupPoints: [
      {
        name: 'Central Block Plaza',
        building: 'Central Block Main Entrance',
        coordinates: { lat: 12.934, lng: 77.606 },
        etaMinutes: 3,
        walkingDistance: '200m',
      },
      {
        name: 'Auditorium Quad',
        building: 'Main Auditorium Steps',
        coordinates: { lat: 12.935, lng: 77.607 },
        etaMinutes: 4,
        walkingDistance: '260m',
      },
      {
        name: 'Gate 2 Food Court',
        building: 'Gate 2 Security Booth',
        coordinates: { lat: 12.933, lng: 77.605 },
        etaMinutes: 2,
        walkingDistance: '150m',
      },
    ],
  },
  'pes-uni': {
    id: 'pes-uni',
    campusName: 'PES University',
    defaultQuery: 'PES University Ring Road Campus Bengaluru',
    searchQuery: 'restaurants near PES University Banashankari Bangalore',
    pickupPoints: [
      {
        name: 'B-Block Entrance',
        building: 'Block B Foyer',
        coordinates: { lat: 12.935, lng: 77.535 },
        etaMinutes: 3,
        walkingDistance: '180m',
      },
      {
        name: 'MRD Auditorium Foyer',
        building: 'MRD Block',
        coordinates: { lat: 12.936, lng: 77.536 },
        etaMinutes: 4,
        walkingDistance: '310m',
      },
      {
        name: 'Hostel Mess Arch',
        building: 'Boys Hostel Archway',
        coordinates: { lat: 12.934, lng: 77.533 },
        etaMinutes: 5,
        walkingDistance: '400m',
      },
    ],
  },
  'bits-pilani': {
    id: 'bits-pilani',
    campusName: 'BITS Pilani',
    defaultQuery: 'BITS Pilani Rajasthan',
    searchQuery: 'food joints near BITS Pilani campus',
    pickupPoints: [
      {
        name: 'ANC Canteen',
        building: 'ANC Area',
        coordinates: { lat: 28.364, lng: 75.584 },
        etaMinutes: 4,
        walkingDistance: '290m',
      },
      {
        name: 'Red Building Steps',
        building: 'Instructional Division',
        coordinates: { lat: 28.365, lng: 75.586 },
        etaMinutes: 5,
        walkingDistance: '360m',
      },
    ],
  },
};

export const getCampusMapConfig = (campusId: string): CampusMapConfig => {
  return CAMPUS_MAP_CONFIGS[campusId] || CAMPUS_MAP_CONFIGS['iit-delhi'];
};
