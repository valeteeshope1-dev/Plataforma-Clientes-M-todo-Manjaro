import React from 'react';
import { 
  Dumbbell, 
  Salad, 
  Moon, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  Sparkles,
  Headphones,
  CheckCircle2
} from 'lucide-react';
import { MaterialItem } from '../types';

interface DashboardStatsCardsProps {
  onOpenMaterialByCategory: (category: string) => void;
  downloadedCount: number;
  totalMaterials: number;
}

export const DashboardStatsCards: React.FC<DashboardStatsCardsProps> = ({
  onOpenMaterialByCategory,
  downloadedCount,
  totalMaterials
}) => {
  return (
    <div className="space-y-4">
      
      {/* Goal Title / Header (like in the screenshot: "GOAL / Build Muscles" with < > arrows) */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-extrabold text-cyan-600 uppercase tracking-wider block">
            OBJETIVO ATUAL
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Desinflamação & Emagrecimento Natural
          </h2>
        </div>

        <div className="flex items-center gap-1 text-slate-400">
          <button 
            onClick={() => {}} 
            className="p-1 rounded-lg hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={() => {}} 
            className="p-1 rounded-lg hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 3 Metric Gradient Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        
        {/* Card 1: Cyan / Blue Gradient (Exercises / Guia Oficial) */}
        <div 
          onClick={() => onOpenMaterialByCategory('protocolo')}
          className="relative bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 text-white rounded-3xl p-5 sm:p-6 shadow-md shadow-cyan-500/20 cursor-pointer overflow-hidden transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/30 group"
        >
          <div className="flex items-center justify-between gap-4">
            
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner group-hover:scale-110 transition-transform">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black tracking-tight leading-tight">
                  Guia Oficial 25D
                </h3>
                <p className="text-xs text-cyan-100 font-medium mt-0.5">
                  3 Fases & 10 Checklists
                </p>
              </div>
            </div>

            {/* Radial Progress Ring (like "5/10" in screenshot) */}
            <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="rgba(255, 255, 255, 0.25)"
                  strokeWidth="6"
                  fill="transparent"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeDasharray="201"
                  strokeDashoffset="60"
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-sm font-black text-white">
                  3<span className="text-[10px] font-bold text-cyan-100">/3</span>
                </span>
                <span className="text-[8px] font-bold text-cyan-100 uppercase">Fases</span>
              </div>
            </div>

          </div>

          <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-cyan-100 font-semibold">
            <span>Clique para abrir</span>
            <span className="font-bold underline">PDF Liberado →</span>
          </div>
        </div>

        {/* Card 2: Coral / Salmon / Pink Gradient (Meals / Cardápios & Shots) */}
        <div 
          onClick={() => onOpenMaterialByCategory('cardapios')}
          className="relative bg-gradient-to-r from-rose-400 via-rose-500 to-orange-400 text-white rounded-3xl p-5 sm:p-6 shadow-md shadow-rose-500/20 cursor-pointer overflow-hidden transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-rose-500/30 group"
        >
          <div className="flex items-center justify-between gap-4">
            
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner group-hover:scale-110 transition-transform">
                <Salad className="w-6 h-6 text-white" />
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black tracking-tight leading-tight">
                  Cardápios & Shots
                </h3>
                <p className="text-xs text-rose-100 font-medium mt-0.5">
                  250 Receitas Low Carb
                </p>
              </div>
            </div>

            {/* Radial Progress Ring (like "4/6" in screenshot) */}
            <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="rgba(255, 255, 255, 0.25)"
                  strokeWidth="6"
                  fill="transparent"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeDasharray="201"
                  strokeDashoffset="45"
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-sm font-black text-white">
                  4<span className="text-[10px] font-bold text-rose-100">/4</span>
                </span>
                <span className="text-[8px] font-bold text-rose-100 uppercase">Semanas</span>
              </div>
            </div>

          </div>

          <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-rose-100 font-semibold">
            <span>Clique para abrir</span>
            <span className="font-bold underline">Acessar Cardápios →</span>
          </div>
        </div>

        {/* Card 3: Emerald / Mint Green Gradient (Sleep / Áudio Anti-Compulsão) */}
        <div 
          onClick={() => onOpenMaterialByCategory('audios')}
          className="relative bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600 text-white rounded-3xl p-5 sm:p-6 shadow-md shadow-emerald-500/20 cursor-pointer overflow-hidden transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/30 group"
        >
          <div className="flex items-center justify-between gap-4">
            
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner group-hover:scale-110 transition-transform">
                <Moon className="w-6 h-6 text-white" />
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-black tracking-tight leading-tight">
                  Áudio & Sono
                </h3>
                <p className="text-xs text-emerald-100 font-medium mt-0.5">
                  Anti-Compulsão Noturna
                </p>
              </div>
            </div>

            {/* Radial Progress Ring (like "8 hours" in screenshot) */}
            <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="rgba(255, 255, 255, 0.25)"
                  strokeWidth="6"
                  fill="transparent"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeDasharray="201"
                  strokeDashoffset="0"
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-sm font-black text-white">
                  100%
                </span>
                <span className="text-[8px] font-bold text-emerald-100 uppercase">Ativo</span>
              </div>
            </div>

          </div>

          <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-emerald-100 font-semibold">
            <span>Clique para abrir</span>
            <span className="font-bold underline">Ouvir Agora →</span>
          </div>
        </div>

      </div>

    </div>
  );
};
