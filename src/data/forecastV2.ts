export type RestaurantForecastItem = {
  restaurantId: string;
  restaurantName: string;
  expectedOrdersDrop: number;
  peakWindow: string;
  prepStartTime: string;
  prepReadinessChecklist: { task: string; done: boolean }[];
  hourlyDemand: { hour: string; orders: number }[];
  businessBenefits: string[];
};

export const RESTAURANT_FORECASTS_V2: RestaurantForecastItem[] = [
  {
    restaurantId: 'r-1',
    restaurantName: 'Campus Kitchen & Thalis',
    expectedOrdersDrop: 32,
    peakWindow: '1:00 PM - 1:15 PM',
    prepStartTime: '12:15 PM',
    prepReadinessChecklist: [
      { task: 'Bulk Dal Makhani simmering in large stockpot', done: true },
      { task: 'Rotis pre-pressed and stacked in insulated warmers', done: true },
      { task: 'Eco-friendly compartment thali boxes staged', done: true },
      { task: 'Swiggy volunteer pickup slots assigned at Vindhyachal Lobby', done: true },
    ],
    hourlyDemand: [
      { hour: '11:30 AM', orders: 4 },
      { hour: '12:00 PM', orders: 12 },
      { hour: '12:30 PM', orders: 28 },
      { hour: '1:00 PM (Drop Peak)', orders: 32 },
      { hour: '1:30 PM', orders: 8 },
    ],
    businessBenefits: [
      'Zero idle kitchen capacity during pre-lunch hour (11:30 AM - 12:30 PM)',
      'Single bulk handover batch reduces delivery rider wait times by 75%',
      'Predictable batch prep eliminates ingredient wastage and packaging scrambles',
    ],
  },
  {
    restaurantId: 'r-2',
    restaurantName: 'Biryani House & More',
    expectedOrdersDrop: 35,
    peakWindow: '1:15 PM - 1:30 PM',
    prepStartTime: '11:45 AM',
    prepReadinessChecklist: [
      { task: 'Basmati rice soak & chicken marinade completed', done: true },
      { task: 'Clay handis/foil bulk trays sealed with dough', done: true },
      { task: 'Raita and salan portioned into secure condiment cups', done: true },
      { task: 'Library Quadrangle volunteer drop team confirmed', done: true },
    ],
    hourlyDemand: [
      { hour: '12:00 PM', orders: 6 },
      { hour: '12:30 PM', orders: 15 },
      { hour: '1:00 PM', orders: 26 },
      { hour: '1:15 PM (Drop Peak)', orders: 35 },
      { hour: '2:00 PM', orders: 5 },
    ],
    businessBenefits: [
      'Guaranteed bulk volume per batch allows simultaneous dum cooking',
      'Higher gross margins due to streamlined single-destination student dispatch',
      'Strong student brand recall leading to peak dinner repeat orders',
    ],
  },
];
