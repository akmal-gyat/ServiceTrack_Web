import { User, Store, ArrowRight, ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

interface LandingHeroProps {
  onSelectRole: (role: 'user' | 'bengkel') => void;
  registeredVehiclesCount: number;
  registeredBengkelsCount: number;
}

export default function LandingHero({ onSelectRole, registeredVehiclesCount, registeredBengkelsCount }: LandingHeroProps) {
  return (
    <div className="bg-[#F5F5F5] text-neutral-900 border-b-2 border-neutral-900 font-sans">
      
      {/* HERO SECTION CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Hero Left Column: Editorial Display text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#EFEFEF] px-3 py-1.5 border border-neutral-300">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C24B2C] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C24B2C]"></span>
              </span>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#C24B2C]">
                NOW IN OPEN BETA &middot; 2-WAY AUTOMOTIVE PROTOCOL
              </span>
            </div>

            {/* Massive Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-neutral-900 tracking-tighter uppercase leading-none">
              PREDICTIVE <span className="text-[#C24B2C]">MAINTENANCE</span> FOR VEHICLE ECOSYSTEMS.
            </h1>

            <p className="text-sm md:text-base text-neutral-600 font-medium max-w-xl leading-relaxed">
              An editorial marketplace engineering link between Vehicle Owners and vetted Garages (Bengkel). 
              Our mathematical tracker computes wear mileage in real-time, matching you with proximity partners 
              offering correct service items instantly.
            </p>

            {/* Quick Metrics display inside Hero columns */}
            <div className="grid grid-cols-3 gap-4 border-t-2 border-neutral-900 pt-6">
              <div>
                <span className="block text-[9px] font-mono uppercase text-neutral-400">// MITRA GARAGES</span>
                <span className="text-xl md:text-2xl font-black text-neutral-900 tabular-nums">0{registeredBengkelsCount} VETTED</span>
              </div>
              <div>
                <span className="block text-[9px] font-mono uppercase text-neutral-400">// ONBOARDED ASSETS</span>
                <span className="text-xl md:text-2xl font-black text-neutral-900 tabular-nums">0{registeredVehiclesCount} ACTIVE</span>
              </div>
              <div>
                <span className="block text-[9px] font-mono uppercase text-neutral-400">// DISPATCHES</span>
                <span className="text-xl md:text-2xl font-black text-[#C24B2C] tabular-nums">100% IN-SYNC</span>
              </div>
            </div>
          </div>

          {/* Hero Right Column: Neo-Brutalist Interactivity Cards */}
          <div className="lg:col-span-5 space-y-6 max-w-md mx-auto w-full lg:mt-6">
            
            <div className="bg-white border-3 border-neutral-900 p-6 md:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
              <span className="absolute top-0 right-0 bg-neutral-900 text-[#F5F5F5] font-mono text-[9px] px-3 py-1 font-bold">// SECURE ACCESS PORTAL</span>
              
              <h2 className="text-lg font-black uppercase text-neutral-950 mb-6 mt-1 border-b pb-2 border-neutral-200">
                CHOOSE INTERFACE ROLE
              </h2>

              <div className="space-y-4">
                
                {/* ROLE 1 BUTTON */}
                <button
                  onClick={() => onSelectRole('user')}
                  className="w-full text-left bg-[#F5F5F5] hover:bg-neutral-100 border-2 border-neutral-900 p-4 transition-all flex justify-between items-center group cursor-pointer"
                >
                  <div className="flex gap-4 items-center">
                    <div className="bg-neutral-950 text-white p-2 border border-neutral-900 group-hover:bg-[#C24B2C] transition-colors">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-neutral-400 font-bold uppercase">ROLE 01 // BUYER API</span>
                      <span className="font-black uppercase text-sm text-neutral-900 tracking-tight">I am a Vehicle Owner</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-neutral-900 group-hover:translate-x-1.5 transition-all" />
                </button>

                {/* ROLE 2 BUTTON */}
                <button
                  onClick={() => onSelectRole('bengkel')}
                  className="w-full text-left bg-[#F5F5F5] hover:bg-neutral-100 border-2 border-neutral-900 p-4 transition-all flex justify-between items-center group cursor-pointer"
                >
                  <div className="flex gap-4 items-center">
                    <div className="bg-neutral-950 text-white p-2 border border-neutral-900 group-hover:bg-[#C24B2C] transition-colors">
                      <Store className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-mono text-neutral-400 font-bold uppercase">ROLE 02 // SELLER PANEL</span>
                      <span className="font-black uppercase text-sm text-neutral-900 tracking-tight">I am a Garage Partner</span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-neutral-900 group-hover:translate-x-1.5 transition-all" />
                </button>

              </div>

              <p className="mt-6 text-[10px] text-neutral-400 font-mono uppercase text-center leading-normal">
                Credentials are saved securely within local sandbox clients. Switching interfaces enables rapid prototype synchronization.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* CORE CAPABILITIES HIGHLIGHT: BRUTALIST THREE-GRID METRICS */}
      <div className="bg-neutral-900 text-white border-t-2 border-neutral-900 py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="space-y-2 border-l border-neutral-700 pl-6">
              <div className="text-[#C24B2C] mb-2">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase text-neutral-100">// REALTIME TELEMETER TRACKING</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Predictive mathematics uses custom mileage-wear formulas specifying exactly when oil sweeps, brakes, cvt blocks, and tire alignments trigger.
              </p>
            </div>

            <div className="space-y-2 border-l border-neutral-700 pl-6">
              <div className="text-[#C24B2C] mb-2">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase text-neutral-100">// LIVE MARKETPLACE ROUTING</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                No mock blank lists. Onboarded mechanic services and catalog products appear live. High-performance filtering maps proximity routes effortlessly.
              </p>
            </div>

            <div className="space-y-2 border-l border-neutral-700 pl-6">
              <div className="text-[#C24B2C] mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase text-neutral-100">// SYNCHRONIZED FLOW MODULES</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                Bookings submitted on client trackers instantly populate back office garage logs. Changing status coordinates updates consumer schedules.
              </p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
