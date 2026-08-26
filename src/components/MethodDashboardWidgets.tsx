import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  MoreHorizontal, 
  Footprints, 
  Moon, 
  Flame, 
  Plus, 
  Sparkles,
  Droplets,
  Apple,
  Salad
} from 'lucide-react';

interface MethodDashboardWidgetsProps {
  onOpenCalculator: () => void;
  onOpenShots: () => void;
}

export const MethodDashboardWidgets: React.FC<MethodDashboardWidgetsProps> = ({
  onOpenCalculator,
  onOpenShots
}) => {
  // Checklist State
  const [checklist, setChecklist] = useState([
    { id: 'shot', label: 'Shot Matinal Anti-Inflamatório', done: true },
    { id: 'water', label: 'Ingestão de Água (3 Litros)', done: true },
    { id: 'meal', label: 'Cardápio Fase 1 (Sem Açúcar)', done: false },
    { id: 'audio', label: 'Áudio Noturno Anti-Compulsão', done: false }
  ]);

  const toggleItem = (id: string) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* 1. Nutrition Checklist Card */}
      <div className="bg-[#051c15] border border-[#0d3b2f] rounded-3xl p-6 shadow-xl space-y-5 text-slate-100">
        
        <div className="flex items-center justify-between border-b border-[#0d3b2f] pb-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-emerald-300">
            CHECKLIST NUTRICIONAL
          </h3>
          <button className="text-emerald-400/60 hover:text-emerald-300">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {checklist.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className="flex items-center justify-between p-3 rounded-2xl bg-[#08281f] hover:bg-[#0c372b] border border-[#10483a] cursor-pointer transition-all group select-none"
            >
              <span className={`text-xs font-semibold ${item.done ? 'text-emerald-200 line-through opacity-80' : 'text-white'}`}>
                {item.label}
              </span>

              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                item.done 
                  ? 'bg-[#25e69e] text-[#031d15] shadow-md shadow-emerald-500/20 scale-105' 
                  : 'border-2 border-emerald-500/40 text-transparent group-hover:border-emerald-400'
              }`}>
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        <button 
          onClick={onOpenShots}
          className="w-full py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all text-center"
        >
          Ver Receitas de Shots Matinais →
        </button>

      </div>

      {/* 2. Healthy Lifestyle Metrics Card */}
      <div className="bg-[#051c15] border border-[#0d3b2f] rounded-3xl p-6 shadow-xl space-y-5 text-slate-100">
        
        <div className="flex items-center justify-between border-b border-[#0d3b2f] pb-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-emerald-300">
            MÉTRICAS DE HÁBITOS SAUDÁVEIS
          </h3>
          <button className="text-emerald-400/60 hover:text-emerald-300">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* 2 Radial Circular Meters */}
        <div className="grid grid-cols-2 gap-4">
          
          {/* Daily Activity / Steps */}
          <div className="flex flex-col items-center bg-[#08281f] p-4 rounded-2xl border border-[#10483a] space-y-2 text-center">
            <span className="text-[11px] font-bold text-emerald-200">Atividade Diária</span>
            
            <div className="relative w-16 h-16 flex items-center justify-center my-1">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="#0d3b2f"
                  strokeWidth="5"
                  fill="transparent"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="#25e69e"
                  strokeWidth="5"
                  strokeDasharray="163"
                  strokeDashoffset="45"
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-emerald-400">
                <Footprints className="w-5 h-5" />
              </div>
            </div>

            <div className="text-[10px] text-emerald-300/80 space-y-0.5">
              <div>• <strong>8.450</strong> Passos</div>
              <div>• <strong>45 min</strong> Ativos</div>
            </div>
          </div>

          {/* Sleep Quality */}
          <div className="flex flex-col items-center bg-[#08281f] p-4 rounded-2xl border border-[#10483a] space-y-2 text-center">
            <span className="text-[11px] font-bold text-emerald-200">Qualidade do Sono</span>
            
            <div className="relative w-16 h-16 flex items-center justify-center my-1">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="#0d3b2f"
                  strokeWidth="5"
                  fill="transparent"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="26"
                  stroke="#25e69e"
                  strokeWidth="5"
                  strokeDasharray="163"
                  strokeDashoffset="30"
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-emerald-400">
                <Moon className="w-5 h-5" />
              </div>
            </div>

            <div className="text-[10px] text-emerald-300/80 space-y-0.5">
              <div>• <strong>8 horas</strong></div>
              <div>• <strong>Sono</strong> Profundo</div>
            </div>
          </div>

        </div>

        {/* Bottom Mindfulness bar */}
        <div className="p-3 bg-[#08281f] rounded-2xl border border-[#10483a] flex items-center justify-between text-xs">
          <span className="text-slate-300 font-medium">Mindfulness & Áudios:</span>
          <span className="text-emerald-400 font-extrabold">Fase 1 (40% Concluído)</span>
        </div>

      </div>

      {/* 3. My Goals & Daily Habits Widget */}
      <div className="bg-[#051c15] border border-[#0d3b2f] rounded-3xl p-6 shadow-xl space-y-5 text-slate-100">
        
        <div className="flex items-center justify-between border-b border-[#0d3b2f] pb-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-emerald-300">
            MINHAS METAS & HÁBITOS
          </h3>
          <button 
            onClick={onOpenCalculator}
            className="w-6 h-6 rounded-full bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-300 flex items-center justify-center"
            title="Adicionar / Ajustar metas"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          <div className="p-3 rounded-2xl bg-[#08281f] border border-[#10483a] flex items-center justify-between">
            <span className="text-xs font-bold text-slate-200">Peso Desejado:</span>
            <span className="text-xs font-black text-emerald-400">-6 a -8 kg</span>
          </div>

          <div className="p-3 rounded-2xl bg-[#08281f] border border-[#10483a] flex items-center justify-between">
            <span className="text-xs font-bold text-slate-200">Shots em Jejum:</span>
            <span className="text-xs font-black text-emerald-400">Todos os dias</span>
          </div>

          <div className="p-3 rounded-2xl bg-[#08281f] border border-[#10483a] flex items-center justify-between">
            <span className="text-xs font-bold text-slate-200">Saciedade Proteica:</span>
            <span className="text-xs font-black text-emerald-400">Calculada</span>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={onOpenCalculator}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-[#031d15] font-black text-xs uppercase tracking-wider shadow-md shadow-emerald-500/20 transition-all text-center"
          >
            Ajustar Minha Meta Personalizada
          </button>
        </div>

      </div>

    </div>
  );
};
