export type PageId =
  | 'home'
  | 'fleet'
  | 'routes'
  | 'pricing'
  | 'facilities'
  | 'policies'
  | 'contact';

export type VehicleCategory = 'all' | 'sedan' | 'mpv' | 'group';

export type RouteCategory = 'all' | 'local' | 'circuit' | 'outstation';

export interface FleetVehicle {
  id: string;
  name: string;
  category: Exclude<VehicleCategory, 'all'>;
  categoryLabel: string;
  seating: string;
  luggage: string;
  acType: string;
  idealFor: string;
  perKmIndicative: number;
  localTransferIndicative: string;
  features: string[];
  imageUrl?: string;
  imageAlt: string;
  summary: string;
}

export interface RouteItem {
  id: string;
  title: string;
  category: Exclude<RouteCategory, 'all'>;
  categoryLabel: string;
  distanceKm: number;
  distanceLabel: string;
  duration: string;
  recommendedVehicle: string;
  startingHint: string;
  stops: string[];
  overview: string;
  note: string;
}

export interface PricingNotes {
  sedanPerKm: number;
  mpvPerKm: number;
  groupPerKm: number;
  minKmPerDay: number;
  driverAllowancePerDay: number;
  nightHaltCharge: number;
  localBaseNote: string;
  perKmNote: string;
  driverAllowanceNote: string;
  tollParkingNote: string;
  seasonalNote: string;
  lastUpdated: string;
}

export interface PolicyRule {
  id: string;
  title: string;
  category: string;
  description: string;
  enabled: boolean;
}

export interface TripDraft {
  tripType: 'local' | 'circuit' | 'outstation';
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  dropoffDate: string;
  dropoffTime: string;
  passengers: number;
  vehicleClass: string;
  accessibilityNeeded: boolean;
  specialNotes: string;
}

export interface InquiryRecord {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email: string;
  tripType: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  dropoffDate: string;
  dropoffTime: string;
  passengers: number;
  vehicleClass: string;
  accessibilityNeeded: boolean;
  notes: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  availability: string;
}
