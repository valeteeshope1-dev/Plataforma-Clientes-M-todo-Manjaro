import React from 'react';
import { 
  Leaf, 
  LayoutGrid, 
  Bell, 
  User, 
  ChevronDown, 
  Sparkles, 
  Download,
  BookOpen
} from 'lucide-react';
import { PortalSettings } from '../types';

interface DarkHeaderProps {
  settings: PortalSettings;
  userName: string | null;
  userEmail: string | null;
  currentDay: number;
  onPrevDay: () => void;
  onNextDay: () => void;
  onLogout: () => void;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  onSelectTab: (tab: string) => void;
}

export const DarkHeader: React.FC<DarkHeaderProps> = ({
  settings,
  userName,
  userEmail,
  currentDay,
  onPrevDay,
  onNextDay,
  onLogout,
  onOpenLogin,
  onOpenAdmin,
  onSelectTab
}) => {
  const weekNumber = Math.ceil(currentDay / 7);

  return (
    <header className="bg-[#031510] border-b border-[#0d3329] px-4 sm:px-6 py-3.5 flex items-center justify-between z-10 sticky top-0 backdrop-blur-md">
      
      {/* Brand: "Evolua Fit" with leaf/flame icon */}
      <div 
        onClick={() => onSelectTab('dashboard')}
        className="flex items-center gap-3 cursor-pointer select-none"
      >
        <div className="w-10 h-10 rounded-2xl bg-[#08291f] border border-[#144d3d] flex items-center justify-center text-emerald-400 shadow-md">
          <Leaf className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="flex flex-col">
          <span className="text-base font-extrabold text-white tracking-tight leading-none uppercase">
            EVOLUA
          </span>
          <span className="text-base font-bold text-emerald-400 tracking-tight leading-none uppercase">
            FIT
          </span>
        </div>
      </div>

      {/* Center Day/Week Protocol Navigator matching screenshot: "DIA 2, SEMANA 1" */}
      <div className="hidden md:flex items-center gap-3 bg-[#07241c] border border-[#103e31] px-4 py-2 rounded-2xl shadow-inner">
        <div 
          onClick={() => onSelectTab('plan')}
          className="flex items-center gap-2 text-emerald-300 cursor-pointer group hover:opacity-90 transition-opacity"
          title="Clique para abrir o Calendário do Cronograma"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#25e69e] animate-pulse" />
          <div className="text-left">
            <span className="text-[10px] font-black uppercase text-[#25e69e] group-hover:text-emerald-300 tracking-widest block leading-tight flex items-center gap-1">
              <span>DIA {currentDay}, SEMANA {weekNumber}</span>
              <span className="text-[9px] font-normal text-emerald-400/60 lowercase">(abrir)</span>
            </span>
            <span className="text-xs font-bold text-slate-200 group-hover:text-white">
              Hoje • Protocolo Evolua Fit 20D
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 ml-2 border-l border-[#10483a] pl-2">
          <button 
            onClick={onPrevDay}
            className="p-1 rounded-lg hover:bg-[#0d3b2f] text-emerald-300 hover:text-white transition-colors"
            title="Dia anterior"
          >
            <ChevronDown className="w-4 h-4 rotate-90" />
          </button>
          <button 
            onClick={onNextDay}
            className="p-1 rounded-lg hover:bg-[#0d3b2f] text-emerald-300 hover:text-white transition-colors"
            title="Próximo dia"
          >
            <ChevronDown className="w-4 h-4 -rotate-90" />
          </button>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        
        {/* Quick CTA to Materials */}
        <button
          onClick={() => onSelectTab('materiais')}
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-[#031a13] font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
        >
          <BookOpen className="w-4 h-4" />
          <span>Acessar Meus Materiais</span>
        </button>

        {/* Grid Icon */}
        <button 
          onClick={() => onSelectTab('materiais')}
          className="p-2.5 rounded-xl bg-[#07241c] hover:bg-[#0c392c] border border-[#103e31] text-emerald-200 hover:text-white transition-colors"
          title="Ver todos os materiais"
        >
          <LayoutGrid className="w-4 h-4" />
        </button>

        {/* Notification Bell with Badge */}
        <button 
          onClick={() => alert('Seus materiais e e-books estão 100% liberados para download!')}
          className="relative p-2.5 rounded-xl bg-[#07241c] hover:bg-[#0c392c] border border-[#103e31] text-emerald-200 hover:text-white transition-colors"
          title="Notificações"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center border-2 border-[#031510]">
            1
          </span>
        </button>

        {/* User Profile Avatar with dropdown */}
        <div className="flex items-center gap-2 bg-[#07241c] border border-[#103e31] rounded-2xl pl-1.5 pr-3 py-1.5">
          <div className="w-7 h-7 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
            <User className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-slate-200 hidden md:inline truncate max-w-[120px]">
            {userName || 'Aluna VIP'}
          </span>
          <button
            onClick={userEmail ? onLogout : onOpenLogin}
            className="text-emerald-400 hover:text-emerald-200 text-xs ml-1"
            title={userEmail ? 'Sair da conta' : 'Entrar'}
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </header>
  );
};
