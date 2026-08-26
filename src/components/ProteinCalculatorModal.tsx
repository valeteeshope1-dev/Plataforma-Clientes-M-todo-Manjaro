import React, { useState } from 'react';
import { X, Calculator, Sparkles, Flame, Droplets, CheckCircle2, SlidersHorizontal } from 'lucide-react';

interface ProteinCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProteinCalculatorModal: React.FC<ProteinCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [weight, setWeight] = useState<string>('75');
  const [goal, setGoal] = useState<'emagrecimento' | 'queima_rapida' | 'manutencao'>('queima_rapida');
  const [activity, setActivity] = useState<'sedentario' | 'moderado' | 'intenso'>('moderado');

  if (!isOpen) return null;

  const numWeight = parseFloat(weight) || 70;

  // Metabolic calculations
  let proteinFactor = 1.8;
  if (goal === 'queima_rapida') proteinFactor = 2.0;
  if (goal === 'manutencao') proteinFactor = 1.6;

  let activityBonus = 1.0;
  if (activity === 'moderado') activityBonus = 1.1;
  if (activity === 'intenso') activityBonus = 1.25;

  const dailyProtein = Math.round(numWeight * proteinFactor * activityBonus);
  const dailyWater = Math.round((numWeight * 40) / 100) * 100; // in ml
  const dailyFiber = 30; // standard

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#041812] border border-[#0d3b2f] rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-[#08291f] via-[#052219] to-[#021812] border-b border-[#0d3b2f] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#08291f] border border-[#144d3d] flex items-center justify-center">
              <Calculator className="w-5 h-5 text-[#25e69e]" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Calculadora de Performance & Metas</h3>
              <p className="text-xs text-emerald-300/80">Dose calculada de proteína, água e gasto para os 25 dias</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-[#08291f] hover:bg-[#0e4433] text-emerald-200 hover:text-white transition-colors border border-[#144d3d]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Inputs */}
        <div className="p-6 space-y-5 text-white">
          
          <div>
            <label className="block text-xs font-bold text-emerald-200 mb-1.5">
              Seu Peso Atual (kg):
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full bg-[#021812] border border-[#0d3b2f] rounded-xl px-4 py-2.5 text-white font-bold text-base focus:outline-none focus:border-[#25e69e]"
              placeholder="Ex: 75"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-200 mb-1.5">
              Objetivo Principal:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'queima_rapida', label: 'Queima Rápida' },
                { id: 'emagrecimento', label: 'Desinchar' },
                { id: 'manutencao', label: 'Manutenção' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setGoal(item.id as any)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                    goal === item.id
                      ? 'bg-[#25e69e] border-[#25e69e] text-[#021812] shadow-md shadow-emerald-500/20 font-black'
                      : 'bg-[#021812] border-[#0d3b2f] text-emerald-200 hover:text-white hover:bg-[#07261d]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-200 mb-1.5">
              Nível de Atividade:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'sedentario', label: 'Sedentário' },
                { id: 'moderado', label: 'Caminhada' },
                { id: 'intenso', label: 'Treino Intenso' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActivity(item.id as any)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                    activity === item.id
                      ? 'bg-[#25e69e] border-[#25e69e] text-[#021812] shadow-md shadow-emerald-500/20 font-black'
                      : 'bg-[#021812] border-[#0d3b2f] text-emerald-200 hover:text-white hover:bg-[#07261d]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Result Cards */}
          <div className="pt-2 grid grid-cols-2 gap-3">
            <div className="bg-[#021812] border border-[#0d3b2f] rounded-2xl p-4 text-center">
              <span className="text-[10px] uppercase font-black tracking-wider text-emerald-400">Proteína Diária</span>
              <p className="text-2xl sm:text-3xl font-black text-[#25e69e] mt-1">
                {dailyProtein}g
              </p>
              <span className="text-[10px] text-emerald-300/60 font-medium">Saciedade & Firmeza Muscular</span>
            </div>

            <div className="bg-[#021812] border border-[#0d3b2f] rounded-2xl p-4 text-center">
              <span className="text-[10px] uppercase font-black tracking-wider text-cyan-400">Água Diária</span>
              <p className="text-2xl sm:text-3xl font-black text-cyan-300 mt-1">
                {(dailyWater / 1000).toFixed(1)}L
              </p>
              <span className="text-[10px] text-cyan-300/60 font-medium">Termogênese & Drenagem</span>
            </div>
          </div>

          <div className="bg-[#021812] border border-[#0d3b2f] rounded-xl p-3 text-xs text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#25e69e] shrink-0" />
            <span>Fibras Recomendadas: <strong>{dailyFiber}g/dia</strong> (chia, linhaça dourada ou psyllium).</span>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#021812] border-t border-[#0d3b2f]">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#25e69e] hover:bg-[#1fd490] text-[#021812] font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-95"
          >
            Aplicar Metas ao Meu Protocolo
          </button>
        </div>

      </div>
    </div>
  );
};
