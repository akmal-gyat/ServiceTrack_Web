import React, { useState } from 'react';
import { 
  Car, Bike, Plus, Gauge, Calendar, MapPin, Star, AlertTriangle, 
  CheckCircle2, Clock, ChevronRight, SlidersHorizontal, ArrowUpDown, Trash2
} from 'lucide-react';
import { Vehicle, Bengkel, ServiceItem, Booking, ServiceRequirement } from '../types';
import { FALLBACK_MAINTENANCE } from '../data';

interface UserDashboardProps {
  vehicles: Vehicle[];
  bengkelList: Bengkel[];
  services: ServiceItem[];
  bookings: Booking[];
  requirements: Record<string, Omit<ServiceRequirement, 'id'>[]>;
  onAddVehicle: (v: Omit<Vehicle, 'id'>) => void;
  onUpdateOdometer: (vehicleId: string, currentOdometer: number) => void;
  onDeleteVehicle: (vehicleId: string) => void;
  onAddBooking: (booking: Omit<Booking, 'id' | 'userId' | 'userName' | 'createdAt' | 'status'>) => void;
  onCancelBooking: (bookingId: string) => void;
}

export default function UserDashboard({
  vehicles,
  bengkelList,
  services,
  bookings,
  requirements,
  onAddVehicle,
  onUpdateOdometer,
  onDeleteVehicle,
  onAddBooking,
  onCancelBooking
}: UserDashboardProps) {
  // States
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(vehicles[0]?.id || '');
  const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Oil Change');
  const [sortBy, setSortBy] = useState<'distance' | 'price'>('distance');
  
  // Odometer editing
  const [editedOdometer, setEditedOdometer] = useState<string>('');
  const [isEditingOdometer, setIsEditingOdometer] = useState(false);

  // Booking Modal States
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<ServiceItem | null>(null);
  const [bookingDate, setBookingDate] = useState('2026-06-05');
  const [bookingTime, setBookingTime] = useState('10:00');
  const [bookingNotes, setBookingNotes] = useState('');

  // Add Vehicle Form States
  const [newVehicleName, setNewVehicleName] = useState('');
  const [newVehiclePlate, setNewVehiclePlate] = useState('');
  const [newVehicleBrand, setNewVehicleBrand] = useState('');
  const [newVehicleType, setNewVehicleType] = useState<'Car' | 'Motorcycle'>('Motorcycle');
  const [newVehicleYear, setNewVehicleYear] = useState('');
  const [newVehicleOdometer, setNewVehicleOdometer] = useState('');

  // Find active vehicle object
  const activeVehicle = vehicles.find(v => v.id === selectedVehicleId) || vehicles[0];

  // Quick fallback if there are no vehicles
  if (!vehicles.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="border-4 border-dashed border-neutral-900 bg-white p-12 text-center max-w-xl mx-auto">
          <AlertTriangle className="w-12 h-12 text-[#C24B2C] mx-auto mb-4" />
          <h2 className="text-2xl font-black uppercase tracking-tight text-neutral-900">Your Garage is Empty</h2>
          <p className="font-mono text-xs text-neutral-600 mt-2 mb-6">
            Add your vehicle to track maintenance requirements and find local garage deals.
          </p>
          <button
            onClick={() => setShowAddVehicleModal(true)}
            className="bg-neutral-900 text-[#F5F5F5] font-bold uppercase text-xs px-6 py-3 border-2 border-neutral-900 hover:bg-neutral-800 cursor-pointer"
          >
            [ + Add Your First Vehicle ]
          </button>
        </div>

        {/* Inline Add Vehicle Form as fallback */}
        {showAddVehicleModal && renderAddVehicleModal()}
      </div>
    );
  }

  // Get service maintenance targets for current vehicle
  const activeRequirements = requirements[activeVehicle.id] || FALLBACK_MAINTENANCE;

  // Function to process odometer updating
  const handleOdometerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(editedOdometer, 10);
    if (!isNaN(parsed) && parsed >= 0) {
      onUpdateOdometer(activeVehicle.id, parsed);
      setIsEditingOdometer(false);
    }
  };

  // Function to handle booking creation
  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceForBooking) return;
    
    onAddBooking({
      vehicleName: activeVehicle.name,
      vehicleOdometer: activeVehicle.odometer,
      bengkelId: selectedServiceForBooking.bengkelId,
      bengkelName: bengkelList.find(b => b.id === selectedServiceForBooking.bengkelId)?.name || 'Unknown Bengkel',
      serviceId: selectedServiceForBooking.id,
      serviceName: selectedServiceForBooking.name,
      price: selectedServiceForBooking.price,
      date: bookingDate,
      time: bookingTime,
      notes: bookingNotes
    });

    // Reset and close
    setSelectedServiceForBooking(null);
    setBookingNotes('');
    alert("Booking order successfully transmitted to local Mitra partner! You may track progress under \"My Activity Logs\" below.");
  };

  // Filter and sort matching service offers based on selected category and criteria
  const activeRecommendedServices = services
    .filter(item => {
      // Category matches
      return item.category.toLowerCase().includes(selectedCategory.toLowerCase()) || 
             selectedCategory.toLowerCase().includes(item.category.toLowerCase());
    })
    .map(service => {
      const parentBengkel = bengkelList.find(b => b.id === service.bengkelId);
      return {
        ...service,
        bengkel: parentBengkel || { name: 'Mitra Bengkel', distance: 10, rating: 4.5, address: '', hours: '', phone: '' }
      };
    })
    .sort((a, b) => {
      if (sortBy === 'distance') {
        return a.bengkel.distance - b.bengkel.distance;
      } else {
        return a.price - b.price;
      }
    });

  function renderAddVehicleModal() {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
        <div className="bg-[#F5F5F5] border-3 border-neutral-900 w-full max-w-lg shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-neutral-900 p-6 md:p-8">
          <div className="flex justify-between items-start border-b-2 border-neutral-900 pb-4 mb-6">
            <div>
              <h3 className="text-xl font-black uppercase tracking-tight">Onboard Digital Vehicle</h3>
              <p className="font-mono text-[10px] text-neutral-500 mt-0.5">REGISTER ASSET INTO TRACKING CORE</p>
            </div>
            <button 
              onClick={() => setShowAddVehicleModal(false)}
              className="font-mono font-bold text-lg p-1 border border-neutral-300 hover:border-neutral-900 flex justify-center items-center w-8 h-8 rounded-none transition-all hover:bg-neutral-200 cursor-pointer"
            >
              ×
            </button>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault();
            if (!newVehicleName || !newVehicleOdometer) {
              alert("Name and Current Mileage are required.");
              return;
            }
            onAddVehicle({
              name: newVehicleName,
              plateNumber: newVehiclePlate || 'N/A',
              brand: newVehicleBrand || 'General',
              type: newVehicleType,
              year: parseInt(newVehicleYear) || new Date().getFullYear(),
              odometer: parseInt(newVehicleOdometer) || 0
            });
            // Clear forms
            setNewVehicleName('');
            setNewVehiclePlate('');
            setNewVehicleBrand('');
            setNewVehicleYear('');
            setNewVehicleOdometer('');
            setShowAddVehicleModal(false);
          }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Vehicle Classification</label>
                <div className="flex gap-2 border border-neutral-900 p-1 bg-white">
                  <button
                    type="button"
                    onClick={() => setNewVehicleType('Motorcycle')}
                    className={`flex-1 text-center py-1.5 text-xs font-bold uppercase cursor-pointer ${newVehicleType === 'Motorcycle' ? 'bg-[#C24B2C] text-[#F5F5F5]' : 'bg-transparent text-neutral-600'}`}
                  >
                    Motorcycle
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewVehicleType('Car')}
                    className={`flex-1 text-center py-1.5 text-xs font-bold uppercase cursor-pointer ${newVehicleType === 'Car' ? 'bg-[#C24B2C] text-[#F5F5F5]' : 'bg-transparent text-neutral-600'}`}
                  >
                    Car
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Year Manufacture</label>
                <input
                  type="number"
                  placeholder="e.g. 2022"
                  value={newVehicleYear}
                  onChange={(e) => setNewVehicleYear(e.target.value)}
                  className="w-full bg-white border-2 border-neutral-900 p-2 text-xs font-mono font-medium focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Vehicle Name / Variant *</label>
              <input
                type="text"
                placeholder="e.g. Vespa Sprint S 150 i-Get"
                value={newVehicleName}
                onChange={(e) => setNewVehicleName(e.target.value)}
                required
                className="w-full bg-white border-2 border-neutral-900 p-2.5 text-xs font-mono font-medium focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Brand / Manufacture</label>
                <input
                  type="text"
                  placeholder="e.g. Piaggio Vespa"
                  value={newVehicleBrand}
                  onChange={(e) => setNewVehicleBrand(e.target.value)}
                  className="w-full bg-white border-2 border-neutral-900 p-2 text-xs font-mono font-medium focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Plate Number</label>
                <input
                  type="text"
                  placeholder="e.g. B 1234 SFT"
                  value={newVehiclePlate}
                  onChange={(e) => setNewVehiclePlate(e.target.value)}
                  className="w-full bg-white border-2 border-neutral-900 p-2 text-xs font-mono uppercase font-medium focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Current Odometer (KM Value) *</label>
              <input
                type="number"
                placeholder="e.g. 12450"
                value={newVehicleOdometer}
                onChange={(e) => setNewVehicleOdometer(e.target.value)}
                required
                className="w-full bg-white border-2 border-neutral-900 p-2.5 text-xs font-mono font-medium focus:outline-none"
              />
            </div>

            <div className="pt-4 flex gap-4">
              <button
                type="button"
                onClick={() => setShowAddVehicleModal(false)}
                className="flex-1 border-2 border-neutral-900 py-3 text-xs font-bold uppercase tracking-wider bg-transparent text-neutral-900 hover:bg-neutral-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 border-2 border-neutral-900 py-3 text-xs font-bold uppercase tracking-wider bg-neutral-900 text-[#F5F5F5] hover:bg-neutral-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
              >
                [ Onboard Asset ]
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      
      {/* SECTION 1: VECHICLE GARAGE SELECTOR (ASSET ROW) */}
      <div className="border-2 border-neutral-900 bg-white p-4 md:p-6 mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 pb-6 border-b border-neutral-200">
          <div>
            <h2 className="text-sm font-mono tracking-tight font-black uppercase text-[#C24B2C]">/// Digital Garage</h2>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {vehicles.map(v => (
                <button
                  key={v.id}
                  onClick={() => {
                    setSelectedVehicleId(v.id);
                    setEditedOdometer(v.odometer.toString());
                    setIsEditingOdometer(false);
                  }}
                  className={`border border-neutral-900 px-4 py-2 text-xs font-bold uppercase flex items-center gap-2 transition-all cursor-pointer ${
                    v.id === activeVehicle.id 
                      ? 'bg-neutral-950 text-[#F5F5F5] ring-2 ring-[#C24B2C] ring-offset-1'
                      : 'bg-[#F2F2F1] text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {v.type === 'Car' ? <Car className="w-3.5 h-3.5" /> : <Bike className="w-3.5 h-3.5" />}
                  <span>{v.name}</span>
                  <span className="text-[10px] opacity-70">({v.plateNumber})</span>
                </button>
              ))}

              <button
                onClick={() => setShowAddVehicleModal(true)}
                className="border-2 border-dashed border-neutral-900 px-4 py-1.5 text-xs font-black uppercase flex items-center gap-1 hover:bg-neutral-100 text-neutral-900 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Vehicle
              </button>
            </div>
          </div>

          <div className="bg-[#FBFBFA] border border-neutral-300 p-3 flex items-center justify-between gap-6 w-full lg:w-auto">
            <div className="flex items-center gap-2">
              <Gauge className="w-5 h-5 text-neutral-500" />
              <div>
                <span className="block text-[9px] font-mono uppercase font-black text-neutral-500">Live Mileage Odometer</span>
                {isEditingOdometer ? (
                  <form onSubmit={handleOdometerSubmit} className="flex gap-1.5 items-center mt-1">
                    <input
                      type="number"
                      required
                      value={editedOdometer}
                      onChange={(e) => setEditedOdometer(e.target.value)}
                      className="w-24 bg-white border border-neutral-900 px-1.5 py-0.5 text-xs font-mono font-medium focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-[#C24B2C] text-white px-2 py-0.5 text-[10px] font-bold uppercase border border-neutral-900 cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingOdometer(false)}
                      className="text-neutral-500 text-[10px] underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  </form>
                ) : (
                  <span className="text-lg font-black tracking-tight tabular-nums text-neutral-900">
                    {activeVehicle.odometer.toLocaleString()} KM
                  </span>
                )}
              </div>
            </div>

            {!isEditingOdometer && (
              <button
                onClick={() => {
                  setEditedOdometer(activeVehicle.odometer.toString());
                  setIsEditingOdometer(true);
                }}
                className="text-xs uppercase bg-neutral-900 text-[#F5F5F5] font-bold px-3 py-1.5 hover:bg-neutral-800 transition-all border border-neutral-900 cursor-pointer"
              >
                Update KM
              </button>
            )}

            <button
              onClick={() => {
                if (window.confirm(`Are you sure you want to remove ${activeVehicle.name} from your Digital Garage?`)) {
                  onDeleteVehicle(activeVehicle.id);
                  // Grab another vehicle if available
                  const remaining = vehicles.filter(v => v.id !== activeVehicle.id);
                  if (remaining.length) {
                    setSelectedVehicleId(remaining[0].id);
                  }
                }
              }}
              title="Delete vehicle"
              className="p-1 text-neutral-400 hover:text-red-600 cursor-pointer border border-transparent hover:border-red-200 transition-all ml-2"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selected Vehicle Specs Block */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-xs font-mono uppercase text-neutral-600">
          <div className="border-r border-neutral-200 pr-4">
            <span className="text-[10px] text-neutral-400 block">// Manufacturer</span>
            <span className="font-bold text-neutral-900 mt-0.5 block">{activeVehicle.brand}</span>
          </div>
          <div className="border-r border-neutral-200 pr-4">
            <span className="text-[10px] text-neutral-400 block">// Production Year</span>
            <span className="font-bold text-neutral-900 mt-0.5 block">{activeVehicle.year}</span>
          </div>
          <div className="border-r border-neutral-200 pr-4">
            <span className="text-[10px] text-neutral-400 block">// Plate Registration</span>
            <span className="font-bold text-neutral-900 mt-0.5 block">{activeVehicle.plateNumber}</span>
          </div>
          <div>
            <span className="text-[10px] text-neutral-400 block">// Engine Type</span>
            <span className="font-bold text-neutral-900 mt-0.5 block">{activeVehicle.type === 'Car' ? 'Automobile (4W)' : 'Scooter/Cycle (2W)'}</span>
          </div>
        </div>
      </div>

      {/* SECTION 2: PREDICTIVE TRACKER DASHBOARD (EDITORIAL LAYOUT) */}
      <div className="mb-12">
        <div className="flex justify-between items-end border-b-2 border-neutral-900 pb-3 mb-6">
          <div>
            <span className="text-xs font-mono font-black text-[#C24B2C] uppercase">[ LIVE MATHEMATICAL MODEL ]</span>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-neutral-900">Predictive Maintenance Tracker</h2>
          </div>
          <p className="hidden md:block font-mono text-[10px] text-neutral-500 max-w-sm text-right leading-tight">
            Calculated dynamically against current odometer of {activeVehicle.odometer} KM using manufacturer interval thresholds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeRequirements.map((req, index) => {
            const nextServiceKm = req.lastServiceKm + req.intervalKm;
            const kmRemaining = nextServiceKm - activeVehicle.odometer;
            const isOverdue = kmRemaining <= 0;
            const rawPercentage = ((activeVehicle.odometer - req.lastServiceKm) / req.intervalKm) * 100;
            const progressPercentage = Math.min(Math.max(rawPercentage, 0), 100);

            return (
              <div 
                key={index} 
                className={`border-2 border-neutral-900 bg-white p-5 md:p-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col justify-between ${
                  isOverdue ? 'bg-red-50/40 ring-1 ring-red-300' : ''
                }`}
              >
                {/* Tracker Item Header */}
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold uppercase text-neutral-900 text-sm md:text-base leading-tight">
                        {req.name}
                      </h3>
                      <span className="text-[10px] font-mono text-neutral-500 uppercase mt-0.5 block">
                        Interval: Setiap {req.intervalKm.toLocaleString()} KM &middot; Last: {req.lastServiceKm.toLocaleString()} KM
                      </span>
                    </div>

                    {isOverdue ? (
                      <span className="bg-[#C24B2C] text-white px-2 py-1 font-mono text-[9px] font-black uppercase tracking-wider animate-pulse flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> OVERDUE
                      </span>
                    ) : (
                      <span className="bg-neutral-900 text-neutral-100 px-2 py-1 font-mono text-[9px] font-black uppercase tracking-wider">
                        ACTIVE TRACKING
                      </span>
                    )}
                  </div>

                  {/* Gigantic Predictive Number */}
                  <div className="my-4 flex items-baseline gap-2">
                    {isOverdue ? (
                      <div>
                        <span className="text-3xl md:text-4xl font-black text-[#C24B2C] tabular-nums">
                          +{Math.abs(kmRemaining).toLocaleString()}
                        </span>
                        <span className="text-xs font-bold text-red-700 uppercase ml-1 block font-mono">
                          KM overdue of next benchmark ({nextServiceKm.toLocaleString()} KM)
                        </span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-3xl md:text-4xl font-black text-neutral-900 tabular-nums">
                          {kmRemaining.toLocaleString()}
                        </span>
                        <span className="text-xs font-mono text-neutral-600 ml-1">
                          KM remaining (Next target: {nextServiceKm.toLocaleString()} KM)
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Meter progress bar */}
                <div className="mt-2">
                  <div className="w-full bg-[#EFEFEF] h-4 border border-neutral-900 relative">
                    <div 
                      className={`h-full border-r border-neutral-900 transition-all duration-300 ${isOverdue ? 'bg-[#C24B2C]' : 'bg-neutral-900'}`}
                      style={{ width: `${progressPercentage}%` }}
                    />
                    <span className="absolute inset-0 flex items-center justify-end pr-2 font-mono text-[9px] font-bold text-neutral-500 tabular-nums">
                      {Math.round(progressPercentage)}% wear
                    </span>
                  </div>

                  {/* Actions to instantly trigger marketplace match */}
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-neutral-200">
                    <span className="text-[10px] font-mono uppercase text-neutral-500">
                      Category: <strong className="text-neutral-900">{req.category}</strong>
                    </span>
                    <button
                      onClick={() => {
                        setSelectedCategory(req.category);
                        // Jump to marketplace view smoothly
                        const marketElem = document.getElementById('marketplace-recommendations');
                        if (marketElem) {
                          marketElem.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="text-xs uppercase font-bold text-[#C24B2C] hover:underline flex items-center gap-1 bg-transparent border-0 cursor-pointer"
                    >
                      <span>Find Partner</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: SMART MARKETPLACE RECOMMENDATIONS */}
      <div id="marketplace-recommendations" className="mb-12 scroll-mt-20">
        <div className="border-t-3 border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
          <div>
            <span className="text-xs font-mono uppercase font-black text-[#C24B2C] block">// GEOLOCATIONAL AND PRICE ROUTING</span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-[#121212] mt-1">Smart Mitra Marketplace</h2>
            <p className="text-xs text-neutral-600 mt-1 max-w-xl">
              Authentic local mechanics filtered by maintenance category. Book directly inside the system to synchronize histories.
            </p>
          </div>

          {/* Sorter selector to mimic high-end editorial portals */}
          <div className="flex flex-wrap items-center gap-4 bg-neutral-100 p-2 border border-neutral-300 w-full md:w-auto">
            <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-500">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>SORT:</span>
            </div>
            
            <button
              onClick={() => setSortBy('distance')}
              className={`px-3 py-1 text-xs uppercase font-bold border cursor-pointer transition-all ${
                sortBy === 'distance' 
                  ? 'bg-neutral-900 text-[#F5F5F5] border-neutral-900' 
                  : 'bg-transparent border-transparent hover:border-neutral-400'
              }`}
            >
              Closest Distance
            </button>
            <button
              onClick={() => setSortBy('price')}
              className={`px-3 py-1 text-xs uppercase font-bold border cursor-pointer transition-all ${
                sortBy === 'price' 
                  ? 'bg-neutral-900 text-[#F5F5F5] border-neutral-900' 
                  : 'bg-transparent border-transparent hover:border-neutral-400'
              }`}
            >
              Lowest Price
            </button>
          </div>
        </div>

        {/* Category filtering strip: Awwwards style, very flat but bold */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-neutral-300 pb-4">
          {['Oil Change', 'CVT / Transmission', 'Brakes', 'Tires', 'General Tuning'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold uppercase border-2 transition-all cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-[#C24B2C] text-white border-[#C24B2C] shadow-[2px_2px_0px_rgba(0,0,0,1)]' 
                  : 'bg-white text-neutral-800 border-neutral-900 hover:bg-neutral-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Catalog grid */}
        {activeRecommendedServices.length === 0 ? (
          <div className="border-2 border-neutral-900 bg-white p-12 text-center">
            <p className="font-mono text-xs text-neutral-600 uppercase">No active Bengkel Mitra offer services/products under "{selectedCategory}" at the moment.</p>
            <button 
              onClick={() => setSelectedCategory('Oil Change')}
              className="mt-4 text-xs tracking-tight font-mono underline text-[#C24B2C] cursor-pointer"
            >
              [ Return to Engine Oil Category ]
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeRecommendedServices.map((service) => (
              <div 
                key={service.id} 
                className="border-2 border-neutral-900 bg-white text-neutral-900 flex flex-col justify-between hover:translate-y-[-2px] transition-all hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                {/* Header detail */}
                <div className="p-4 md:p-6">
                  <div className="flex justify-between items-start text-xs font-mono font-bold uppercase text-neutral-500 border-b border-neutral-200 pb-3 mb-4">
                    <span>{service.type} // {service.category}</span>
                    <span className="flex items-center gap-1 text-[#C24B2C]">
                      <MapPin className="w-3.5 h-3.5" />
                      {service.bengkel.distance} KM
                    </span>
                  </div>

                  <h3 className="text-lg font-black uppercase text-neutral-900 line-clamp-1">
                    {service.name}
                  </h3>

                  <p className="text-xs text-neutral-600 mt-2 line-clamp-3 min-h-[48px]">
                    {service.description || 'Full support item provided by vetted local expert mechanics with alignment and diagnostic evaluation standards.'}
                  </p>

                  {/* Bengkel Metadata Box */}
                  <div className="mt-4 bg-[#FBFBFA] border border-neutral-200 p-3">
                    <span className="block text-[9px] font-mono uppercase font-black text-[#C24B2C]">Verified Mitra</span>
                    <span className="font-bold text-xs text-neutral-900 block mt-0.5">{service.bengkel.name}</span>
                    <div className="flex justify-between items-center mt-1.5 text-[10px] font-mono text-neutral-500">
                      <span className="flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        {service.bengkel.rating}
                      </span>
                      <span>HRS: {service.bengkel.hours}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & CTA booking strip */}
                <div className="border-t-2 border-neutral-900 flex items-center bg-[#FBFBFA]">
                  <div className="px-4 py-3 md:px-6 flex-1">
                    <span className="block text-[8px] font-mono uppercase text-neutral-400">Total Price</span>
                    <span className="text-base font-black text-neutral-900 tabular-nums">
                      Rp {service.price.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedServiceForBooking(service)}
                    className="bg-[#C24B2C] text-[#F5F5F5] font-black uppercase text-xs px-6 py-4 border-l-2 border-neutral-900 hover:bg-neutral-900 transition-all cursor-pointer h-full self-stretch flex items-center justify-center min-h-[52px]"
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 4: MY BOOKINGS HISTORY */}
      <div className="border-t-2 border-neutral-900 pt-8">
        <div className="flex justify-between items-baseline mb-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase text-neutral-500 block">// CUSTOMER WORK ORDER REGISTER</span>
            <h2 className="text-xl md:text-2xl font-black uppercase text-neutral-900 mt-0.5">My Activity Logs & Bookings</h2>
          </div>
          <span className="text-xs font-mono text-neutral-400 tabular-nums">Total records: {bookings.filter(b => b.userId === 'usr-1' || b.userId === 'usr-demo').length}</span>
        </div>

        {bookings.filter(b => b.userId === 'usr-1' || b.userId === 'usr-demo' || b.userName === 'Akmal Wafa').length === 0 ? (
          <div className="border border-dashed border-neutral-300 p-8 text-center text-neutral-500 bg-white">
            <p className="font-mono text-xs">No service bookings registered yet. Book a service package above to start your tracking logs.</p>
          </div>
        ) : (
          <div className="overflow-x-auto border-2 border-neutral-900">
            <table className="w-full text-left border-collapse bg-white">
              <thead>
                <tr className="bg-neutral-950 text-[#F5F5F5] font-mono text-xxs block-header tracking-wider uppercase border-b-2 border-neutral-900">
                  <th className="p-4 border-r border-[#333]">ID</th>
                  <th className="p-4 border-r border-[#333]">Vehicle & Asset</th>
                  <th className="p-4 border-r border-[#333]">Target Service</th>
                  <th className="p-4 border-r border-[#333]">Mitra Bengkel</th>
                  <th className="p-4 border-r border-[#333]">Appointment Time</th>
                  <th className="p-4 border-r border-[#333]">Status</th>
                  <th className="p-4 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-xs text-neutral-800">
                {bookings
                  .filter(b => b.userId === 'usr-1' || b.userId === 'usr-demo' || b.userName === 'Akmal Wafa')
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .map((booking) => {
                    const statusColors = {
                      Pending: 'bg-amber-100 text-amber-800 border-amber-300',
                      Confirmed: 'bg-blue-100 text-blue-900 border-blue-300',
                      'In Progress': 'bg-indigo-100 text-indigo-900 border-indigo-400',
                      Completed: 'bg-emerald-100 text-emerald-800 border-emerald-300',
                      Cancelled: 'bg-red-100 text-red-800 border-red-300'
                    };

                    return (
                      <tr key={booking.id} className="hover:bg-neutral-50">
                        <td className="p-4 font-mono font-bold text-neutral-500 border-r border-neutral-200">
                          #{booking.id.slice(-4).toUpperCase()}
                        </td>
                        <td className="p-4 border-r border-neutral-200 font-bold">
                          {booking.vehicleName}
                          <span className="block text-[10px] font-mono text-neutral-400 font-normal">
                            Plate: {activeVehicle?.plateNumber || 'B 4132 SFT'}
                          </span>
                        </td>
                        <td className="p-4 border-r border-neutral-200">
                          {booking.serviceName}
                          {booking.notes && (
                            <span className="block text-[10px] text-neutral-500 italic mt-0.5">Notes: "{booking.notes}"</span>
                          )}
                        </td>
                        <td className="p-4 border-r border-neutral-200 font-medium">
                          {booking.bengkelName}
                        </td>
                        <td className="p-4 border-r border-neutral-200 font-mono">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                            <span>{booking.date} &ndash; {booking.time}</span>
                          </div>
                        </td>
                        <td className="p-4 border-r border-neutral-200">
                          <div className="flex items-center gap-1.5">
                            <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase border ${statusColors[booking.status]}`}>
                              {booking.status}
                            </span>
                            {booking.status === 'Pending' && (
                              <button
                                onClick={() => {
                                  if (window.confirm("Cancel this booking?")) {
                                    onCancelBooking(booking.id);
                                  }
                                }}
                                className="text-[10px] text-red-600 hover:underline border-0 bg-transparent cursor-pointer ml-1 font-mono uppercase font-black"
                              >
                                [Cancel]
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="p-4 text-right font-mono font-bold text-neutral-900">
                          Rp {booking.price.toLocaleString('id-ID')}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* BOOKING SYSTEM MODAL OVERLAY */}
      {selectedServiceForBooking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-[#F5F5F5] border-3 border-neutral-900 w-full max-w-lg shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-neutral-900 p-6 md:p-8">
            <div className="flex justify-between items-start border-b-2 border-neutral-900 pb-4 mb-6">
              <div>
                <span className="text-[10px] font-mono text-[#C24B2C] uppercase block">// MITRA CONTRACT DISPATCH</span>
                <h3 className="text-xl font-black uppercase tracking-tight">Confirm Appointment</h3>
              </div>
              <button 
                onClick={() => setSelectedServiceForBooking(null)}
                className="font-mono font-bold text-lg p-1 border border-neutral-300 hover:border-neutral-900 flex justify-center items-center w-8 h-8 rounded-none transition-all hover:bg-neutral-200 cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="bg-white border border-neutral-950 p-4 mb-5 text-neutral-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-[10px] uppercase font-mono text-neutral-400">Target Vehicle</span>
                <span className="text-xs font-bold font-mono">{activeVehicle.name} ({activeVehicle.plateNumber})</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-neutral-200 pt-2">
                <span className="text-[10px] uppercase font-mono text-neutral-400">Offer Package</span>
                <span className="text-xs font-black text-neutral-900">{selectedServiceForBooking.name}</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-neutral-200 pt-2">
                <span className="text-[10px] uppercase font-mono text-neutral-400">Garage Partner</span>
                <span className="text-xs font-bold text-neutral-800">
                  {bengkelList.find(b => b.id === selectedServiceForBooking.bengkelId)?.name}
                </span>
              </div>
              <div className="flex justify-between border-t border-dashed border-neutral-200 pt-2 text-sm mt-1">
                <span className="text-xs uppercase font-mono font-bold text-neutral-900">Total Charged price</span>
                <span className="font-mono font-black text-[#C24B2C] text-base">
                  Rp {selectedServiceForBooking.price.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <form onSubmit={handleCreateBooking} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Appointment Date</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-white border-2 border-neutral-900 p-2 text-xs font-mono font-semibold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Appointment Time</label>
                  <input
                    type="time"
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full bg-white border-2 border-neutral-900 p-2 text-xs font-mono font-semibold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Special Notes for Mechanic (Optional)</label>
                <textarea
                  placeholder="e.g. Squeaking noise under deceleration, engine has idling issues, check engine indicator on."
                  rows={3}
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  className="w-full bg-white border-2 border-neutral-900 p-2 text-xs font-mono focus:outline-none resize-none"
                />
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedServiceForBooking(null)}
                  className="flex-1 border-2 border-neutral-900 py-3 text-xs font-bold uppercase tracking-wider bg-transparent text-neutral-900 hover:bg-neutral-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 border-2 border-neutral-900 py-3 text-xs font-black uppercase tracking-wider bg-[#C24B2C] text-white hover:bg-neutral-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                >
                  [ DISPATCH WORK ORDER ]
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
