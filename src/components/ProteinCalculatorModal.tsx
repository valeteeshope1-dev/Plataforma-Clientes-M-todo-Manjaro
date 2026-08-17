import React, { useState } from 'react';
import { X, Calculator, Sparkles, Flame, Droplets, CheckCircle2 } from 'lucide-react';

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
      <div className="bg-[#0D1222] border border-purple-500/40 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
        
        {/* Modal Header */}
        <div className="p-5 bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-black/30 border border-white/20 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-purple-200" />
            </div>
            <div>
              <h3 className="font-extrabold text-base">Calculadora de Metas</h3>
              <p className="text-xs text-purple-200">Dose exata de proteína e água para os 25 dias</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/30 hover:bg-black/50 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Inputs */}
        <div className="p-6 space-y-5 text-white">
          
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Seu Peso Atual (kg):
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full bg-[#141A2E] border border-purple-500/30 rounded-xl px-4 py-2.5 text-white font-bold text-base focus:outline-none focus:border-purple-500"
              placeholder="Ex: 75"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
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
                      ? 'bg-purple-600 border-purple-400 text-white shadow-md shadow-purple-600/30'
                      : 'bg-[#141A2E] border-purple-500/20 text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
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
                      ? 'bg-purple-600 border-purple-400 text-white shadow-md shadow-purple-600/30'
                      : 'bg-[#141A2E] border-purple-500/20 text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Result Cards */}
          <div className="pt-2 grid grid-cols-2 gap-3">
            <div className="bg-purple-950/50 border border-purple-500/40 rounded-2xl p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-purple-300">Proteína Diária</span>
              <p className="text-2xl sm:text-3xl font-black text-yellow-300 mt-1">
                {dailyProtein}g
              </p>
              <span className="text-[10px] text-slate-400">Ativa a saciedade GLP-1</span>
            </div>

            <div className="bg-indigo-950/50 border border-indigo-500/40 rounded-2xl p-4 text-center">
              <span className="text-[10px] uppercase font-bold text-indigo-300">Água Diária</span>
              <p className="text-2xl sm:text-3xl font-black text-cyan-300 mt-1">
                {(dailyWater / 1000).toFixed(1)}L
              </p>
              <span className="text-[10px] text-slate-400">Termogênese e drenagem</span>
            </div>
          </div>

          <div className="bg-[#141A2E] border border-purple-500/20 rounded-xl p-3 text-xs text-slate-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Fibras Recomendadas: <strong>{dailyFiber}g/dia</strong> (chia, linhaça ou psyllium).</span>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#080B14] border-t border-purple-500/20 text-right">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-purple-600/30"
          >
            Aplicar Meta ao Meu Protocolo
          </button>
        </div>

      </div>
    </div>
  );
};
