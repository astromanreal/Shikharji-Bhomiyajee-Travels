import type {
  FacilityItem,
  FleetVehicle,
  PageId,
  PolicyRule,
  PricingNotes,
  RouteItem,
  TripDraft,
} from '../types';

export const BUSINESS = {
  name: 'Shikharji Bhomiyajee Travels',
  shortName: 'Bhomiyajee Travels',
  phoneDisplay: '076349 90697',
  phoneInternational: '+91 76349 90697',
  phoneHref: 'tel:+917634990697',
  whatsappNumber: '917634990697',
  addressLine1: 'Madhuban, Giridih',
  addressLine2: 'Jharkhand 825329, India',
  fullAddress: 'Madhuban, Giridih, Jharkhand 825329, India',
  rating: '4.8',
  reviewCount: '66',
  hoursLabel: 'Open 24 hours, 7 days a week',
  mapsQuery: 'Shikharji Bhomiyajee Travels, Madhuban, Giridih, Jharkhand 825329',
  mapsOpenUrl:
    'https://www.google.com/maps/search/?api=1&query=Shikharji+Bhomiyajee+Travels+Madhuban+Giridih+Jharkhand+825329',
  emailPlaceholder: '[Official email address — pending verification]',
  socials: [
    {
      platform: 'Instagram',
      status: 'Placeholder — profile URL pending client verification',
      handle: '@shikharji_bhomiyajee_placeholder',
    },
    {
      platform: 'Facebook',
      status: 'Placeholder — page URL pending client verification',
      handle: 'Shikharji Bhomiyajee Travels (unverified link)',
    },
    {
      platform: 'YouTube',
      status: 'Placeholder — channel URL pending client verification',
      handle: 'Channel pending confirmation',
    },
  ],
};

export const IMAGES = {
  heroParasnath: '/src/assets/images/hero_parasnath_dawn_1798564676613.jpg',
  fleetMpv: '/src/assets/images/fleet_innova_crysta_1798564678477.jpg',
  fleetSedan: '/src/assets/images/fleet_sedan_dzire_1798564678378.jpg',
  fleetGroup: '/src/assets/images/fleet_tempo_traveller_1798564678919.jpg',
  outstationRoad: '/src/assets/images/route_outstation_highway_1798564679589.jpg',
};

export const NAV_ITEMS: Array<{ id: PageId; label: string; fullTitle: string }> = [
  { id: 'home', label: 'Home', fullTitle: 'Home' },
  { id: 'fleet', label: 'Fleet', fullTitle: 'Fleet & Services' },
  { id: 'routes', label: 'Routes', fullTitle: 'Routes & Packages' },
  { id: 'pricing', label: 'Pricing', fullTitle: 'Pricing Guide' },
  { id: 'facilities', label: 'Facilities', fullTitle: 'Accessibility & Facilities' },
  { id: 'policies', label: 'Policies', fullTitle: 'Policies' },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'sedan',
    name: 'Executive Sedan (Dzire / Etios class)',
    category: 'sedan',
    categoryLabel: 'Sedan',
    seating: 'Up to 4 passengers',
    luggage: '2 medium bags + hand luggage',
    acType: 'Climate-controlled AC',
    idealFor: 'Couples, solo pilgrims, railway station transfers',
    perKmIndicative: 12,
    localTransferIndicative: 'Confirm on call / WhatsApp',
    features: [
      'Clean fabric seating with headrests',
      'Generous legroom for 3–4 hour highway runs',
      'Smooth suspension for hill approach roads',
      'Experienced local highway driver',
    ],
    imageUrl: IMAGES.fleetSedan,
    imageAlt: 'Spotless white executive sedan parked on a quiet tree-lined road in morning light',
    summary:
      'A practical, quiet choice for quick Parasnath or Giridih station transfers and comfortable intercity journeys for small families.',
  },
  {
    id: 'mpv',
    name: 'Premium MPV / SUV (Innova / Ertiga class)',
    category: 'mpv',
    categoryLabel: 'MPV & SUV',
    seating: '6 to 7 passengers',
    luggage: '4–5 bags (carrier on request)',
    acType: 'Dual-zone rear AC vents',
    idealFor: 'Families, senior pilgrims, Panchteerth & multi-day circuits',
    perKmIndicative: 18,
    localTransferIndicative: 'Confirm on call / WhatsApp',
    features: [
      'Easy step-in height for senior citizens',
      'Reclining middle-row seating for long yatras',
      'Dedicated luggage space plus optional roof carrier',
      'Rear AC vents for warm Jharkhand afternoons',
    ],
    imageUrl: IMAGES.fleetMpv,
    imageAlt: 'Pearl white modern 7-seater executive MPV parked in a clean stone courtyard',
    summary:
      'Our most requested vehicle for multi-tirth circuits and Ranchi or Patna airport runs, balancing cabin space with composed highway comfort.',
  },
  {
    id: 'group',
    name: 'Executive Tempo Traveller (12–17 Seater)',
    category: 'group',
    categoryLabel: 'Group Coach',
    seating: '12 to 17 passengers',
    luggage: 'Dedicated rear luggage bay',
    acType: 'Individual overhead AC vents',
    idealFor: 'Sangh groups, extended families, corporate retreats',
    perKmIndicative: 26,
    localTransferIndicative: 'Custom quote by group size',
    features: [
      'Push-back cushioned seats with aisle access',
      'High roofline for effortless boarding',
      'Ample room for group luggage and prasad boxes',
      'Coordinated rest stops on long circuits',
    ],
    imageUrl: IMAGES.fleetGroup,
    imageAlt: 'Modern white executive tourist minibus parked beside a sandstone courtyard',
    summary:
      'Designed so an entire sangh or joint family travels together on one schedule across Madhuban, Rajgir, Pawapuri, Gaya, and Patna.',
  },
  {
    id: 'shuttle',
    name: 'Local Madhuban Shuttle & Hatchback',
    category: 'sedan',
    categoryLabel: 'Local Transfer',
    seating: 'Up to 4 passengers',
    luggage: '2 cabin bags',
    acType: 'AC / Non-AC on request',
    idealFor: 'Dharamshala to Taleti base, early morning Vandana drops',
    perKmIndicative: 11,
    localTransferIndicative: 'Point-to-point basis',
    features: [
      '24/7 dispatch for 3:00 AM–5:00 AM hill starts',
      'Familiar with all dharamshala gates and lanes',
      'Wait-and-return option after darshan',
      'Quick phone dispatch from Madhuban office',
    ],
    imageAlt: 'Local Madhuban shuttle and compact transfer cab option',
    summary:
      'Reliable short-distance mobility around Madhuban, Bhoomiya Baba temple gates, Taleti starting points, and local station pickups.',
  },
];

export const ROUTES: RouteItem[] = [
  {
    id: 'parasnath-station',
    title: 'Parasnath Station (Isri) ↔ Madhuban',
    category: 'local',
    categoryLabel: 'Local Madhuban',
    distanceKm: 18,
    distanceLabel: '~18 km one way',
    duration: '30–40 min',
    recommendedVehicle: 'Sedan / MPV',
    startingHint: 'Indicative local slab — confirm on call',
    stops: ['Parasnath Railway Station (Isri)', 'NH-19 approach', 'Madhuban Dharamshalas / Taleti'],
    overview:
      'Our most frequent transfer, timed strictly to train arrivals including late-night and early-morning express halts.',
    note: 'Share train number during inquiry so the driver tracks delays automatically.',
  },
  {
    id: 'giridih-station',
    title: 'Giridih Railway Station ↔ Madhuban',
    category: 'local',
    categoryLabel: 'Local Madhuban',
    distanceKm: 28,
    distanceLabel: '~28 km one way',
    duration: '45–60 min',
    recommendedVehicle: 'Sedan / MPV',
    startingHint: 'Indicative local slab — confirm on call',
    stops: ['Giridih Station', 'Pirtand stretch', 'Madhuban main market / Dharamshala'],
    overview:
      'Smooth direct pickup between Giridih town and Madhuban accommodations without waiting for shared autos.',
    note: 'Available 24/7 with advance slot confirmation.',
  },
  {
    id: 'madhuban-darshan',
    title: 'Madhuban Local & Taleti Base Transfers',
    category: 'local',
    categoryLabel: 'Local Madhuban',
    distanceKm: 12,
    distanceLabel: 'Local circuit',
    duration: 'Flexible half/full day',
    recommendedVehicle: 'Hatchback / Sedan / MPV',
    startingHint: 'Custom local package',
    stops: ['Dharamshala pickup', 'Taleti starting point', 'Bhomiyaji Dham & local temples', 'Return drop'],
    overview:
      'Dedicated local standby covering pre-dawn hill departure drops, evening return pickups, and local temple visits.',
    note: 'Wheelchair-friendly drop coordination available near flat access points.',
  },
  {
    id: 'panchteerth-circuit',
    title: 'Panchteerth & Bihar Jain Circuit',
    category: 'circuit',
    categoryLabel: 'Multi-Tirth Circuit',
    distanceKm: 620,
    distanceLabel: '~580–650 km round trip',
    duration: '2 to 4 days (custom)',
    recommendedVehicle: 'MPV / Tempo Traveller',
    startingHint: 'Per-km + driver allowance (confirm)',
    stops: ['Madhuban (Shikharji)', 'Pawapuri (Jal Mandir)', 'Rajgir', 'Kundalpur', 'Lachhuar / Champapuri (optional)'],
    overview:
      'Our signature pilgrimage circuit designed around calm morning darshan hours, clean rest halts, and flexible pacing for senior travelers.',
    note: 'Final route order and hotel/dharamshala stoppages tailored to your group schedule.',
  },
  {
    id: 'gaya-circuit',
    title: 'Gaya & Bodh Gaya Yatra',
    category: 'circuit',
    categoryLabel: 'Multi-Tirth Circuit',
    distanceKm: 360,
    distanceLabel: '~180 km one way',
    duration: '4.5–5.5 hrs one way',
    recommendedVehicle: 'Sedan / MPV / Tempo',
    startingHint: 'One-way or round-trip quote',
    stops: ['Madhuban', 'Barhi / GT Road', 'Gaya Junction / Airport', 'Bodh Gaya (optional)'],
    overview:
      'Comfortable highway transit linking Shri Sammed Shikharji with Gaya rail/air connections and sacred shrines around Bodh Gaya.',
    note: 'Early departures recommended to avoid afternoon highway traffic.',
  },
  {
    id: 'deoghar-circuit',
    title: 'Deoghar (Baidyanath Dham) & Basukinath',
    category: 'circuit',
    categoryLabel: 'Multi-Tirth Circuit',
    distanceKm: 240,
    distanceLabel: '~115–130 km one way',
    duration: '3–3.5 hrs one way',
    recommendedVehicle: 'Sedan / MPV',
    startingHint: 'Day return or overnight option',
    stops: ['Madhuban', 'Giridih', 'Deoghar', 'Basukinath Dham (optional)'],
    overview:
      'Popular same-day or overnight spiritual excursion combining comfortable AC transport with flexible darshan wait time.',
    note: 'Airport drop at Deoghar (DGH) can be bundled into the same itinerary.',
  },
  {
    id: 'ranchi-route',
    title: 'Ranchi Airport & Railway Station',
    category: 'outstation',
    categoryLabel: 'Outstation',
    distanceKm: 195,
    distanceLabel: '~190–205 km one way',
    duration: '4.5–5.5 hrs',
    recommendedVehicle: 'Sedan / MPV / Tempo',
    startingHint: 'Indicative per-km billing',
    stops: ['Madhuban', 'Bagodar / Hazaribagh / Ramgarh bypass', 'Birsa Munda Airport (IXR) / Ranchi Station'],
    overview:
      'Direct door-to-door outstation transfers between Madhuban and Ranchi Airport or Ranchi Junction with punctual flight buffer planning.',
    note: 'Toll and airport parking receipts shared transparently at trip end.',
  },
  {
    id: 'patna-route',
    title: 'Patna Junction & Patna Airport',
    category: 'outstation',
    categoryLabel: 'Outstation',
    distanceKm: 245,
    distanceLabel: '~235–260 km one way',
    duration: '6–7 hrs',
    recommendedVehicle: 'MPV / Sedan / Tempo',
    startingHint: 'Indicative per-km billing',
    stops: ['Madhuban', 'Koderma / Nawada / Bihar Sharif', 'Patna Junction / JPN Airport (PAT)'],
    overview:
      'Reliable long-distance transfer connecting pilgrims arriving via Patna rail or air hubs directly to Madhuban dharamshalas.',
    note: 'Break stops at clean family restaurants arranged along the highway.',
  },
  {
    id: 'dhanbad-route',
    title: 'Dhanbad Junction & Bokaro',
    category: 'outstation',
    categoryLabel: 'Outstation',
    distanceKm: 65,
    distanceLabel: '~60–75 km one way',
    duration: '1.5–2 hrs',
    recommendedVehicle: 'Sedan / MPV',
    startingHint: 'One-way or return drop',
    stops: ['Madhuban', 'Topchanchi / NH-19', 'Dhanbad Junction / Bokaro City'],
    overview:
      'Fast, straightforward railhead connectivity via the Grand Trunk highway for travelers boarding major East India trains.',
    note: 'Zero last-minute surge surprises once the slot is confirmed.',
  },
  {
    id: 'kolkata-route',
    title: 'Kolkata (Howrah / Airport)',
    category: 'outstation',
    categoryLabel: 'Outstation',
    distanceKm: 335,
    distanceLabel: '~320–350 km one way',
    duration: '7–8.5 hrs',
    recommendedVehicle: 'MPV / Sedan / Tempo',
    startingHint: 'Custom outstation quote',
    stops: ['Madhuban', 'Asansol / Durgapur Expressway', 'Howrah Station / CCU Airport'],
    overview:
      'Direct interstate drop along NH-19 for families and pilgrim groups preferring private, luggage-friendly travel from Kolkata.',
    note: 'West Bengal interstate permit & toll terms confirmed upfront before dispatch.',
  },
];

export const DEFAULT_PRICING_NOTES: PricingNotes = {
  sedanPerKm: 12,
  mpvPerKm: 18,
  groupPerKm: 26,
  minKmPerDay: 250,
  driverAllowancePerDay: 350,
  nightHaltCharge: 400,
  localBaseNote:
    'Local Madhuban, Parasnath Station (Isri), and Giridih Station transfers are quoted on a fixed point-to-point basis depending on vehicle type, waiting duration, and exact pickup time (including 2:00 AM–5:00 AM slots).',
  perKmNote:
    'Outstation fares shown are indicative baseline per-kilometre figures for AC vehicles. Garage-to-garage calculation or minimum daily kilometre billing (typically 250 km/day for round trips) applies as confirmed prior to dispatch.',
  driverAllowanceNote:
    'Standard driver allowance (bhatta) covers daily meals during outstation travel and applies per calendar day. Night halt charges apply when the vehicle stays overnight outside Madhuban.',
  tollParkingNote:
    'Highway tolls, railway station / airport parking fees, interstate entry taxes (e.g., Bihar / West Bengal), and state permits are billed separately at actuals with receipts shared at the end of the journey.',
  seasonalNote:
    'During peak pilgrimage dates (Paryushan, Kartik Purnima, Mahavir Jayanti, winter school vacations), advance booking is strongly advised and final fares are confirmed over call or WhatsApp.',
  lastUpdated: 'Demo baseline — editable by business owner',
};

export const DEFAULT_POLICY_RULES: PolicyRule[] = [
  {
    id: 'gov-id',
    title: 'Valid Government ID Requirement',
    category: 'Identification',
    description:
      'At least one lead traveler should carry a valid government-issued photo ID (Aadhaar Card, Voter ID, Driving Licence, or Passport) for outstation and interstate checkpoints.',
    enabled: true,
  },
  {
    id: 'slot-confirm',
    title: 'Advance Slot Confirmation',
    category: 'Booking',
    description:
      'All pickups, multi-tirth circuits, and late-night/early-morning transfers are finalized only after written confirmation over WhatsApp (+91 76349 90697) or phone call.',
    enabled: true,
  },
  {
    id: 'fuel-toll',
    title: 'Fuel, Toll & Parking Terms',
    category: 'Charges',
    description:
      'Quoted per-km fares include fuel and vehicle usage. Highway tolls, airport/station parking, and interstate entry permits are payable at actuals unless bundled in an all-inclusive written quote.',
    enabled: true,
  },
  {
    id: 'night-halt',
    title: 'Driver Allowance & Night Halt',
    category: 'Charges',
    description:
      'Outstation multi-day trips include a per-day driver allowance. Journeys spanning late night (after 10:00 PM) or overnight halts away from Madhuban carry a pre-confirmed night halt charge.',
    enabled: true,
  },
  {
    id: 'waiting-window',
    title: 'Station Delay & Waiting Grace Period',
    category: 'Schedule',
    description:
      'Share your train or flight number ahead of travel so dispatch adjusts pickup timing smoothly. Extended voluntary waiting beyond the agreed window may attract nominal waiting charges.',
    enabled: true,
  },
  {
    id: 'cancellation',
    title: 'Cancellation & Rescheduling Guidelines',
    category: 'Changes',
    description:
      'Date or timing changes are accommodated free of charge whenever vehicles are available. Please notify us at least 12–24 hours prior for outstation cancellations so slots can be released fairly.',
    enabled: true,
  },
  {
    id: 'pilgrim-conduct',
    title: 'Clean Cabin & Pilgrim Courtesy',
    category: 'Comfort',
    description:
      'To preserve a calm, respectful environment for all Shri Sammed Shikharji pilgrims, vehicles remain strictly non-smoking and free from alcohol.',
    enabled: true,
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'availability-24x7',
    title: '24-Hour Availability',
    summary: 'Day-and-night dispatch anchored in Madhuban.',
    detail:
      'Whether your train arrives at Parasnath Junction at 2:30 AM or your group starts the Shikharji Vandana before dawn, our phone line and drivers operate around the clock.',
    availability: '24/7 dispatch',
  },
  {
    id: 'appointments',
    title: 'Online & Onsite Appointments',
    summary: 'Book remotely or walk in to plan face-to-face.',
    detail:
      'Confirm vehicles ahead via web inquiry, phone call, or WhatsApp, or visit our Madhuban desk in person to review vehicles, maps, and circuit timing.',
    availability: 'Remote & walk-in',
  },
  {
    id: 'trip-planning',
    title: 'Dedicated Trip Planning Support',
    summary: 'Realistic routes paced for families and elders.',
    detail:
      'We help structure Panchteerth, Gaya, Deoghar, and Ranchi/Patna connections with practical buffer times for flights, trains, meals, and rest halts.',
    availability: 'Complimentary guidance',
  },
  {
    id: 'fleet-care',
    title: 'Well-Maintained Vehicles',
    summary: 'Clean AC cabins inspected before every outstation run.',
    detail:
      'All sedans, MPVs, and group travellers undergo routine servicing, tyre and brake checks, and thorough interior cleaning between pilgrim bookings.',
    availability: 'Inspected per trip',
  },
  {
    id: 'restroom',
    title: 'Gender-Neutral Restroom',
    summary: 'Clean, inclusive restroom access at our Madhuban facility.',
    detail:
      'Travelers waiting before check-in or returning from the hill have convenient access to a well-kept gender-neutral restroom on site.',
    availability: 'Onsite amenity',
  },
  {
    id: 'wheelchair',
    title: 'Wheelchair-Accessible Entrance & Parking',
    summary: 'Step-free approach and convenient boarding space.',
    detail:
      'Our Madhuban premises offer a wheelchair-accessible entrance and dedicated level parking so senior pilgrims and guests using mobility aids can board comfortably.',
    availability: 'Step-free access',
  },
];

export const REVIEW_HIGHLIGHTS = [
  {
    quote:
      'Pickup at Parasnath station was right on time even past midnight. The car was spotless and the driver knew every dharamshala gate in Madhuban.',
    author: 'Representative Pilgrim Feedback',
    trip: 'Parasnath Station → Madhuban',
  },
  {
    quote:
      'Booked a 3-day Panchteerth circuit for elderly parents. Driving was calm and steady, rest stops were clean, and final charges matched what was discussed.',
    author: 'Representative Family Feedback',
    trip: 'Madhuban · Rajgir · Pawapuri',
  },
  {
    quote:
      'Clear communication on WhatsApp before the Ranchi Airport drop. Having extra buffer time planned saved us stress during highway rain.',
    author: 'Representative Traveler Feedback',
    trip: 'Madhuban → Ranchi Airport',
  },
];

export const DEFAULT_TRIP_DRAFT = (): TripDraft => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextDay = new Date();
  nextDay.setDate(nextDay.getDate() + 2);
  const toIso = (d: Date) => d.toISOString().split('T')[0];

  return {
    tripType: 'local',
    pickupLocation: 'Parasnath Railway Station (Isri)',
    dropLocation: 'Madhuban, Shri Sammed Shikharji',
    pickupDate: toIso(tomorrow),
    pickupTime: '06:00',
    dropoffDate: toIso(nextDay),
    dropoffTime: '18:00',
    passengers: 4,
    vehicleClass: 'MPV / SUV (Innova / Ertiga class)',
    accessibilityNeeded: false,
    specialNotes: '',
  };
};

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildInquiryWhatsAppMessage(draft: Partial<TripDraft> & { fullName?: string; phone?: string }): string {
  const lines = [
    'Namaste Shikharji Bhomiyajee Travels,',
    'I would like to inquire about a cab / yatra booking:',
  ];
  if (draft.fullName) lines.push(`Name: ${draft.fullName}`);
  if (draft.phone) lines.push(`Phone: ${draft.phone}`);
  if (draft.tripType) lines.push(`Service: ${draft.tripType}`);
  if (draft.pickupLocation) lines.push(`Pickup: ${draft.pickupLocation}`);
  if (draft.dropLocation) lines.push(`Drop / Circuit: ${draft.dropLocation}`);
  if (draft.pickupDate) lines.push(`Pickup Date/Time: ${draft.pickupDate} ${draft.pickupTime || ''}`.trim());
  if (draft.dropoffDate) lines.push(`Return / Drop-off: ${draft.dropoffDate} ${draft.dropoffTime || ''}`.trim());
  if (draft.passengers) lines.push(`Passengers: ${draft.passengers}`);
  if (draft.vehicleClass) lines.push(`Preferred Vehicle: ${draft.vehicleClass}`);
  if (draft.accessibilityNeeded) lines.push('Requirement: Wheelchair / senior boarding assistance needed');
  if (draft.specialNotes) lines.push(`Notes: ${draft.specialNotes}`);
  lines.push('Please share vehicle availability and final fare confirmation.');
  return lines.join('\n');
}
