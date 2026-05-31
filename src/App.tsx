import { useState, useEffect } from 'react';
import Header from './components/Header';
import LandingHero from './components/LandingHero';
import UserDashboard from './components/UserDashboard';
import BengkelDashboard from './components/BengkelDashboard';
import { Vehicle, Bengkel, ServiceItem, Booking, ServiceRequirement } from './types';
import { 
  DEFAULT_VEHICLES, 
  DEFAULT_BENGKELS, 
  DEFAULT_SERVICES, 
  DEFAULT_BOOKINGS, 
  DEFAULT_SERVICE_REQUIREMENTS 
} from './data';

export default function App() {
  // Global Roles: 'landing' | 'user' | 'bengkel'
  const [role, setRole] = useState<'landing' | 'user' | 'bengkel'>('landing');

  // Database States
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [bengkels, setBengkels] = useState<Bengkel[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [requirements, setRequirements] = useState<Record<string, Omit<ServiceRequirement, 'id'>[]>>({});

  // 1. Initial State Loading
  useEffect(() => {
    const savedVehicles = localStorage.getItem('st_vehicles');
    const savedBengkels = localStorage.getItem('st_bengkels');
    const savedServices = localStorage.getItem('st_services');
    const savedBookings = localStorage.getItem('st_bookings');
    const savedReqs = localStorage.getItem('st_requirements');

    if (savedVehicles) setVehicles(JSON.parse(savedVehicles));
    else {
      setVehicles(DEFAULT_VEHICLES);
      localStorage.setItem('st_vehicles', JSON.stringify(DEFAULT_VEHICLES));
    }

    if (savedBengkels) setBengkels(JSON.parse(savedBengkels));
    else {
      setBengkels(DEFAULT_BENGKELS);
      localStorage.setItem('st_bengkels', JSON.stringify(DEFAULT_BENGKELS));
    }

    if (savedServices) setServices(JSON.parse(savedServices));
    else {
      setServices(DEFAULT_SERVICES);
      localStorage.setItem('st_services', JSON.stringify(DEFAULT_SERVICES));
    }

    if (savedBookings) setBookings(JSON.parse(savedBookings));
    else {
      setBookings(DEFAULT_BOOKINGS);
      localStorage.setItem('st_bookings', JSON.stringify(DEFAULT_BOOKINGS));
    }

    if (savedReqs) setRequirements(JSON.parse(savedReqs));
    else {
      setRequirements(DEFAULT_SERVICE_REQUIREMENTS);
      localStorage.setItem('st_requirements', JSON.stringify(DEFAULT_SERVICE_REQUIREMENTS));
    }
  }, []);

  // Sync state helpers
  const saveVehiclesState = (updated: Vehicle[]) => {
    setVehicles(updated);
    localStorage.setItem('st_vehicles', JSON.stringify(updated));
  };

  const saveBengkelsState = (updated: Bengkel[]) => {
    setBengkels(updated);
    localStorage.setItem('st_bengkels', JSON.stringify(updated));
  };

  const saveServicesState = (updated: ServiceItem[]) => {
    setServices(updated);
    localStorage.setItem('st_services', JSON.stringify(updated));
  };

  const saveBookingsState = (updated: Booking[]) => {
    setBookings(updated);
    localStorage.setItem('st_bookings', JSON.stringify(updated));
  };

  const saveRequirementsState = (updated: Record<string, Omit<ServiceRequirement, 'id'>[]>) => {
    setRequirements(updated);
    localStorage.setItem('st_requirements', JSON.stringify(updated));
  };

  // 2. Active State Modifier Workflows
  const handleAddVehicle = (newV: Omit<Vehicle, 'id'>) => {
    const id = 'v-' + Math.random().toString(36).substring(2, 9);
    const added: Vehicle = { id, ...newV };
    const updatedList = [...vehicles, added];
    saveVehiclesState(updatedList);

    // Seed default maintenance requirements for this new vehicle
    const newReqs = { ...requirements };
    newReqs[id] = [
      { name: 'Engine Oil Change', category: 'Oil Change', intervalKm: 3000, lastServiceKm: Math.max(0, newV.odometer - 1500) },
      { name: 'Transmission Maintenance', category: 'CVT / Transmission', intervalKm: 6000, lastServiceKm: Math.max(0, newV.odometer - 3500) },
      { name: 'Brake Fluid & Pads Spark', category: 'Brakes', intervalKm: 8000, lastServiceKm: Math.max(0, newV.odometer - 2000) },
      { name: 'Engine Multi-Point Tune-up', category: 'General Tuning', intervalKm: 5000, lastServiceKm: Math.max(0, newV.odometer - 1000) }
    ];
    saveRequirementsState(newReqs);
  };

  const handleUpdateOdometer = (vehicleId: string, currentOdometer: number) => {
    const updatedList = vehicles.map(v => {
      if (v.id === vehicleId) {
        return { ...v, odometer: currentOdometer };
      }
      return v;
    });
    saveVehiclesState(updatedList);
  };

  const handleDeleteVehicle = (vehicleId: string) => {
    const remaining = vehicles.filter(v => v.id !== vehicleId);
    saveVehiclesState(remaining);

    // Clean up requirements log as well
    const updatedReqs = { ...requirements };
    delete updatedReqs[vehicleId];
    saveRequirementsState(updatedReqs);
  };

  const handleAddBooking = (newBooking: Omit<Booking, 'id' | 'userId' | 'userName' | 'createdAt' | 'status'>) => {
    const id = 'bk-' + Math.random().toString(36).substring(2, 9);
    const created: Booking = {
      id,
      userId: 'usr-1', // Default active buyer
      userName: 'Akmal Wafa',
      status: 'Pending',
      createdAt: new Date().toISOString(),
      ...newBooking
    };
    const updatedBookings = [created, ...bookings];
    saveBookingsState(updatedBookings);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: 'Cancelled' as const };
      }
      return b;
    });
    saveBookingsState(updated);
  };

  const handleAddBengkel = (newB: Omit<Bengkel, 'id' | 'rating' | 'distance'>) => {
    const id = 'b-' + Math.random().toString(36).substring(2, 9);
    const added: Bengkel = {
      id,
      ...newB,
      rating: 5.0,
      distance: parseFloat((Math.random() * 5 + 0.5).toFixed(1))
    };
    saveBengkelsState([...bengkels, added]);
  };

  const handleUpdateBengkel = (updatedB: Bengkel) => {
    const updatedList = bengkels.map(b => {
      if (b.id === updatedB.id) return updatedB;
      return b;
    });
    saveBengkelsState(updatedList);
  };

  const handleAddService = (newS: Omit<ServiceItem, 'id'>) => {
    const id = 's-' + Math.random().toString(36).substring(2, 9);
    const added: ServiceItem = { id, ...newS };
    saveServicesState([...services, added]);
  };

  const handleDeleteService = (serviceId: string) => {
    const remaining = services.filter(s => s.id !== serviceId);
    saveServicesState(remaining);
  };

  const handleUpdateBookingStatus = (bookingId: string, status: Booking['status']) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        const uBooking = { ...b, status };
        
        // Dynamic Side Effect: If status completed, automatically reset matching vehicle maintenance metric!
        if (status === 'Completed') {
          // Find if service type matches category in vehicle requirements
          const targetCategories = ['Oil Change', 'CVT / Transmission', 'Brakes', 'Tires', 'General Tuning'];
          const matchedService = services.find(s => s.id === b.serviceId);
          
          if (matchedService && targetCategories.includes(matchedService.category)) {
            // Find user active vehicle requirement category log to update lastServiceKm!
            const matchedVehicle = vehicles.find(v => v.name === b.vehicleName);
            if (matchedVehicle) {
              const reqsList = requirements[matchedVehicle.id];
              if (reqsList) {
                const refreshed = reqsList.map(req => {
                  if (req.category === matchedService.category) {
                    return { ...req, lastServiceKm: b.vehicleOdometer };
                  }
                  return req;
                });
                const nextReqs = { ...requirements };
                nextReqs[matchedVehicle.id] = refreshed;
                saveRequirementsState(nextReqs);
              }
            }
          }
        }
        return uBooking;
      }
      return b;
    });
    saveBookingsState(updated);
  };

  // 3. Reset Storage Helper
  const handleResetData = () => {
    localStorage.removeItem('st_vehicles');
    localStorage.removeItem('st_bengkels');
    localStorage.removeItem('st_services');
    localStorage.removeItem('st_bookings');
    localStorage.removeItem('st_requirements');

    setVehicles(DEFAULT_VEHICLES);
    setBengkels(DEFAULT_BENGKELS);
    setServices(DEFAULT_SERVICES);
    setBookings(DEFAULT_BOOKINGS);
    setRequirements(DEFAULT_SERVICE_REQUIREMENTS);

    setRole('landing');
    alert("Sandbox database reset successfully back to factory seeds!");
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col justify-between selection:bg-[#C24B2C] selection:text-white">
      <div>
        {/* Editorial Global Header */}
        <Header 
          currentRole={role === 'landing' ? 'user' : role} 
          onRoleChange={(newRole) => setRole(newRole)}
          onResetData={handleResetData}
        />

        {/* View Routing Switcher Case */}
        {role === 'landing' && (
          <LandingHero 
            onSelectRole={(targetRole) => setRole(targetRole)}
            registeredVehiclesCount={vehicles.length}
            registeredBengkelsCount={bengkels.length}
          />
        )}

        {role === 'user' && (
          <UserDashboard
            vehicles={vehicles}
            bengkelList={bengkels}
            services={services}
            bookings={bookings}
            requirements={requirements}
            onAddVehicle={handleAddVehicle}
            onUpdateOdometer={handleUpdateOdometer}
            onDeleteVehicle={handleDeleteVehicle}
            onAddBooking={handleAddBooking}
            onCancelBooking={handleCancelBooking}
          />
        )}

        {role === 'bengkel' && (
          <BengkelDashboard
            bengkelList={bengkels}
            services={services}
            bookings={bookings}
            onAddBengkel={handleAddBengkel}
            onUpdateBengkel={handleUpdateBengkel}
            onAddService={handleAddService}
            onDeleteService={handleDeleteService}
            onUpdateBookingStatus={handleUpdateBookingStatus}
          />
        )}
      </div>

      {/* Modernist Editorial Footer */}
      <footer className="border-t-2 border-neutral-900 bg-[#EFEFEF] py-8 text-neutral-500 font-mono text-xxs tracking-normal mt-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <span className="font-bold text-neutral-800 uppercase">SERVICE TRACK LTD &copy; 2026</span>
            <span className="hidden md:inline text-neutral-300">|</span>
            <span>LICENSED PROTOCOL SHA: 90FEE21A90F</span>
          </div>
          <div className="flex gap-6 uppercase">
            <a href="#" className="hover:text-neutral-950 transition-all">[ POLICY ]</a>
            <a href="#" className="hover:text-neutral-950 transition-all">[ DISCLOSURES ]</a>
            <a href="#" className="hover:text-neutral-950 transition-all">[ DEPLOY DEV ]</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

