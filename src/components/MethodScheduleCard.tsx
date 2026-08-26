import React, { useState } from 'react';
import { 
  MoreHorizontal, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Flame, 
  Calendar,
  ChevronRight,
  BookOpen
} from 'lucide-react';

interface MethodScheduleCardProps {
  currentDay: number;
  onSelectDay: (day: number) => void;
  onOpenGuia: () => void;
}

export const MethodScheduleCard: React.FC<MethodScheduleCardProps> = ({
  currentDay,
  onSelectDay,
  onOpenGuia
}) => {
  const days = Array.from({ length: 20 }, (_, i) => i + 1);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl shadow-emerald-950/30 text-slate-900 relative overflow-hidden">
      
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <h2 className="text-base sm:text-lg font-black tracking-tight text-slate-900 uppercase">
            20-Day Natural Method Schedule
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={onOpenGuia}
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl transition-colors flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Ver Guia Completo</span>
          </button>
          <button className="text-slate-400 hover:text-slate-600 p-1">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content: Silhouettes + Interactive Timeline */}
      <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
        
        {/* Left: Fit Women Silhouette Art / Illustrated Group */}
        <div className="flex flex-col items-center justify-center shrink-0 w-full lg:w-56 bg-gradient-to-b from-emerald-50/80 to-teal-50/40 rounded-2xl p-4 border border-emerald-100/80">
          
          {/* Visual stylized fitness silhouette group */}
          <div className="flex items-end justify-center gap-2 h-20 w-full relative">
            
            {/* Person 1 */}
            <div className="flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-[#1e4e3e]" />
              <div className="w-4 h-9 bg-gradient-to-b from-[#1e4e3e] to-[#25e69e] rounded-t-lg mt-0.5" />
              <div className="flex gap-1">
                <div className="w-1.5 h-6 bg-[#1e4e3e] rounded-b-sm" />
                <div className="w-1.5 h-6 bg-[#1e4e3e] rounded-b-sm" />
              </div>
            </div>

            {/* Person 2 (Center Jump) */}
            <div className="flex flex-col items-center -translate-y-2">
              <div className="w-4 h-4 rounded-full bg-[#127e59]" />
              <div className="w-5 h-10 bg-gradient-to-b from-[#127e59] to-[#25e69e] rounded-t-lg mt-0.5" />
              <div className="flex gap-1.5">
                <div className="w-1.5 h-6 bg-[#127e59] rounded-b-sm rotate-6" />
                <div className="w-1.5 h-6 bg-[#127e59] rounded-b-sm -rotate-6" />
              </div>
            </div>

            {/* Person 3 */}
            <div className="flex flex-col items-center">
              <div className="w-3.5 h-3.5 rounded-full bg-[#0d5940]" />
              <div className="w-4 h-9 bg-gradient-to-b from-[#0d5940] to-[#25e69e] rounded-t-lg mt-0.5" />
              <div className="flex gap-1">
                <div className="w-1.5 h-6 bg-[#0d5940] rounded-b-sm" />
                <div className="w-1.5 h-6 bg-[#0d5940] rounded-b-sm" />
              </div>
            </div>

            {/* Person 4 */}
            <div className="flex flex-col items-center -translate-y-1">
              <div className="w-3.5 h-3.5 rounded-full bg-[#1c6e51]" />
              <div className="w-4 h-9 bg-gradient-to-b from-[#1c6e51] to-[#25e69e] rounded-t-lg mt-0.5" />
              <div className="flex gap-1">
                <div className="w-1.5 h-6 bg-[#1c6e51] rounded-b-sm" />
                <div className="w-1.5 h-6 bg-[#1c6e51] rounded-b-sm" />
              </div>
            </div>

          </div>

          <span className="text-[10px] font-black uppercase tracking-widest text-[#155340] mt-3 text-center">
            Happy Fit Women Silhouette
          </span>
          <span className="text-[9px] text-slate-500 font-medium">
            Protocolo Natural Ativo
          </span>

        </div>

        {/* Right: Timeline from Day 1 to Day 20 with Stage Tags */}
        <div className="flex-1 w-full space-y-5">
          
          {/* Top Stage Badges */}
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 px-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
              Intro (Dias 1-3)
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold shadow-sm">
              Phase 1 (Dias 4-12)
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              Peak Performance (Dias 13-20)
            </span>
          </div>

          {/* Timeline Bar with Nodes */}
          <div className="relative pt-3 pb-4">
            
            {/* Background Line */}
            <div className="absolute top-1/2 left-2 right-2 -translate-y-1/2 h-1 bg-slate-200 rounded-full" />
            
            {/* Active Progress Line */}
            <div 
              className="absolute top-1/2 left-2 -translate-y-1/2 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-600 rounded-full transition-all duration-300"
              style={{ width: `${((currentDay - 1) / 19) * 100}%` }}
            />

            {/* Day Circles */}
            <div className="relative flex items-center justify-between">
              {days.map((d) => {
                const isSelected = currentDay === d;
                const isPassed = d < currentDay;

                return (
                  <button
                    key={d}
                    onClick={() => onSelectDay(d)}
                    className="flex flex-col items-center group relative cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                        isSelected
                          ? 'w-7 h-7 bg-[#144d3d] text-emerald-300 ring-4 ring-emerald-400/40 shadow-lg font-black scale-125 z-10'
                          : isPassed
                          ? 'bg-emerald-400 text-[#031d15]'
                          : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                      }`}
                    >
                      {isSelected ? d : ''}
                    </div>

                    <span className={`text-[10px] mt-1 font-mono transition-colors ${
                      isSelected ? 'font-black text-[#144d3d]' : 'text-slate-400 group-hover:text-slate-800'
                    }`}>
                      {d}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>

          {/* Bottom Indicators */}
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 pt-1 border-t border-slate-100">
            <span className="flex items-center gap-1 text-emerald-700 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Fase 1: Desinflamação
            </span>
            <span className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-xl font-bold">
              Foco Atual: Dia {currentDay} de 20 • Shift Metabólico
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
