import React from 'react';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Bell, 
  LogOut, 
  Flame, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { PortalSettings } from '../types';

interface TopHeaderProps {
  settings: PortalSettings;
  userEmail: string | null;
  userName: string | null;
  onLogout: () => void;
  onOpenLogin: () => void;
  currentDay: number;
  onPrevDay: () => void;
  onNextDay: () => void;
  onSelectTab: (tab: string) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  settings,
  userEmail,
  userName,
  onLogout,
  onOpenLogin,
  currentDay,
  onPrevDay,
  onNextDay,
  onSelectTab
}) => {
  const weekNumber = Math.ceil(currentDay / 7);

  return (
    <header className="bg-white border-b border-slate-100 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-2xs">
      
      {/* Brand Title (like TRACK FITNESS in screenshot) */}
      <div 
        onClick={() => onSelectTab('home')}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black shadow-sm group-hover:bg-rose-500 transition-colors">
          <Flame className="w-4 h-4 text-rose-400 group-hover:text-white" />
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-base sm:text-lg font-black tracking-tight text-slate-900 uppercase">
            MÉTODO
          </span>
          <span className="text-base sm:text-lg font-normal tracking-tight text-slate-600 uppercase">
            FIT 25D
          </span>
        </div>
      </div>

      {/* Date & Day Navigator (Center in screenshot) */}
      <div className="hidden md:flex items-center gap-3 bg-[#F8FAFC] border border-slate-100 px-3.5 py-1.5 rounded-2xl">
        <div className="flex items-center gap-2 text-slate-700">
          <Calendar className="w-4 h-4 text-cyan-600" />
          <div className="text-left">
            <span className="text-[10px] font-extrabold uppercase text-cyan-600 tracking-wider block leading-none">
              DIA {currentDay}, SEMANA {weekNumber}
            </span>
            <span className="text-xs font-bold text-slate-800">
              Hoje, Protocolo 25 Dias
            </span>
          </div>
        </div>

        <div className="flex items-center gap-0.5 ml-2 border-l border-slate-200 pl-2">
          <button 
            onClick={onPrevDay}
            className="p-1 rounded-lg hover:bg-slate-200/70 text-slate-500 hover:text-slate-900 transition-colors"
            title="Dia anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button 
            onClick={onNextDay}
            className="p-1 rounded-lg hover:bg-slate-200/70 text-slate-500 hover:text-slate-900 transition-colors"
            title="Próximo dia"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Right Controls: Notifications & Logout/User */}
      <div className="flex items-center gap-2 sm:gap-3">
        
        {/* Quick Access Button for Materials */}
        <button
          onClick={() => onSelectTab('materiais')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-700 font-bold text-xs border border-cyan-200/60 transition-all shadow-2xs"
        >
          <BookOpen className="w-3.5 h-3.5 text-cyan-600" />
          <span className="hidden sm:inline">Acessar Materiais</span>
        </button>

        {/* Notifications */}
        <button 
          onClick={() => alert('Todas as suas compras e materiais foram liberados com acesso vitalício!')}
          className="relative p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          title="Notificações"
        >
          <Bell className="w-4 h-4 text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
        </button>

        {/* User / Exit */}
        {userEmail ? (
          <button
            onClick={onLogout}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            title="Sair ou trocar conta"
          >
            <LogOut className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={onOpenLogin}
            className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-all"
          >
            Entrar
          </button>
        )}

      </div>

    </header>
  );
};
