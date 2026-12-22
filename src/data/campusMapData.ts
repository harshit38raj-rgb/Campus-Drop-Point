export type CampusBuilding = {
  id: string;
  name: string;
  type: 'hostel' | 'academic' | 'facility' | 'gate';
  x: number; // percentage coordinate on SVG map
  y: number;
  description: string;
};

export type CampusMapData = {
  campusName: string;
  pickupPointName: string;
  distanceMeters: number;
  etaMinutes: number;
  crowdLevel: 'Low' | 'Moderate' | 'High';
  pickupSlot: string;
  buildings: CampusBuilding[];
  walkingRouteCoords: string; // SVG path points
};

export const INITIAL_CAMPUS_MAP: CampusMapData = {
  campusName: "IIT Delhi Campus",
  pickupPointName: "Main College Cafeteria Quad",
  distanceMeters: 350,
  etaMinutes: 4,
  crowdLevel: "Low",
  pickupSlot: "1:15 PM - 1:30 PM",
  buildings: [
    { id: 'b1', name: 'Hostel Vindhyachal', type: 'hostel', x: 20, y: 30, description: 'Assumed student starting location (Your Hostel)' },
    { id: 'b2', name: 'Main College Cafeteria', type: 'facility', x: 55, y: 45, description: 'Designated Swiggy Campus Meal Drop collection point' },
    { id: 'b3', name: 'Central Library', type: 'academic', x: 40, y: 70, description: 'Quiet study zone & reading hall' },
    { id: 'b4', name: 'Academic Block (LHC)', type: 'academic', x: 75, y: 30, description: 'Lecture halls & department labs' },
    { id: 'b5', name: 'Sports Ground', type: 'facility', x: 70, y: 75, description: 'Football & cricket stadium' },
    { id: 'b6', name: 'Main Gate Kiosk', type: 'gate', x: 25, y: 85, description: 'Security checkpoint & visitor entry' },
  ],
  walkingRouteCoords: "M 120 110 Q 200 140 280 180 T 360 210",
};
