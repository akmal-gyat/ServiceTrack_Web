import React, { useState } from 'react';
import { 
  Plus, Edit2, Trash2, Calendar, Store, Clock, Phone, MapPin, 
  DollarSign, CheckSquare, PlusCircle, AlertTriangle, ChevronRight, Briefcase
} from 'lucide-react';
import { Bengkel, ServiceItem, Booking } from '../types';

interface BengkelDashboardProps {
  bengkelList: Bengkel[];
  services: ServiceItem[];
  bookings: Booking[];
  onAddBengkel: (b: Omit<Bengkel, 'id' | 'rating' | 'distance'>) => void;
  onUpdateBengkel: (b: Bengkel) => void;
  onAddService: (s: Omit<ServiceItem, 'id'>) => void;
  onDeleteService: (serviceId: string) => void;
  onUpdateBookingStatus: (bookingId: string, status: Booking['status']) => void;
}

export default function BengkelDashboard({
  bengkelList,
  services,
  bookings,
  onAddBengkel,
  onUpdateBengkel,
  onAddService,
  onDeleteService,
  onUpdateBookingStatus
}: BengkelDashboardProps) {

  // Select which Garage Mitra to act as
  const [activeBengkelId, setActiveBengkelId] = useState<string>(bengkelList[0]?.id || '');
  
  // Tab toggler: Catalog Management vs Order Management vs Profile Onboarding
  const [activeTab, setActiveTab] = useState<'orders' | 'catalog' | 'profile'>('orders');

  // Form states - Service Add
  const [newServiceName, setNewServiceName] = useState('');
  const [newServicePrice, setNewServicePrice] = useState('');
  const [newServiceCategory, setNewServiceCategory] = useState<ServiceItem['category']>('Oil Change');
  const [newServiceType, setNewServiceType] = useState<ServiceItem['type']>('Service');
  const [newServiceDesc, setNewServiceDesc] = useState('');
  const [showAddServiceForm, setShowAddServiceForm] = useState(false);

  // Form states - Onboard / Edit Profile
  const activeBengkel = bengkelList.find(b => b.id === activeBengkelId) || bengkelList[0];
  const [editName, setEditName] = useState(activeBengkel?.name || '');
  const [editAddress, setEditAddress] = useState(activeBengkel?.address || '');
  const [editHours, setEditHours] = useState(activeBengkel?.hours || '');
  const [editPhone, setEditPhone] = useState(activeBengkel?.phone || '');

  // Form states - Register Brand New Garage Mitras
  const [isCreatingNewGarage, setIsCreatingNewGarage] = useState(false);
  const [newGarageName, setNewGarageName] = useState('');
  const [newGarageAddress, setNewGarageAddress] = useState('');
  const [newGarageHours, setNewGarageHours] = useState('08:00 - 18:00');
  const [newGaragePhone, setNewGaragePhone] = useState('');

  if (!bengkelList.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 text-center border-4 border-dashed border-neutral-900 bg-white max-w-xl mx-auto">
        <Store className="w-12 h-12 text-[#C24B2C] mx-auto mb-4" />
        <h2 className="text-2xl font-black uppercase">No Active Garages Detected</h2>
        <p className="font-mono text-xs text-neutral-600 mt-2">Initialize your Garage Profile to start selling maintenance services.</p>
        <button
          onClick={() => setIsCreatingNewGarage(true)}
          className="mt-6 bg-neutral-900 text-neutral-100 font-bold px-6 py-3 border border-neutral-900 uppercase text-xs cursor-pointer"
        >
          [ Register New Mitra Shop ]
        </button>
      </div>
    );
  }

  // Filter services and bookings belonging to active garage
  const activeServices = services.filter(s => s.bengkelId === activeBengkelId);
  const activeBookings = bookings.filter(b => b.bengkelId === activeBengkelId);

  // Calculations for KPI numbers of active garage
  const totalCompletedEarnings = activeBookings
    .filter(b => b.status === 'Completed')
    .reduce((sum, b) => sum + b.price, 0);

  const pendingCount = activeBookings.filter(b => b.status === 'Pending').length;
  const inProgressCount = activeBookings.filter(b => b.status === 'In Progress').length;

  // Handle saving existing garage
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName || !editAddress) {
      alert("Name and Address are required.");
      return;
    }
    onUpdateBengkel({
      ...activeBengkel,
      name: editName,
      address: editAddress,
      hours: editHours,
      phone: editPhone
    });
    alert("Vetted Profile Details updated successfully! Changes are instantly distributed to user marketplace views.");
  };

  // Handle registering brand new garage
  const handleRegisterNewGarage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGarageName || !newGarageAddress) {
      alert("Name and Address are required.");
      return;
    }
    onAddBengkel({
      name: newGarageName,
      address: newGarageAddress,
      hours: newGarageHours,
      phone: newGaragePhone
    });
    alert(`Congratulations! ${newGarageName} successfully registered as active partner.`);
    // Reset States
    setNewGarageName('');
    setNewGarageAddress('');
    setNewGaragePhone('');
    setIsCreatingNewGarage(false);
  };

  // Handle service additions
  const handleAddServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = parseInt(newServicePrice, 10);
    if (!newServiceName || isNaN(parsedPrice)) {
      alert("Please provide proper catalog details and price tag.");
      return;
    }

    onAddService({
      bengkelId: activeBengkelId,
      name: newServiceName,
      price: parsedPrice,
      category: newServiceCategory,
      type: newServiceType,
      description: newServiceDesc,
      isAvailable: true
    });

    // Reset Form
    setNewServiceName('');
    setNewServicePrice('');
    setNewServiceDesc('');
    setShowAddServiceForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
      
      {/* GARAGE MITRA CONTROL HEADER */}
      <div className="border-b-2 border-neutral-900 pb-6 mb-8 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div>
          <span className="text-xs font-mono font-bold text-[#C24B2C] uppercase">// SECURE PARTNER PANEL</span>
          <h1 className="text-3xl font-black uppercase text-neutral-900 mt-1">Bengkel Mitra Portal</h1>
          <p className="text-xs text-neutral-600 mt-1 font-mono">
            Managing shop profiles, servicing user orders and updating custom maintenance parts.
          </p>
        </div>

        {/* Multi-shop switcher / onboarding trigger */}
        <div className="flex flex-wrap items-center gap-3 bg-white p-3 border border-neutral-300 w-full xl:w-auto">
          <div className="text-right hidden sm:block">
            <span className="block text-[8px] font-mono uppercase text-neutral-400">Current Session</span>
            <span className="text-xs font-black uppercase text-neutral-900">{activeBengkel.name}</span>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={activeBengkelId}
              onChange={(e) => {
                const targetId = e.target.value;
                setActiveBengkelId(targetId);
                // Preload edit states automatically
                const target = bengkelList.find(b => b.id === targetId);
                if (target) {
                  setEditName(target.name);
                  setEditAddress(target.address);
                  setEditHours(target.hours);
                  setEditPhone(target.phone);
                }
              }}
              className="bg-[#F5F5F5] border border-neutral-900 text-xs px-3 py-2 font-mono font-bold uppercase focus:outline-none"
            >
              {bengkelList.map(b => (
                <option key={b.id} value={b.id}>
                  {b.name} (Mitra)
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                setIsCreatingNewGarage(true);
              }}
              className="bg-neutral-900 text-neutral-100 font-bold px-3 py-2 text-xs border border-neutral-900 uppercase hover:bg-neutral-800 transition-all cursor-pointer"
            >
              [ + Onboard New Shop ]
            </button>
          </div>
        </div>
      </div>

      {/* METRICS ROW (KPI SHIFT) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="border border-neutral-900 bg-white p-4 font-mono">
          <span className="text-[10px] text-neutral-400 block uppercase font-bold">// Active Orders Pending</span>
          <span className="text-2xl font-black mt-1 text-amber-600 block">{pendingCount}</span>
        </div>
        <div className="border border-neutral-900 bg-white p-4 font-mono">
          <span className="text-[10px] text-neutral-400 block uppercase font-bold">// Currently In-Progress</span>
          <span className="text-2xl font-black mt-1 text-blue-600 block">{inProgressCount}</span>
        </div>
        <div className="border border-neutral-900 bg-white p-4 font-mono">
          <span className="text-[10px] text-neutral-400 block uppercase font-bold">// Total Catalog Items</span>
          <span className="text-2xl font-black mt-1 text-neutral-900 block">{activeServices.length}</span>
        </div>
        <div className="border border-neutral-900 bg-white p-4 font-mono bg-neutral-900 text-white">
          <span className="text-[10px] text-gray-400 block uppercase font-bold">// Estimated Gross Income Completed</span>
          <span className="text-xl font-black mt-1 text-emerald-400 block">Rp {totalCompletedEarnings.toLocaleString('id-ID')}</span>
        </div>
      </div>

      {/* NEUTRAL SUB-TABS TO EMULATE EDITORIAL INTERFACE */}
      <div className="flex border-b-2 border-neutral-900 mb-8 overflow-x-auto bg-[#EFEFEF] p-1 border">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-6 py-2.5 text-xs font-bold uppercase transition-all duration-150 cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-neutral-950 text-[#F5F5F5] shadow-[2px_2px_0px_rgba(0,0,0,1)]'
              : 'text-neutral-700 hover:bg-neutral-300'
          }`}
        >
          Direct Bookings & Orders ({activeBookings.length})
        </button>

        <button
          onClick={() => setActiveTab('catalog')}
          className={`px-6 py-2.5 text-xs font-bold uppercase transition-all duration-150 cursor-pointer ${
            activeTab === 'catalog'
              ? 'bg-neutral-950 text-[#F5F5F5] shadow-[2px_2px_0px_rgba(0,0,0,1)]'
              : 'text-neutral-700 hover:bg-neutral-300'
          }`}
        >
          Catalog Management ({activeServices.length})
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-6 py-2.5 text-xs font-bold uppercase transition-all duration-150 cursor-pointer ${
            activeTab === 'profile'
              ? 'bg-neutral-950 text-[#F5F5F5] shadow-[2px_2px_0px_rgba(0,0,0,1)]'
              : 'text-neutral-700 hover:bg-neutral-300'
          }`}
        >
          Garage Profile & Hours
        </button>
      </div>

      {/* TAB SUB-VIEWS */}

      {/* VIEW 1: BOOKING & WORKS ORDERS */}
      {activeTab === 'orders' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-black uppercase text-neutral-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-[#C24B2C]" /> WORK ORDER MANAGEMENT
            </h2>
            <span className="font-mono text-xs text-neutral-500 uppercase">Incoming bookings linked to {activeBengkel.name}</span>
          </div>

          {activeBookings.length === 0 ? (
            <div className="border border-dashed border-neutral-300 bg-white p-12 text-center text-neutral-500 font-mono">
              <AlertTriangle className="w-8 h-8 text-neutral-400 mx-auto mb-2" />
              <p className="text-xs font-bold">No client bookings submitted to your garage at the moment.</p>
              <p className="text-[10px] text-neutral-400 mt-1">Try switching to the "User Aplikasi" view, register a vehicle, and place an order.</p>
            </div>
          ) : (
            <div className="overflow-x-auto border-2 border-neutral-900 bg-white">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-neutral-950 text-[#F5F5F5] font-mono text-xxs tracking-wider uppercase border-b-2 border-neutral-900">
                    <th className="p-4 border-r border-[#333]">Order ID</th>
                    <th className="p-4 border-r border-[#333]">Client Name</th>
                    <th className="p-4 border-r border-[#333]">Vehicle & Mileage</th>
                    <th className="p-4 border-r border-[#333]">Requested Package</th>
                    <th className="p-4 border-r border-[#333]">Target Appointment</th>
                    <th className="p-4 border-r border-[#333]">Status</th>
                    <th className="p-4 text-center">Workflow Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-xs text-neutral-800">
                  {activeBookings
                    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                    .map((booking) => {
                      const pillColors = {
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
                          <td className="p-4 border-r border-neutral-200 font-bold text-neutral-900">
                            {booking.userName}
                          </td>
                          <td className="p-4 border-r border-neutral-200 font-mono text-xxs">
                            <span className="font-bold text-neutral-800 block text-xs font-sans mb-0.5">{booking.vehicleName}</span>
                            <span>Mileage: {booking.vehicleOdometer.toLocaleString()} KM</span>
                          </td>
                          <td className="p-4 border-r border-neutral-200">
                            <span className="font-bold block text-neutral-900">{booking.serviceName}</span>
                            <span className="font-mono text-xxs text-neutral-500">Invoice: Rp {booking.price.toLocaleString('id-ID')}</span>
                            {booking.notes && (
                              <p className="text-[10px] text-neutral-500 italic mt-1.5 border-l border-neutral-300 pl-1.5 bg-neutral-50">
                                Client Note: "{booking.notes}"
                              </p>
                            )}
                          </td>
                          <td className="p-4 border-r border-neutral-200 font-mono text-xxs">
                            <div>{booking.date}</div>
                            <div className="font-bold text-neutral-700">{booking.time}</div>
                          </td>
                          <td className="p-4 border-r border-neutral-200">
                            <span className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase border ${pillColors[booking.status]}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-[200px] mx-auto">
                              {booking.status === 'Pending' && (
                                <button
                                  onClick={() => onUpdateBookingStatus(booking.id, 'Confirmed')}
                                  className="bg-blue-600 text-white font-bold font-mono text-[9px] uppercase px-1.5 py-1 border border-blue-700 hover:bg-blue-700 cursor-pointer"
                                >
                                  Confirm
                                </button>
                              )}
                              
                              {booking.status === 'Confirmed' && (
                                <button
                                  onClick={() => onUpdateBookingStatus(booking.id, 'In Progress')}
                                  className="bg-indigo-600 text-white font-bold font-mono text-[9px] uppercase px-1.5 py-1 border border-indigo-700 hover:bg-indigo-700 cursor-pointer"
                                >
                                  Start Work
                                </button>
                              )}

                              {booking.status === 'In Progress' && (
                                <button
                                  onClick={() => onUpdateBookingStatus(booking.id, 'Completed')}
                                  className="bg-emerald-600 text-white font-bold font-mono text-[9px] uppercase px-1.5 py-1 border border-emerald-700 hover:bg-emerald-700 cursor-pointer"
                                >
                                  Complete
                                </button>
                              )}

                              {booking.status !== 'Completed' && booking.status !== 'Cancelled' && (
                                <button
                                  onClick={() => onUpdateBookingStatus(booking.id, 'Cancelled')}
                                  className="bg-transparent text-red-600 font-bold font-mono text-[9px] uppercase px-1.5 py-1 border border-red-300 hover:bg-red-50 cursor-pointer"
                                >
                                  Decline
                                </button>
                              )}
                              
                              {(booking.status === 'Completed' || booking.status === 'Cancelled') && (
                                <span className="text-[10px] font-mono text-neutral-400">Order Locked</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: SERVICE CATALOG CATALOGUE LIST */}
      {activeTab === 'catalog' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-black uppercase text-neutral-900">MITRA SERVICE CATALOGUE</h2>
              <p className="text-xs text-neutral-500 font-mono mt-0.5">Customize parts inventory and package prices as visible in client trackers.</p>
            </div>
            
            <button
              onClick={() => setShowAddServiceForm(!showAddServiceForm)}
              className="bg-neutral-900 text-white font-bold px-4 py-2 text-xs uppercase border border-neutral-950 flex items-center gap-1.5 cursor-pointer hover:bg-neutral-800 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              {showAddServiceForm ? "Hide Form" : "[ + Add Offer Target ]"}
            </button>
          </div>

          {/* Form to add novel service packages */}
          {showAddServiceForm && (
            <div className="bg-white border-2 border-neutral-900 p-6 mb-8 max-w-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-sm font-black uppercase text-[#C24B2C] border-b border-neutral-200 pb-2 mb-4">/// New Catalog Item Definition</h3>
              
              <form onSubmit={handleAddServiceSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-neutral-500 mb-1">Target Category Classifier</label>
                    <select
                      value={newServiceCategory}
                      onChange={(e) => setNewServiceCategory(e.target.value as ServiceItem['category'])}
                      className="w-full bg-[#F5F5F5] border border-neutral-900 p-2 text-xs font-semibold focus:outline-none focus:bg-white"
                    >
                      <option value="Oil Change">Oil Change</option>
                      <option value="CVT / Transmission">CVT / Transmission</option>
                      <option value="Brakes">Brakes</option>
                      <option value="Tires">Tires</option>
                      <option value="General Tuning">General Tuning</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-neutral-500 mb-1">Service Type Classification</label>
                    <div className="flex gap-2 border border-neutral-900 p-1 bg-[#F5F5F5]">
                      <button
                        type="button"
                        onClick={() => setNewServiceType('Service')}
                        className={`flex-1 text-center py-1 text-xs font-bold uppercase cursor-pointer ${newServiceType === 'Service' ? 'bg-[#C24B2C] text-[#F5F5F5]' : 'bg-transparent text-neutral-600'}`}
                      >
                        Mechanical Service
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewServiceType('Product')}
                        className={`flex-1 text-center py-1 text-xs font-bold uppercase cursor-pointer ${newServiceType === 'Product' ? 'bg-[#C24B2C] text-[#F5F5F5]' : 'bg-transparent text-neutral-600'}`}
                      >
                        Material Product
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-mono uppercase font-bold text-neutral-500 mb-1">Item Title Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Shell Advance AX7 10W-40 Synthetic Mix Oil"
                      value={newServiceName}
                      onChange={(e) => setNewServiceName(e.target.value)}
                      className="w-full bg-white border border-neutral-900 p-2 text-xs font-semibold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase font-bold text-neutral-500 mb-1">Rupiah Pricing Tag (IDR)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 120000"
                      value={newServicePrice}
                      onChange={(e) => setNewServicePrice(e.target.value)}
                      className="w-full bg-white border border-neutral-900 p-2 text-xs font-semibold focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase font-bold text-neutral-500 mb-1">Vetted Technical Description</label>
                  <textarea
                    placeholder="Provide precise details of the chemicals, steps involved, free diagnostics or warranties included which sells your expertise."
                    rows={2}
                    value={newServiceDesc}
                    onChange={(e) => setNewServiceDesc(e.target.value)}
                    className="w-full bg-white border border-neutral-900 p-2 text-xs focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowAddServiceForm(false)}
                    className="border border-neutral-900 px-4 py-2.5 text-xs font-bold uppercase bg-transparent text-neutral-900 hover:bg-neutral-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="border-2 border-neutral-900 px-6 py-2.5 text-xs font-black uppercase bg-[#C24B2C] text-white hover:bg-neutral-900 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  >
                    [ Write into Active Inventory ]
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeServices.length === 0 ? (
            <div className="border border-dashed border-neutral-300 py-12 text-center text-neutral-500 bg-white font-mono">
              <p className="text-xs">Your shop has no product catalog items listed.</p>
              <button
                onClick={() => setShowAddServiceForm(true)}
                className="text-xs text-[#C24B2C] underline mt-1 cursor-pointer font-bold"
              >
                Add Your First Service Offering Now +
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeServices.map((service) => (
                <div key={service.id} className="border border-neutral-900 bg-white p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start text-[10px] font-mono font-bold uppercase text-neutral-500 border-b border-neutral-200 pb-2 mb-3">
                      <span>{service.type}</span>
                      <span className="text-[#C24B2C]">{service.category}</span>
                    </div>

                    <h4 className="font-bold text-base text-neutral-900 uppercase tracking-tight">{service.name}</h4>
                    <p className="text-xs text-neutral-600 mt-2 line-clamp-2 min-h-[32px]">{service.description || 'Vetted automotive operations.'}</p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-neutral-200 flex justify-between items-center bg-[#FBFBFA] -mx-5 -mb-5 p-4 border-b border-neutral-900">
                    <div>
                      <span className="block text-[8px] font-mono uppercase text-neutral-400">Inventory Price</span>
                      <span className="font-mono font-black text-neutral-950 text-sm">Rp {service.price.toLocaleString('id-ID')}</span>
                    </div>

                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to remove "${service.name}" from your service catalog?`)) {
                          onDeleteService(service.id);
                        }
                      }}
                      className="p-1.5 text-neutral-400 hover:text-red-700 hover:bg-neutral-100 border border-transparent hover:border-neutral-200 cursor-pointer transition-all"
                      title="Delete offering"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: PROFILE ONBOARDING & BUSINESS HOURS */}
      {activeTab === 'profile' && (
        <div className="bg-white border text-neutral-900 p-6 md:p-8 max-w-2xl mx-auto border-neutral-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <div className="border-b-2 border-neutral-900 pb-3 mb-6">
            <h2 className="text-lg font-black uppercase text-neutral-900">Onboarding Profile Editor</h2>
            <p className="text-xs text-neutral-500 font-mono mt-0.5">Edit credentials of {activeBengkel.name}. Updates propagate live instantly.</p>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4 font-sans">
            <div>
              <label className="block text-[10px] font-mono uppercase font-bold text-neutral-600 mb-1">Company Registered Name</label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-neutral-900 p-2.5 text-xs font-semibold focus:outline-none focus:bg-white text-neutral-900"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase font-bold text-neutral-600 mb-1">Physical Garage Address</label>
              <textarea
                required
                rows={2}
                value={editAddress}
                onChange={(e) => setEditAddress(e.target.value)}
                className="w-full bg-[#F5F5F5] border border-neutral-900 p-2.5 text-xs font-semibold focus:outline-none focus:bg-white text-neutral-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase font-bold text-neutral-600 mb-1">Business Hours Operations</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 08:30 - 17:30"
                  value={editHours}
                  onChange={(e) => setEditHours(e.target.value)}
                  className="w-full bg-[#F5F5F5] border border-neutral-900 p-2.5 text-xs font-mono font-bold focus:outline-none focus:bg-white text-neutral-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase font-bold text-neutral-600 mb-1">Corporate Hotline Phone Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +62 821-2233-4455"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full bg-[#F5F5F5] border border-neutral-900 p-2.5 text-xs font-mono font-bold focus:outline-none focus:bg-white text-neutral-900"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-100 flex justify-end">
              <button
                type="submit"
                className="border-2 border-neutral-900 px-6 py-3 bg-[#C24B2C] text-white font-black text-xs uppercase uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
              >
                [ Distribute Profile Updates ]
              </button>
            </div>
          </form>
        </div>
      )}

      {/* BRAND NEW MITRA ONLINE SIGNUP OVERLAY INJECT */}
      {isCreatingNewGarage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-[#F5F5F5] border-3 border-neutral-900 w-full max-w-lg shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-neutral-900 p-6 md:p-8">
            <div className="flex justify-between items-start border-b-2 border-neutral-900 pb-4 mb-6">
              <div>
                <span className="text-[10px] font-mono text-[#C24B2C] uppercase block">// MARKETPLACE INCUBATOR PROMPT</span>
                <h3 className="text-xl font-black uppercase tracking-tight">Onboard New Bengkel</h3>
              </div>
              <button 
                onClick={() => setIsCreatingNewGarage(false)}
                className="font-mono font-bold text-lg p-1 border border-neutral-300 hover:border-neutral-900 flex justify-center items-center w-8 h-8 rounded-none transition-all hover:bg-neutral-200 cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleRegisterNewGarage} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Garage Business Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mahkota Speed Exhaust"
                  value={newGarageName}
                  onChange={(e) => setNewGarageName(e.target.value)}
                  className="w-full bg-white border-2 border-neutral-900 p-2.5 text-xs font-sans font-bold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Company Physical Address *</label>
                <textarea
                  required
                  placeholder="e.g. Jl. Buah Batu No. 195, Pasirlayung, Bandung"
                  rows={2}
                  value={newGarageAddress}
                  onChange={(e) => setNewGarageAddress(e.target.value)}
                  className="w-full bg-white border-2 border-neutral-900 p-2.5 text-xs font-sans focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">Operational Hours</label>
                  <input
                    type="text"
                    required
                    value={newGarageHours}
                    onChange={(e) => setNewGarageHours(e.target.value)}
                    className="w-full bg-white border-2 border-neutral-900 p-2.5 text-xs font-mono font-bold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase font-bold text-neutral-700 mb-1">hotline telephone</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +62 813-900-1234"
                    value={newGaragePhone}
                    onChange={(e) => setNewGaragePhone(e.target.value)}
                    className="w-full bg-white border-2 border-neutral-900 p-2.5 text-xs font-mono font-bold focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsCreatingNewGarage(false)}
                  className="flex-1 border-2 border-neutral-900 py-3 text-xs font-bold uppercase tracking-wider bg-transparent text-neutral-900 hover:bg-neutral-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 border-2 border-neutral-900 py-3 text-xs font-black uppercase tracking-wider bg-neutral-900 text-[#F5F5F5] hover:bg-neutral-800 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                >
                  [ Enlist Into Marketplace ]
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
