import React from 'react';
import { 
  LayoutDashboard, 
  CalendarDays, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Sparkles, 
  Award,
  Settings,
  Flame,
  Leaf
} from 'lucide-react';

interface DarkSidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  totalMaterials: number;
  downloadedCount: number;
}

export const DarkSidebar: React.FC<DarkSidebarProps> = ({
  activeTab,
  onSelectTab,
  totalMaterials,
  downloadedCount
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Início', icon: LayoutDashboard },
    { id: 'plan', label: 'Cronograma', icon: CalendarDays },
    { id: 'materiais', label: 'Materiais', icon: BookOpen, badge: `${totalMaterials}` },
    { id: 'progress', label: 'Evolução', icon: TrendingUp },
    { id: 'community', label: 'Comunidade', icon: Users },
  ];

  return (
    <aside className="w-20 md:w-24 lg:w-28 bg-[#041611] border-r border-[#0d3329] flex flex-col items-center py-6 shrink-0 z-20">
      
      {/* Brand Logo / Icon */}
      <div 
        onClick={() => onSelectTab('dashboard')}
        className="cursor-pointer group flex flex-col items-center mb-8"
      >
        <div className="w-12 h-12 rounded-2xl bg-[#08291f] border border-[#144d3d] flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-all shadow-lg shadow-emerald-950/40">
          <Leaf className="w-6 h-6 text-emerald-400" />
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 flex flex-col items-center space-y-4 w-full px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full py-3.5 px-2 rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all relative group ${
                isActive
                  ? 'bg-gradient-to-b from-[#25e69e] to-[#12c481] text-[#031d15] shadow-lg shadow-emerald-500/20 font-extrabold'
                  : 'text-emerald-100/60 hover:text-emerald-300 hover:bg-[#07241c]'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#031d15]' : 'text-emerald-300/70 group-hover:text-emerald-300'}`} />
              <span className={`text-[10px] tracking-tight ${isActive ? 'font-black' : 'font-medium'}`}>
                {item.label}
              </span>

              {item.badge && !isActive && (
                <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[9px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Settings/Info */}
      <div className="pt-4 border-t border-[#0d3329] w-full flex flex-col items-center px-2">
        <button
          onClick={() => onSelectTab('materiais')}
          className="w-10 h-10 rounded-xl bg-[#08291f] hover:bg-[#0e3b2d] border border-[#144d3d] flex items-center justify-center text-emerald-400 transition-colors"
          title="Acessar Materiais"
        >
          <BookOpen className="w-4 h-4" />
        </button>
      </div>

    </aside>
  );
};
