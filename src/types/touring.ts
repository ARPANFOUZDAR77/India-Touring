export interface SourceAttribution {
  sourceName: string;
  sourceUrl: string;
  lastVerified: string;
}

export interface BundledPhoto {
  url: string;
  caption: string;
  photographer: string;
  license: string;
  sourceUrl: string;
}

export interface MotorcycleSpec {
  rank: number;
  id: string;
  name: string;
  manufacturer: string;
  photo: string;
  photoAttribution: {
    caption: string;
    photographer: string;
    license: string;
    sourceUrl: string;
  };
  displacement: string;
  power: string;
  torque: string;
  kerbWeight: string;
  seatHeight: string;
  groundClearance: string;
  fuelCapacityLitres: number;
  mileageKmpl: number;
  highwayRangeKm: number;
  suspension: string;
  brakes: string;
  tyreSpecs: string;
  priceExShowroom: string;
  priceNumeric: number;
  pros: string[];
  cons: string[];
  bestConditions: string;
  touringVerdict: string;
  ratings: {
    comfort: number;
    reliability: number;
    mountainCapability: number;
    serviceNetwork: number;
    pillionComfort: number;
    luggageSupport: number;
  };
  source: SourceAttribution;
}

export interface CarSpec {
  rank: number;
  id: string;
  name: string;
  manufacturer: string;
  photo: string;
  photoAttribution: {
    caption: string;
    photographer: string;
    license: string;
    sourceUrl: string;
  };
  engine: string;
  powerTorque: string;
  transmission: string;
  drivetrain: '4WD / 4x4' | 'AWD' | 'RWD' | 'FWD';
  groundClearanceMm: number;
  bootSpaceLitres: string;
  seatingCapacity: string;
  fuelTankLitres: number;
  mileageKmpl: number;
  highwayRangeKm: number;
  safetyRating: string;
  priceExShowroom: string;
  priceNumeric: number;
  pros: string[];
  cons: string[];
  touringVerdict: string;
  ratings: {
    comfort: number;
    reliability: number;
    mountainDriving: number;
    highwayStability: number;
    serviceNetwork: number;
  };
  source: SourceAttribution;
}

export interface IndianLocationNode {
  id: string;
  name: string;
  district: string;
  state: string;
  region: 'North' | 'West' | 'South' | 'East' | 'Northeast' | 'Central';
  lat: number;
  lng: number;
  altitudeMeters: number;
  nearestRailStation: string;
  nearestAirport: string;
  fuelAvailable: boolean;
  medicalFacility: string;
  majorHighways: string[];
}

export interface RouteStopGuide {
  id: string;
  name: string;
  location: string;
  state: string;
  lat: number;
  lng: number;
  altitudeMeters: number;
  category: 'Must-Visit' | 'Optional' | 'Seasonal';
  photo: string;
  description: string;
  whyVisit: string;
  attractions: string[];
  activities: string[];
  recommendedTime: string;
  foodAvailability: string;
  fuelAvailability: string;
  accommodation: string;
  medicalFacilities: string;
  safetyInfo: string;
  seasonalAccessibility: string;
  source: SourceAttribution;
}

export interface RouteOption {
  id: string;
  name: string;
  tagline: string;
  originName: string;
  destinationName: string;
  distanceKm: number;
  estimatedDrivingHours: string;
  recommendedDays: number;
  mainHighways: string[];
  majorTowns: string[];
  mountainPasses: string[];
  fuelStops: string[];
  foodStops: string[];
  accommodationHubs: string[];
  roadDifficulty: 'Moderate Highway' | 'Challenging Mountain' | 'Extreme High-Altitude' | 'Scenic Coastal / Ghats';
  terrain: string;
  seasonalAccessibility: string;
  roadQualityScore: number; // 1-10
  scenicScore: number; // 1-10
  fuelAvailabilityScore: string;
  facilitiesLevel: string;
  estimatedFuelCostInr: number;
  estimatedTollInr: number;
  pros: {
    roadQuality: string;
    scenicBeauty: string;
    fuelAvailability: string;
    accommodation: string;
    facilities: string;
    attractions: string;
  };
  cons: {
    terrainChallenges: string;
    poorSections: string;
    landslideSnowRisks: string;
    trafficAndGaps: string;
    seasonalClosures: string;
  };
  stops: RouteStopGuide[];
  coordinates: [number, number][];
  isVerifiedCorridor: boolean;
  source: SourceAttribution;
}

export interface EncyclopediaDestination {
  id: string;
  name: string;
  state: string;
  region: 'North' | 'West' | 'South' | 'East' | 'Northeast' | 'Central';
  isHiddenGem?: boolean;
  isAdventureHub?: boolean;
  altitudeMeters: number;
  lat: number;
  lng: number;
  photo: string;
  photoCredit: string;
  introduction: string;
  bestSeason: string;
  howToReach: string;
  roadRoutes: string[];
  transportation: {
    nearestAirport: string;
    nearestRailway: string;
    busConnectivity: string;
  };
  placesToCover: string[];
  accommodation: string;
  foodSpecialties: string;
  localTransport: string;
  estimatedDailyExpenseInr: string;
  safetyAndTips: string[];
  permitsRequired: string;
  source: SourceAttribution;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: 'Motorcycle' | 'Car' | 'Camping' | 'Personal';
  priority: 'Essential' | 'Recommended' | 'Optional';
  whatItIs: string;
  whyUseful: string;
  whenNecessary: string;
}

export interface SavedItineraryDay {
  dayNumber: number;
  from: string;
  to: string;
  distanceKm: number;
  estimatedHours: string;
  altitudeGainNote: string;
  stops: string[];
  attractions: string[];
  fuelPlan: string;
  foodStop: string;
  overnightStay: string;
  safetyWarning: string;
}

export interface SavedTrip {
  id: string;
  title: string;
  createdAt: string;
  origin: string;
  destination: string;
  transportMode: 'Motorcycle' | 'Car / SUV' | 'Bus' | 'Train' | 'Flight' | 'Mixed Transportation';
  season: string;
  travellers: number;
  selectedVehicle: string;
  totalDistanceKm: number;
  days: SavedItineraryDay[];
}

export interface OfflineGuideRecord {
  id: string;
  title: string;
  region: string;
  downloadedAt: string;
  sizeKb: number;
  type: 'destination-guide' | 'expedition-handbook' | 'route-pack';
  payload: unknown;
}
