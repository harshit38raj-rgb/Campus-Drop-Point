export type Campus = {
  id: string;
  name: string;
  city: string;
  lat: number;
  lng: number;
  pickupPoints: string[];
};

export const CAMPUSES: Campus[] = [
  {
    id: 'christ-uni',
    name: 'Christ University',
    city: 'Bengaluru',
    lat: 12.9348, // TODO: Replace with exact campus coordinates
    lng: 77.6056,
    pickupPoints: ['Central Block Plaza', 'Auditorium Quad', 'Gate 2 Food Court', 'Block IV Foyer'],
  },
  {
    id: 'pw-ioi-blr',
    name: 'PW IOI Bengaluru',
    city: 'Bengaluru',
    lat: 12.9279, // TODO: Replace with exact campus coordinates
    lng: 77.6271,
    pickupPoints: ['Tech Hub Lobby', 'Innovation Block Foyer', 'Hostel Gate 1'],
  },
  {
    id: 'pw-ioi-noida',
    name: 'PW IOI Noida',
    city: 'Noida',
    lat: 28.5355, // TODO: Replace with exact campus coordinates
    lng: 77.3910,
    pickupPoints: ['Sector 62 Campus Gate', 'Coding Arena Foyer', 'Student Mess Quad'],
  },
  {
    id: 'pw-ioi-pune',
    name: 'PW IOI Pune',
    city: 'Pune',
    lat: 18.5204, // TODO: Replace with exact campus coordinates
    lng: 73.8567,
    pickupPoints: ['Hinjewadi Tech Park Kiosk', 'Main Academic Building', 'Hostel Block A Entry'],
  },
  {
    id: 'pw-ioi-lucknow',
    name: 'PW IOI Lucknow',
    city: 'Lucknow',
    lat: 26.8467, // TODO: Replace with exact campus coordinates
    lng: 80.9462,
    pickupPoints: ['Hazratganj Centre Gate', 'Study Hall Foyer', 'Cafeteria Courtyard'],
  },
  {
    id: 'iit-delhi',
    name: 'IIT Delhi',
    city: 'New Delhi',
    lat: 28.5450, // TODO: Replace with exact campus coordinates
    lng: 77.1926,
    pickupPoints: ['Main Gate Kiosk', 'Hostel Vindhyachal Lobby', 'Library Quadrangle', 'Student Activity Center (SAC)'],
  },
  {
    id: 'pes-uni',
    name: 'PES University',
    city: 'Bengaluru',
    lat: 12.9352, // TODO: Replace with exact campus coordinates
    lng: 77.5350,
    pickupPoints: ['B-Block Entrance', 'MRD Auditorium Foyer', 'Hostel Mess Arch'],
  },
  {
    id: 'bits-pilani',
    name: 'BITS Pilani',
    city: 'Pilani',
    lat: 28.3639, // TODO: Replace with exact campus coordinates
    lng: 75.5862,
    pickupPoints: ['ANC Canteen', 'Red Building Steps', 'VFAST Circle'],
  },
];

// Helper to group campuses by city
export const getCampusesByCity = () => {
  const grouped: { [city: string]: Campus[] } = {};
  CAMPUSES.forEach((campus) => {
    if (!grouped[campus.city]) {
      grouped[campus.city] = [];
    }
    grouped[campus.city].push(campus);
  });
  return grouped;
};
