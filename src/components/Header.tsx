import { useState, useEffect } from 'react';
import { Wrench, User, Store, Shield } from 'lucide-react';

interface HeaderProps {
  currentRole: 'user' | 'bengkel';
  onRoleChange: (role: 'user' | 'bengkel') => void;
  selectedBengkelName?: string;
  onResetData: () => void;
}

export default function Header({ currentRole, onRoleChange, selectedBengkelName, onResetData }: HeaderProps) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toISOString().split('T')[1].slice(0, 8) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b-2 border-neutral-900 bg-[#F5F5F5] text-neutral-900 sticky top-0 z-40">
      {/* Editorial top micro-strip */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex justify-between items-center text-xs font-mono border-b border-neutral-300">
        <div className="flex items-center gap-4">
          <span>[ PLATFORM // AUTOMOTIVE MARKETPLACE ]</span>
          <span className="hidden sm:inline text-neutral-400">// INDONESIA</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="tabular-nums font-medium">{timeStr}</span>
          <button 
            onClick={() => {
              if (window.confirm("Are you sure you want to reset all data back to original demo values?")) {
                onResetData();
              }
            }}
            className="text-[#C24B2C] hover:underline cursor-pointer"
          >
            [ RESET DEMO DATA ]
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        {/* Logo and Tagline */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <div className="bg-[#neutral-900] p-1.5 border-2 border-neutral-900 flex items-center justify-center bg-neutral-900 text-[#F5F5F5]">
              <Wrench className="w-5 h-5" />
            </div>
            <span className="text-xl md:text-2xl font-black tracking-tight text-neutral-900 uppercase">
              SERVICE<span className="text-[#C24B2C]">TRACK</span>.
            </span>
          </div>
          <span className="text-xs font-mono text-neutral-500 mt-1 uppercase">Predictive tracking & garage marketplace</span>
        </div>

        {/* Dual Role Selector Switch - Neo Brutalist Design */}
        <div className="flex items-center gap-1.5 bg-neutral-200 p-1 border-2 border-neutral-900 w-full md:w-auto">
          <button
            onClick={() => onRoleChange('user')}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
              currentRole === 'user'
                ? 'bg-[#C24B2C] text-[#F5F5F5] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-x-[1px] -translate-y-[1px]'
                : 'bg-transparent text-neutral-700 hover:text-neutral-900 hover:bg-neutral-300'
            }`}
          >
            <User className="w-4 h-4" />
            User Aplikasi
          </button>
          
          <button
            onClick={() => onRoleChange('bengkel')}
            className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
              currentRole === 'bengkel'
                ? 'bg-[#C24B2C] text-[#F5F5F5] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-x-[1px] -translate-y-[1px]'
                : 'bg-transparent text-neutral-700 hover:text-neutral-900 hover:bg-neutral-300'
            }`}
          >
            <Store className="w-4 h-4" />
            Bengkel Mitra
          </button>
        </div>
      </div>
    </header>
  );
}
