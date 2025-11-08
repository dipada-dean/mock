import { FreightLocation } from "@/components/FreightMapView";

export const mockFreightLocations: FreightLocation[] = [
  // Empty Trucks (Available Capacity)
  {
    id: "empty_001",
    latitude: 32.7767,
    longitude: -96.7970,
    type: "empty_truck",
    title: "Swift Transportation - Unit 247",
    subtitle: "53ft Dry Van Available",
    details: {
      driver: "John Smith",
      equipment: "53ft Dry Van",
      destination: "Available for dispatch",
    },
  },
  {
    id: "empty_002",
    latitude: 32.8998,
    longitude: -97.0403,
    type: "empty_truck",
    title: "JB Hunt - Unit 189",
    subtitle: "53ft Reefer Available",
    details: {
      driver: "Maria Garcia",
      equipment: "53ft Reefer",
      destination: "Available for dispatch",
    },
  },
  {
    id: "empty_003",
    latitude: 32.6593,
    longitude: -96.8444,
    type: "empty_truck",
    title: "Schneider - Unit 156",
    subtitle: "48ft Flatbed Available",
    details: {
      driver: "Robert Johnson",
      equipment: "48ft Flatbed",
      destination: "Available for dispatch",
    },
  },
  {
    id: "empty_004",
    latitude: 32.9483,
    longitude: -96.7299,
    type: "empty_truck",
    title: "Prime Inc - Unit 334",
    subtitle: "53ft Dry Van Available",
    details: {
      driver: "Sarah Wilson",
      equipment: "53ft Dry Van",
      destination: "Available for dispatch",
    },
  },
  {
    id: "empty_005",
    latitude: 32.7357,
    longitude: -97.1081,
    type: "empty_truck",
    title: "Werner - Unit 445",
    subtitle: "53ft Reefer Available",
    details: {
      driver: "Mike Davis",
      equipment: "53ft Reefer",
      destination: "Available for dispatch",
    },
  },

  // Loaded Trucks (In Transit)
  {
    id: "loaded_001",
    latitude: 32.8207,
    longitude: -96.8722,
    type: "loaded_truck",
    title: "Swift Transportation - Unit 198",
    subtitle: "En route to Phoenix, AZ",
    details: {
      driver: "David Brown",
      equipment: "53ft Dry Van",
      destination: "Phoenix, AZ",
      weight: "42,000 lbs",
      eta: "2 hours",
    },
  },
  {
    id: "loaded_002",
    latitude: 32.7555,
    longitude: -96.9444,
    type: "loaded_truck",
    title: "JB Hunt - Unit 267",
    subtitle: "En route to Denver, CO",
    details: {
      driver: "Lisa Anderson",
      equipment: "53ft Reefer",
      destination: "Denver, CO",
      weight: "38,500 lbs",
      eta: "4 hours",
    },
  },
  {
    id: "loaded_003",
    latitude: 32.6890,
    longitude: -96.7589,
    type: "loaded_truck",
    title: "Schneider - Unit 389",
    subtitle: "En route to Las Vegas, NV",
    details: {
      driver: "Tom Wilson",
      equipment: "48ft Flatbed",
      destination: "Las Vegas, NV",
      weight: "45,000 lbs",
      eta: "6 hours",
    },
  },
  {
    id: "loaded_004",
    latitude: 32.8456,
    longitude: -96.6789,
    type: "loaded_truck",
    title: "Prime Inc - Unit 512",
    subtitle: "En route to Albuquerque, NM",
    details: {
      driver: "Jennifer Lee",
      equipment: "53ft Dry Van",
      destination: "Albuquerque, NM",
      weight: "41,200 lbs",
      eta: "3 hours",
    },
  },

  // Freight Pickup Points
  {
    id: "pickup_001",
    latitude: 32.7831,
    longitude: -96.8067,
    type: "freight_pickup",
    title: "Walmart Distribution Center",
    subtitle: "Ready for pickup - 42,000 lbs",
    details: {
      equipment: "53ft Dry Van Required",
      weight: "42,000 lbs",
      value: "$2,450",
      destination: "Phoenix, AZ",
    },
  },
  {
    id: "pickup_002",
    latitude: 32.7174,
    longitude: -96.9570,
    type: "freight_pickup",
    title: "Fresh Foods Distribution",
    subtitle: "Refrigerated freight - 38,500 lbs",
    details: {
      equipment: "53ft Reefer Required",
      weight: "38,500 lbs",
      value: "$3,200",
      destination: "Denver, CO",
    },
  },
  {
    id: "pickup_003",
    latitude: 32.8123,
    longitude: -96.7456,
    type: "freight_pickup",
    title: "Construction Supply Co",
    subtitle: "Steel beams - 45,000 lbs",
    details: {
      equipment: "48ft Flatbed Required",
      weight: "45,000 lbs",
      value: "$3,580",
      destination: "Las Vegas, NV",
    },
  },
  {
    id: "pickup_004",
    latitude: 32.9012,
    longitude: -96.8234,
    type: "freight_pickup",
    title: "Electronics Warehouse",
    subtitle: "High-value electronics - 28,000 lbs",
    details: {
      equipment: "53ft Dry Van Required",
      weight: "28,000 lbs",
      value: "$4,200",
      destination: "Austin, TX",
    },
  },

  // Freight Delivery Points
  {
    id: "delivery_001",
    latitude: 32.7489,
    longitude: -96.8031,
    type: "freight_delivery",
    title: "Target Distribution Center",
    subtitle: "Scheduled delivery - 39,000 lbs",
    details: {
      equipment: "53ft Dry Van",
      weight: "39,000 lbs",
      value: "$2,890",
      eta: "1 hour",
    },
  },
  {
    id: "delivery_002",
    latitude: 32.8567,
    longitude: -96.9123,
    type: "freight_delivery",
    title: "Home Depot Store #4521",
    subtitle: "Building materials - 44,500 lbs",
    details: {
      equipment: "48ft Flatbed",
      weight: "44,500 lbs",
      value: "$3,150",
      eta: "30 minutes",
    },
  },
  {
    id: "delivery_003",
    latitude: 32.6789,
    longitude: -96.7890,
    type: "freight_delivery",
    title: "Kroger Distribution",
    subtitle: "Frozen goods delivery - 36,800 lbs",
    details: {
      equipment: "53ft Reefer",
      weight: "36,800 lbs",
      value: "$2,750",
      eta: "45 minutes",
    },
  },
];

// Additional locations for Houston area
export const houstonFreightLocations: FreightLocation[] = [
  {
    id: "houston_empty_001",
    latitude: 29.7604,
    longitude: -95.3698,
    type: "empty_truck",
    title: "Knight Transportation - Unit 678",
    subtitle: "53ft Dry Van Available",
    details: {
      driver: "Carlos Rodriguez",
      equipment: "53ft Dry Van",
      destination: "Available for dispatch",
    },
  },
  {
    id: "houston_loaded_001",
    latitude: 29.8168,
    longitude: -95.4194,
    type: "loaded_truck",
    title: "Landstar - Unit 892",
    subtitle: "En route to San Antonio, TX",
    details: {
      driver: "Amanda Johnson",
      equipment: "53ft Reefer",
      destination: "San Antonio, TX",
      weight: "40,200 lbs",
      eta: "3 hours",
    },
  },
  {
    id: "houston_pickup_001",
    latitude: 29.7372,
    longitude: -95.4618,
    type: "freight_pickup",
    title: "Port of Houston",
    subtitle: "Container freight - 44,000 lbs",
    details: {
      equipment: "53ft Dry Van Required",
      weight: "44,000 lbs",
      value: "$3,800",
      destination: "Memphis, TN",
    },
  },
];

// Additional locations for Austin area
export const austinFreightLocations: FreightLocation[] = [
  {
    id: "austin_empty_001",
    latitude: 30.2672,
    longitude: -97.7431,
    type: "empty_truck",
    title: "Covenant Transport - Unit 234",
    subtitle: "53ft Dry Van Available",
    details: {
      driver: "Kevin Martinez",
      equipment: "53ft Dry Van",
      destination: "Available for dispatch",
    },
  },
  {
    id: "austin_loaded_001",
    latitude: 30.3077,
    longitude: -97.8934,
    type: "loaded_truck",
    title: "USA Truck - Unit 567",
    subtitle: "En route to El Paso, TX",
    details: {
      driver: "Rachel Green",
      equipment: "48ft Flatbed",
      destination: "El Paso, TX",
      weight: "43,500 lbs",
      eta: "5 hours",
    },
  },
  {
    id: "austin_pickup_001",
    latitude: 30.2849,
    longitude: -97.7341,
    type: "freight_pickup",
    title: "Dell Technologies",
    subtitle: "Computer equipment - 25,000 lbs",
    details: {
      equipment: "53ft Dry Van Required",
      weight: "25,000 lbs",
      value: "$5,200",
      destination: "Seattle, WA",
    },
  },
];

// Combined all locations for full Texas coverage
export const allTexasFreightLocations: FreightLocation[] = [
  ...mockFreightLocations,
  ...houstonFreightLocations,
  ...austinFreightLocations,
];