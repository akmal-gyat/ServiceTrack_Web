export interface Vehicle {
  id: string;
  name: string;
  year: number;
  odometer: number; // Current mileage in km
  type: 'Car' | 'Motorcycle';
  brand: string;
  plateNumber: string;
}

export interface Bengkel {
  id: string;
  name: string;
  address: string;
  hours: string; // e.g., "08:00 - 17:00"
  phone: string;
  rating: number;
  distance: number; // in km
}

export interface ServiceItem {
  id: string;
  bengkelId: string;
  name: string;
  price: number;
  category: 'Oil Change' | 'CVT / Transmission' | 'Brakes' | 'Tires' | 'General Tuning' | 'Other';
  type: 'Service' | 'Product';
  description?: string;
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  userName: string;
  vehicleName: string;
  vehicleOdometer: number;
  bengkelId: string;
  bengkelName: string;
  serviceId: string;
  serviceName: string;
  price: number;
  date: string;
  time: string;
  notes: string;
  status: 'Pending' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface ServiceRequirement {
  id: string;
  name: string;
  category: 'Oil Change' | 'CVT / Transmission' | 'Brakes' | 'Tires' | 'General Tuning';
  intervalKm: number;
  lastServiceKm: number;
}
