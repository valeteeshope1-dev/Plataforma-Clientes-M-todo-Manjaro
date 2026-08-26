import React from 'react';
import { 
  Home, 
  BookOpen, 
  Target, 
  Calendar, 
  Award, 
  BarChart2, 
  Settings, 
  Edit3, 
  Sparkles,
  CheckCircle,
  User,
  ShieldCheck
} from 'lucide-react';
import { PortalSettings } from '../types';

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  userName: string | null;
  userEmail: string | null;
  downloadedCount: number;
  totalMaterials: number;
  onOpenCalculator: () => void;
  onOpenCertificate: () => void;
  onOpenAdmin: () => void;
  onOpenLogin: () => void;
  isAdmin: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  userName,
  userEmail,
  downloadedCount,
  totalMaterials,
  onOpenCalculator,
  onOpenCertificate,
  onOpenAdmin,
  onOpenLogin,
  isAdmin
}) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home, badge: null },
    { id: 'materiais', label: 'Meus Materiais', icon: BookOpen, badge: `${totalMaterials} liberados` },
    { id: 'metas', label: 'Minhas Metas', icon: Target, badge: null, action: onOpenCalculator },
    { id: 'cronograma', label: 'Cronograma', icon: Calendar, badge: '25 Dias' },
    { id: 'certificado', label: 'Conquistas', icon: Award, badge: null, action: onOpenCertificate },
    { id: 'estatisticas', label: 'Estatísticas', icon: BarChart2, badge: null },
    { id: 'configuracoes', label: 'Configurações', icon: Settings, badge: isAdmin ? 'Admin' : null, action: onOpenAdmin }
  ];

  return (
    <aside className="w-full lg:w-72 bg-white border-r border-slate-100 flex flex-col justify-between shrink-0 p-5 shadow-sm">
      
      <div className="space-y-6">
        
        {/* User Profile Card */}
        <div className="bg-[#F8FAFC] border border-slate-100 rounded-3xl p-4 relative shadow-sm">
          
          <button 
            onClick={onOpenLogin}
            className="absolute top-3.5 right-3.5 text-[11px] font-bold text-rose-500 hover:text-rose-600 transition-colors uppercase tracking-wider flex items-center gap-1"
            title="Alterar dados de acesso"
          >
            <span>EDIT</span>
          </button>

          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gradient-to-tr from-cyan-400 to-blue-500 p-0.5 shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" 
                  alt="Avatar" 
                  className="w-full h-full object-cover rounded-[14px]"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
                <CheckCircle className="w-3 h-3 text-white" />
              </div>
            </div>

            <div className="flex-1 min-w-0 pr-6">
              <h3 className="text-sm font-bold text-slate-900 truncate">
                {userName || 'Membro VIP'}
              </h3>
              <p className="text-xs text-slate-400 truncate">
                Aluna VIP, 25 Dias
              </p>
            </div>
          </div>

          {/* Metric Sub-Boxes */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-200/60">
            <div className="bg-white rounded-2xl p-2 text-center border border-slate-100 shadow-2xs">
              <span className="text-[10px] font-bold text-cyan-600 uppercase tracking-tight block">
                DIAS
              </span>
              <span className="text-sm font-extrabold text-slate-800">
                3 <span className="text-xs text-slate-400 font-normal">/ 25</span>
              </span>
            </div>

            <div className="bg-white rounded-2xl p-2 text-center border border-slate-100 shadow-2xs">
              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-tight block">
                SALVOS
              </span>
              <span className="text-sm font-extrabold text-slate-800">
                {downloadedCount} <span className="text-xs text-slate-400 font-normal">/ {totalMaterials}</span>
              </span>
            </div>
          </div>

        </div>

        {/* Vertical Navigation Links */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.action) {
                    item.action();
                  } else {
                    onSelectTab(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-rose-50/80 text-rose-500 shadow-xs'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-rose-500' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive 
                      ? 'bg-rose-500 text-white' 
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

      </div>

      {/* Bottom Congratulations / Unlock Banner (like in the picture) */}
      <div className="mt-6 pt-4 border-t border-slate-100">
        <div className="bg-gradient-to-r from-blue-500 via-blue-600 to-cyan-500 text-white rounded-2xl p-4 shadow-md shadow-blue-500/20 relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-[10px] font-black uppercase tracking-wider block text-cyan-100 mb-1">
              CONGRATULATIONS!
            </span>
            <p className="text-xs font-medium text-white/95 leading-snug">
              Você tem acesso VIP completo com todos os e-books e materiais liberados.
            </p>
          </div>
          {/* Subtle background glow */}
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full blur-xl pointer-events-none" />
        </div>
      </div>

    </aside>
  );
};
