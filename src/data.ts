import { Vehicle, Bengkel, ServiceItem, Booking, ServiceRequirement } from './types';

export const DEFAULT_VEHICLES: Vehicle[] = [
  {
    id: 'v-1',
    name: 'Vespa Sprint 150 S i-Get',
    year: 2022,
    odometer: 12450,
    type: 'Motorcycle',
    brand: 'Piaggio Vespa',
    plateNumber: 'B 4132 SFT'
  },
  {
    id: 'v-2',
    name: 'Honda Civic Hatchback RS',
    year: 2021,
    odometer: 48900,
    type: 'Car',
    brand: 'Honda',
    plateNumber: 'D 1288 ACO'
  }
];

export const DEFAULT_BENGKELS: Bengkel[] = [
  {
    id: 'b-1',
    name: 'Veteran Sentra Motor',
    address: 'Jl. Veteran No. 42, Kebon Pisang, Bandung',
    hours: '08:00 - 17:00',
    phone: '+62 812-3456-7890',
    rating: 4.8,
    distance: 1.2
  },
  {
    id: 'b-2',
    name: 'Bintang Jaya Ban & Servis',
    address: 'Jl. Dipatiukur No. 104, Lebakgede, Bandung',
    hours: '09:00 - 19:00',
    phone: '+62 821-9876-5432',
    rating: 4.6,
    distance: 2.8
  },
  {
    id: 'b-3',
    name: 'Garasi Auto Works',
    address: 'Jl. Cihampelas No. 15, Cipaganti, Bandung',
    hours: '08:00 - 18:00',
    phone: '+62 813-8822-1100',
    rating: 4.9,
    distance: 3.5
  }
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  // b-1 General Sentra Motor
  {
    id: 's-101',
    bengkelId: 'b-1',
    name: 'Motul GP 10W-40 Synthetic Oil Change',
    price: 135000,
    category: 'Oil Change',
    type: 'Service',
    description: 'Fresh engine oil replacement using high-performance Motul GP 10W-40, plus free chain adjustment and fluid checks.',
    isAvailable: true
  },
  {
    id: 's-102',
    bengkelId: 'b-1',
    name: 'Matic CVT Roller & Belt Deep Cleaning',
    price: 85000,
    category: 'CVT / Transmission',
    type: 'Service',
    description: 'Comprehensive cleaning of the roller weights, belt compartment, clutch shoes, and re-lubrication of double-pulleys.',
    isAvailable: true
  },
  {
    id: 's-103',
    bengkelId: 'b-1',
    name: 'Premium Double-Disc Brake Pad Install',
    price: 150000,
    category: 'Brakes',
    type: 'Service',
    description: 'Replacing rear & front compound brake pads for enhanced stopping power. Braking safety caliper check included.',
    isAvailable: true
  },
  {
    id: 's-104',
    bengkelId: 'b-1',
    name: 'Full Engine Tune Up & Injector Flush',
    price: 180000,
    category: 'General Tuning',
    type: 'Service',
    description: 'Main engine diagnostic check, spark plug cleaning, throttle body wash, and high-pressure chemical injection cleaning.',
    isAvailable: true
  },

  // b-2 Bintang Jaya
  {
    id: 's-201',
    bengkelId: 'b-2',
    name: 'Shell Advance AX7 Semi-Synthetic Oil',
    price: 75000,
    category: 'Oil Change',
    type: 'Product',
    description: 'Shell Advance AX7 4T 10W-40 lubricant bottle, perfect for high-speed automatic and manual motorcycles.',
    isAvailable: true
  },
  {
    id: 's-202',
    bengkelId: 'b-2',
    name: 'Maxxis Victra S98 Tubeless Tire (120/70-13)',
    price: 360000,
    category: 'Tires',
    type: 'Product',
    description: 'High grab dual-compound tire for scooter vehicles. Perfect wet & dry performance. Installation and nitrogen filling included.',
    isAvailable: true
  },
  {
    id: 's-203',
    bengkelId: 'b-2',
    name: 'Ceramic Core Disk Brake Pad Replacement',
    price: 110000,
    category: 'Brakes',
    type: 'Service',
    description: 'Installation of high durability ceramic compound brake pads. Reduces wheel brake dust and increases lifespan.',
    isAvailable: true
  },

  // b-3 Garasi Auto Works
  {
    id: 's-301',
    bengkelId: 'b-3',
    name: 'Liqui Moly Street 5W-40 Fully Synthetic',
    price: 240000,
    category: 'Oil Change',
    type: 'Service',
    description: 'Ultra-performance Liqui Moly 5W-40 oil swap. Perfect thermal stability, friction protection, and fuel efficiency.',
    isAvailable: true
  },
  {
    id: 's-302',
    bengkelId: 'b-3',
    name: 'Michelin Pilot Street Tyres Set (110 & 140)',
    price: 980000,
    category: 'Tires',
    type: 'Service',
    description: 'Sports touring radial tyres including wheel balancing, tyre valves replacement, and carbon nitrogen refills.',
    isAvailable: true
  },
  {
    id: 's-303',
    bengkelId: 'b-3',
    name: 'Full Throttle Body & Valve Clearance Align',
    price: 210000,
    category: 'General Tuning',
    type: 'Service',
    description: 'Clears deposit carbon in high rpm manifolds and resets cylinder intake/exhaust valves space back to standard specifications.',
    isAvailable: true
  },
  {
    id: 's-304',
    bengkelId: 'b-3',
    name: 'Liqui Moly Gear Oil Synthetic',
    price: 90000,
    category: 'Oil Change',
    type: 'Product',
    description: 'High-performance synthetic gear box oil formulation. Restores snappy transmission response and filters noise.',
    isAvailable: true
  }
];

export const DEFAULT_BOOKINGS: Booking[] = [
  {
    id: 'bk-1',
    userId: 'usr-1',
    userName: 'Akmal Wafa',
    vehicleName: 'Vespa Sprint 150 S i-Get',
    vehicleOdometer: 12450,
    bengkelId: 'b-1',
    bengkelName: 'Veteran Sentra Motor',
    serviceId: 's-101',
    serviceName: 'Motul GP 10W-40 Synthetic Oil Change',
    price: 135000,
    date: '2026-06-02',
    time: '10:00',
    notes: 'Please check the brake fluid too.',
    status: 'Pending',
    createdAt: '2026-05-31T11:00:00Z'
  },
  {
    id: 'bk-2',
    userId: 'usr-2',
    userName: 'Rian Hidayat',
    vehicleName: 'Yamaha NMAX 155',
    vehicleOdometer: 24700,
    bengkelId: 'b-1',
    bengkelName: 'Veteran Sentra Motor',
    serviceId: 's-102',
    serviceName: 'Matic CVT Roller & Belt Deep Cleaning',
    price: 85000,
    date: '2026-05-30',
    time: '14:30',
    notes: 'Squeaking sound coming from CVT belt during early accelerations.',
    status: 'Completed',
    createdAt: '2026-05-29T08:15:00Z'
  },
  {
    id: 'bk-3',
    userId: 'usr-3',
    userName: 'Sarah Amelia',
    vehicleName: 'Hond Civic Hatchback RS',
    vehicleOdometer: 48900,
    bengkelId: 'b-2',
    bengkelName: 'Bintang Jaya Ban & Servis',
    serviceId: 's-202',
    serviceName: 'Maxxis Victra S98 Tubeless Tire (120/70-13)',
    price: 360000,
    date: '2026-05-31',
    time: '11:00',
    notes: 'Need to replace rear tire please.',
    status: 'In Progress',
    createdAt: '2026-05-31T09:00:00Z'
  }
];

// Maintenance settings
export const DEFAULT_SERVICE_REQUIREMENTS: Record<string, Omit<ServiceRequirement, 'id'>[]> = {
  'v-1': [ // Vespa
    { name: 'Engine Oil Change', category: 'Oil Change', intervalKm: 2500, lastServiceKm: 11000 },
    { name: 'CVT Belt & Roller Inspection', category: 'CVT / Transmission', intervalKm: 5000, lastServiceKm: 9000 },
    { name: 'Brake Pads Change', category: 'Brakes', intervalKm: 6000, lastServiceKm: 8000 },
    { name: 'General Spark Plug & Tuning', category: 'General Tuning', intervalKm: 4000, lastServiceKm: 10500 }
  ],
  'v-2': [ // Civic
    { name: 'Synthesized Engine Oil Sweep', category: 'Oil Change', intervalKm: 7500, lastServiceKm: 45000 },
    { name: 'Brake Disc & Rotors Maintenance', category: 'Brakes', intervalKm: 15000, lastServiceKm: 38000 },
    { name: 'Tire Alignment & Rotation', category: 'Tires', intervalKm: 10000, lastServiceKm: 42000 },
    { name: 'Cabin and Intake Air Filter', category: 'General Tuning', intervalKm: 12000, lastServiceKm: 38000 }
  ]
};
export const FALLBACK_MAINTENANCE: Omit<ServiceRequirement, 'id'>[] = [
  { name: 'Engine Oil Change', category: 'Oil Change', intervalKm: 3000, lastServiceKm: 0 },
  { name: 'Transmission Maintenance', category: 'CVT / Transmission', intervalKm: 6000, lastServiceKm: 0 },
  { name: 'Brakes Maintenance', category: 'Brakes', intervalKm: 8000, lastServiceKm: 0 },
  { name: 'Tires Rotation/Check', category: 'Tires', intervalKm: 10000, lastServiceKm: 0 },
  { name: 'Spark Plug and Performance Tune Up', category: 'General Tuning', intervalKm: 5000, lastServiceKm: 0 }
];
