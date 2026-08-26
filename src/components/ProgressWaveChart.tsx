import React, { useState, useMemo } from 'react';
import { 
  Activity, 
  Flame, 
  Sparkles, 
  TrendingUp, 
  ChevronRight, 
  Dumbbell, 
  Droplets, 
  Moon, 
  Zap, 
  Award,
  Calendar,
  Scale,
  CheckCircle2,
  SlidersHorizontal,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine
} from 'recharts';

interface ProgressWaveChartProps {
  onOpenCalculator: () => void;
}

type MetricType = 'performance' | 'calories' | 'workout' | 'hydration' | 'weight';
type TimeFrame = '7days' | 'phase1' | 'full25';

interface DayData {
  day: number;
  label: string;
  phase: number;
  performance: number; // 0 to 100%
  calories: number; // kcal
  workoutMin: number; // min
  hydrationL: number; // Liters
  weightKg: number; // kg
  completed: boolean;
  notes: string;
}

const DEFAULT_DAYS_PERFORMANCE: DayData[] = [
  { day: 1, label: 'Dia 1', phase: 1, performance: 82, calories: 380, workoutMin: 15, hydrationL: 2.2, weightKg: 78.4, completed: true, notes: 'Reset inicial & Shot termogênico' },
  { day: 2, label: 'Dia 2', phase: 1, performance: 88, calories: 410, workoutMin: 18, hydrationL: 2.5, weightKg: 78.0, completed: true, notes: 'Alongamento matinal concluído' },
  { day: 3, label: 'Dia 3', phase: 1, performance: 85, calories: 395, workoutMin: 20, hydrationL: 2.6, weightKg: 77.5, completed: true, notes: 'Menos inchaço abdominal' },
  { day: 4, label: 'Dia 4', phase: 1, performance: 92, calories: 460, workoutMin: 22, hydrationL: 2.8, weightKg: 77.1, completed: true, notes: 'Treino de mobilidade + cardápio low carb' },
  { day: 5, label: 'Dia 5', phase: 1, performance: 90, calories: 440, workoutMin: 20, hydrationL: 2.7, weightKg: 76.8, completed: true, notes: 'Energia alta durante a tarde' },
  { day: 6, label: 'Dia 6', phase: 1, performance: 95, calories: 510, workoutMin: 25, hydrationL: 3.0, weightKg: 76.4, completed: true, notes: 'Pico de disposição e sono reparador' },
  { day: 7, label: 'Dia 7', phase: 1, performance: 98, calories: 530, workoutMin: 25, hydrationL: 3.0, weightKg: 76.0, completed: true, notes: 'Fim da Fase 1 - Desinflamação total (-2.4kg)' },
  { day: 8, label: 'Dia 8', phase: 2, performance: 94, calories: 490, workoutMin: 22, hydrationL: 2.8, weightKg: 75.7, completed: true, notes: 'Início da Queima Acelerada (Fase 2)' },
  { day: 9, label: 'Dia 9', phase: 2, performance: 91, calories: 470, workoutMin: 20, hydrationL: 2.9, weightKg: 75.5, completed: false, notes: 'Previsto: Treino Queima Turbo' },
  { day: 10, label: 'Dia 10', phase: 2, performance: 93, calories: 485, workoutMin: 24, hydrationL: 3.0, weightKg: 75.2, completed: false, notes: 'Previsto: Protocolo Hiit em Casa' },
  { day: 11, label: 'Dia 11', phase: 2, performance: 96, calories: 520, workoutMin: 26, hydrationL: 3.0, weightKg: 74.9, completed: false, notes: 'Previsto: Estímulo Metabólico' },
  { day: 12, label: 'Dia 12', phase: 2, performance: 92, calories: 475, workoutMin: 20, hydrationL: 2.8, weightKg: 74.7, completed: false, notes: 'Previsto: Mobilidade + Shot' },
  { day: 13, label: 'Dia 13', phase: 2, performance: 95, calories: 510, workoutMin: 25, hydrationL: 3.0, weightKg: 74.4, completed: false, notes: 'Ponto Médio - Avaliação de Medidas' },
  { day: 14, label: 'Dia 14', phase: 2, performance: 94, calories: 495, workoutMin: 22, hydrationL: 2.9, weightKg: 74.2, completed: false, notes: 'Previsto: Treino 250 Receitas' },
  { day: 15, label: 'Dia 15', phase: 2, performance: 97, calories: 540, workoutMin: 28, hydrationL: 3.2, weightKg: 73.9, completed: false, notes: 'Previsto: Aceleração Noturna' },
  { day: 16, label: 'Dia 16', phase: 2, performance: 93, calories: 480, workoutMin: 22, hydrationL: 2.8, weightKg: 73.7, completed: false, notes: 'Previsto: Queima Localizada' },
  { day: 17, label: 'Dia 17', phase: 2, performance: 95, calories: 510, workoutMin: 25, hydrationL: 3.0, weightKg: 73.5, completed: false, notes: 'Previsto: Resistência & Postura' },
  { day: 18, label: 'Dia 18', phase: 2, performance: 98, calories: 550, workoutMin: 30, hydrationL: 3.2, weightKg: 73.2, completed: false, notes: 'Fim da Fase 2 - Queima Máxima' },
  { day: 19, label: 'Dia 19', phase: 3, performance: 94, calories: 490, workoutMin: 22, hydrationL: 2.9, weightKg: 73.0, completed: false, notes: 'Início da Consolidação (Fase 3)' },
  { day: 20, label: 'Dia 20', phase: 3, performance: 96, calories: 520, workoutMin: 25, hydrationL: 3.0, weightKg: 72.8, completed: false, notes: 'Fixação de Hábitos Definitivos' },
  { day: 21, label: 'Dia 21', phase: 3, performance: 97, calories: 530, workoutMin: 26, hydrationL: 3.0, weightKg: 72.6, completed: false, notes: 'Manutenção Muscular' },
  { day: 22, label: 'Dia 22', phase: 3, performance: 95, calories: 505, workoutMin: 24, hydrationL: 2.9, weightKg: 72.4, completed: false, notes: 'Blindagem Anti-Reganho' },
  { day: 23, label: 'Dia 23', phase: 3, performance: 98, calories: 540, workoutMin: 28, hydrationL: 3.1, weightKg: 72.2, completed: false, notes: 'Ajuste Fino de Saciedade' },
  { day: 24, label: 'Dia 24', phase: 3, performance: 99, calories: 560, workoutMin: 30, hydrationL: 3.2, weightKg: 72.0, completed: false, notes: 'Reta Final do Método' },
  { day: 25, label: 'Dia 25', phase: 3, performance: 100, calories: 580, workoutMin: 30, hydrationL: 3.3, weightKg: 71.8, completed: false, notes: 'Conclusão & Certificado de Transformação' },
];

export const ProgressWaveChart: React.FC<ProgressWaveChartProps> = ({ onOpenCalculator }) => {
  const [activeMetric, setActiveMetric] = useState<MetricType>('performance');
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('7days');
  const [selectedPoint, setSelectedPoint] = useState<DayData | null>(DEFAULT_DAYS_PERFORMANCE[7]);

  // Filter data according to timeframe
  const filteredData = useMemo(() => {
    if (timeFrame === '7days') {
      return DEFAULT_DAYS_PERFORMANCE.slice(0, 8);
    }
    if (timeFrame === 'phase1') {
      return DEFAULT_DAYS_PERFORMANCE.slice(0, 14);
    }
    return DEFAULT_DAYS_PERFORMANCE;
  }, [timeFrame]);

  // Metric configurations aligned with Evolua Fit palette
  const metricConfig = {
    performance: {
      title: 'Score de Performance do Aluno',
      unit: '%',
      color: '#25e69e',
      gradientId: 'perfEmeraldGlow',
      yDomain: [60, 100],
      targetLine: 90,
      targetLabel: 'Meta Alta Performance (90%)',
      description: 'Métrica unificada de aderência aos treinos, refeições e shots diários.'
    },
    calories: {
      title: 'Gasto Calórico Estimado',
      unit: ' kcal',
      color: '#10b981',
      gradientId: 'calMintGlow',
      yDomain: [300, 600],
      targetLine: 450,
      targetLabel: 'Meta Diária de Queima (450 kcal)',
      description: 'Calorias ativas queimadas com exercícios e efeito termogênico dos shots.'
    },
    workout: {
      title: 'Tempo de Treino & Mobilidade',
      unit: ' min',
      color: '#06b6d4',
      gradientId: 'workCyanGlow',
      yDomain: [10, 35],
      targetLine: 20,
      targetLabel: 'Meta Mínima Diária (20 min)',
      description: 'Minutos dedicados a alongamento, mobilidade e treinos rápidos em casa.'
    },
    hydration: {
      title: 'Consumo de Água & Hidratação',
      unit: 'L',
      color: '#14b8a6',
      gradientId: 'hydraTealGlow',
      yDomain: [1.5, 3.5],
      targetLine: 2.8,
      targetLabel: 'Meta de Drenagem (2.8 L)',
      description: 'Ingestão líquida para ativação da queima de gordura e drenagem linfática.'
    },
    weight: {
      title: 'Curva de Peso & Redução',
      unit: ' kg',
      color: '#34d399',
      gradientId: 'weightGreenGlow',
      yDomain: [70, 80],
      targetLine: 75.0,
      targetLabel: 'Marco Intermediário (75 kg)',
      description: 'Acompanhamento da perda de peso real ao longo dos 25 dias.'
    }
  };

  const currentCfg = metricConfig[activeMetric];

  // Calculate current averages
  const currentAvgPerformance = Math.round(
    filteredData.reduce((acc, curr) => acc + curr.performance, 0) / filteredData.length
  );
  const totalCaloriesBurned = filteredData.reduce((acc, curr) => acc + curr.calories, 0);
  const totalWorkoutMinutes = filteredData.reduce((acc, curr) => acc + curr.workoutMin, 0);
  const currentWeightLoss = (DEFAULT_DAYS_PERFORMANCE[0].weightKg - DEFAULT_DAYS_PERFORMANCE[7].weightKg).toFixed(1);

  return (
    <div className="bg-[#041812] border border-[#0d3b2f] rounded-[28px] p-5 sm:p-7 shadow-2xl space-y-6 relative overflow-hidden">
      
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#25e69e]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#06b6d4]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header: Title, Period Switchers & Action Button */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#08291f] text-[#25e69e] border border-[#144d3d]">
              <Activity className="w-3.5 h-3.5" />
              Painel de Performance & Evolução
            </span>
            <span className="text-[11px] font-bold text-emerald-400/70 hidden sm:inline">
              • Protocolo 25 Dias
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            Evolução Diária & Rendimento do Aluno
          </h2>
          <p className="text-xs sm:text-sm text-emerald-200/70 font-medium max-w-2xl">
            {currentCfg.description}
          </p>
        </div>

        {/* Action Buttons & Timeframe Selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Timeframe Pills */}
          <div className="bg-[#021812] p-1 rounded-2xl border border-[#0d3b2f] flex items-center gap-1">
            {[
              { id: '7days', label: '7 Dias' },
              { id: 'phase1', label: 'Fase 1 e 2' },
              { id: 'full25', label: '25 Dias' },
            ].map((tf) => (
              <button
                key={tf.id}
                onClick={() => setTimeFrame(tf.id as TimeFrame)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                  timeFrame === tf.id
                    ? 'bg-[#25e69e] text-[#031d15] shadow-sm'
                    : 'text-emerald-300/70 hover:text-emerald-200 hover:bg-[#07261d]'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenCalculator}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#082b20] hover:bg-[#0f4634] text-[#25e69e] border border-[#14533e] text-xs font-black uppercase tracking-wider transition-all hover:scale-105"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Ajustar Metas</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Top 4 Performance Metric Cards - 100% Evolua Fit Palette */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 relative z-10">
        
        {/* Card 1: Score Geral */}
        <div 
          onClick={() => setActiveMetric('performance')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeMetric === 'performance'
              ? 'bg-[#082b20] border-[#25e69e] shadow-lg shadow-emerald-950/50'
              : 'bg-[#021812] border-[#0d3b2f] hover:border-emerald-500/40 hover:bg-[#052219]'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] uppercase font-black tracking-wider text-emerald-300/80">
              Score de Performance
            </span>
            <div className="w-6 h-6 rounded-lg bg-[#25e69e]/10 flex items-center justify-center text-[#25e69e]">
              <Zap className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {currentAvgPerformance}%
            </span>
            <span className="text-[11px] font-black text-[#25e69e] bg-[#25e69e]/10 px-1.5 py-0.5 rounded">
              +14% vs D1
            </span>
          </div>
          <span className="text-[10px] text-emerald-400/60 font-medium block mt-1">
            Zona de alta eficiência metabólica
          </span>
        </div>

        {/* Card 2: Queima Calórica */}
        <div 
          onClick={() => setActiveMetric('calories')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeMetric === 'calories'
              ? 'bg-[#082b20] border-[#10b981] shadow-lg shadow-emerald-950/50'
              : 'bg-[#021812] border-[#0d3b2f] hover:border-emerald-500/40 hover:bg-[#052219]'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] uppercase font-black tracking-wider text-emerald-300/80">
              Gasto Calórico Médio
            </span>
            <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Flame className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {Math.round(totalCaloriesBurned / filteredData.length)}
            </span>
            <span className="text-xs font-bold text-emerald-300">kcal/dia</span>
          </div>
          <span className="text-[10px] text-emerald-400/60 font-medium block mt-1">
            Total acumulado: {totalCaloriesBurned.toLocaleString()} kcal
          </span>
        </div>

        {/* Card 3: Tempo Ativo */}
        <div 
          onClick={() => setActiveMetric('workout')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeMetric === 'workout'
              ? 'bg-[#082b20] border-[#06b6d4] shadow-lg shadow-emerald-950/50'
              : 'bg-[#021812] border-[#0d3b2f] hover:border-cyan-500/40 hover:bg-[#052219]'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] uppercase font-black tracking-wider text-cyan-300/80">
              Tempo de Treino & Mobilidade
            </span>
            <div className="w-6 h-6 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Dumbbell className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {totalWorkoutMinutes}
            </span>
            <span className="text-xs font-bold text-cyan-300">minutos</span>
          </div>
          <span className="text-[10px] text-cyan-400/60 font-medium block mt-1">
            Média diária: {Math.round(totalWorkoutMinutes / filteredData.length)} min/dia
          </span>
        </div>

        {/* Card 4: Redução Real */}
        <div 
          onClick={() => setActiveMetric('weight')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer ${
            activeMetric === 'weight'
              ? 'bg-[#082b20] border-[#34d399] shadow-lg shadow-emerald-950/50'
              : 'bg-[#021812] border-[#0d3b2f] hover:border-emerald-500/40 hover:bg-[#052219]'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] uppercase font-black tracking-wider text-emerald-300/80">
              Redução na Balança
            </span>
            <div className="w-6 h-6 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-[#25e69e] tracking-tight">
              -{currentWeightLoss}
            </span>
            <span className="text-xs font-bold text-emerald-300">kg eliminados</span>
          </div>
          <span className="text-[10px] text-emerald-400/60 font-medium block mt-1">
            Peso atual: {DEFAULT_DAYS_PERFORMANCE[7].weightKg} kg (Meta: 71.8 kg)
          </span>
        </div>

      </div>

      {/* Interactive Main Chart Section */}
      <div className="bg-[#021812] border border-[#0d3b2f] rounded-2xl p-4 sm:p-5 relative z-10">
        
        {/* Chart Top Sub-Bar: Switch Metric Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#0d3b2f]">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'performance', label: 'Score Global (%)', icon: Zap },
              { id: 'calories', label: 'Queima Calórica (kcal)', icon: Flame },
              { id: 'workout', label: 'Exercícios (min)', icon: Dumbbell },
              { id: 'hydration', label: 'Água & Shot (L)', icon: Droplets },
              { id: 'weight', label: 'Curva de Peso (kg)', icon: Scale },
            ].map((m) => {
              const Icon = m.icon;
              const isActive = activeMetric === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveMetric(m.id as MetricType)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                    isActive
                      ? 'bg-[#25e69e] text-[#021812] shadow-md shadow-emerald-500/20 scale-105'
                      : 'bg-[#052219] text-emerald-300/80 hover:text-emerald-100 hover:bg-[#082e22]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-emerald-300/80">
            <span className="w-2.5 h-2.5 rounded-full bg-[#25e69e] animate-pulse" />
            <span>Fase 2 (Dia 8 de 25 Ativo)</span>
          </div>
        </div>

        {/* Dynamic Responsive Recharts Graphic */}
        <div className="w-full h-64 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={filteredData}
              margin={{ top: 15, right: 15, left: -15, bottom: 5 }}
              onClick={(e: any) => {
                if (e && e.activePayload && e.activePayload.length > 0) {
                  setSelectedPoint(e.activePayload[0].payload as DayData);
                }
              }}
            >
              <defs>
                <linearGradient id="perfEmeraldGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#25e69e" stopOpacity={0.45} />
                  <stop offset="50%" stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#041812" stopOpacity={0.0} />
                </linearGradient>

                <linearGradient id="calMintGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.45} />
                  <stop offset="50%" stopColor="#059669" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#041812" stopOpacity={0.0} />
                </linearGradient>

                <linearGradient id="workCyanGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.45} />
                  <stop offset="50%" stopColor="#0891b2" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#041812" stopOpacity={0.0} />
                </linearGradient>

                <linearGradient id="hydraTealGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.45} />
                  <stop offset="50%" stopColor="#0d9488" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#041812" stopOpacity={0.0} />
                </linearGradient>

                <linearGradient id="weightGreenGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.45} />
                  <stop offset="50%" stopColor="#059669" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#041812" stopOpacity={0.0} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="#0d3b2f" strokeDasharray="3 3" vertical={false} />

              <XAxis 
                dataKey="label" 
                stroke="#059669" 
                tick={{ fill: '#a7f3d0', fontSize: 11, fontWeight: 700 }}
                tickLine={{ stroke: '#0d3b2f' }}
              />

              <YAxis 
                domain={currentCfg.yDomain}
                stroke="#059669" 
                tick={{ fill: '#a7f3d0', fontSize: 11, fontWeight: 700 }}
                tickLine={{ stroke: '#0d3b2f' }}
                unit={activeMetric === 'weight' ? 'kg' : activeMetric === 'performance' ? '%' : ''}
              />

              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload as DayData;
                    return (
                      <div className="bg-[#031510] border border-[#25e69e]/50 p-3 rounded-2xl shadow-2xl text-xs space-y-1.5">
                        <div className="flex items-center justify-between gap-3 border-b border-[#0d3b2f] pb-1.5">
                          <span className="font-black text-white">{data.label} • Fase {data.phase}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black ${data.completed ? 'bg-[#25e69e] text-[#021812]' : 'bg-amber-400 text-black'}`}>
                            {data.completed ? 'Concluído' : 'Próximo'}
                          </span>
                        </div>
                        <div className="text-emerald-200">
                          <strong className="text-white">Performance:</strong> {data.performance}%
                        </div>
                        <div className="text-emerald-200">
                          <strong className="text-white">Queima:</strong> {data.calories} kcal
                        </div>
                        <div className="text-emerald-200">
                          <strong className="text-white">Treino:</strong> {data.workoutMin} min • {data.hydrationL}L Água
                        </div>
                        <div className="text-emerald-200">
                          <strong className="text-white">Peso Estimado:</strong> {data.weightKg} kg
                        </div>
                        <div className="text-[10px] text-emerald-400/80 pt-1 border-t border-[#0d3b2f]">
                          {data.notes}
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />

              {/* Target Benchmark Line */}
              <ReferenceLine 
                y={currentCfg.targetLine} 
                stroke="#25e69e" 
                strokeDasharray="4 4" 
                strokeWidth={1.5}
                label={{ 
                  value: currentCfg.targetLabel, 
                  fill: '#25e69e', 
                  fontSize: 10, 
                  position: 'insideTopRight',
                  fontWeight: 800
                }} 
              />

              <Area
                type="monotone"
                dataKey={activeMetric === 'weight' ? 'weightKg' : activeMetric === 'workout' ? 'workoutMin' : activeMetric === 'hydration' ? 'hydrationL' : activeMetric === 'calories' ? 'calories' : 'performance'}
                stroke={currentCfg.color}
                strokeWidth={3.5}
                fill={`url(#${currentCfg.gradientId})`}
                activeDot={{ r: 7, stroke: '#ffffff', strokeWidth: 3, fill: currentCfg.color }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Selected Point Detail Box */}
        {selectedPoint && (
          <div className="mt-3 p-3.5 bg-[#052219] border border-[#144d3d] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#25e69e] text-[#021812] flex items-center justify-center font-black">
                {selectedPoint.day}
              </div>
              <div>
                <span className="font-extrabold text-white block">
                  {selectedPoint.label} (Fase {selectedPoint.phase}) • {selectedPoint.notes}
                </span>
                <span className="text-emerald-300/80 text-[11px]">
                  Rendimento: <strong>{selectedPoint.performance}%</strong> | Queima: <strong>{selectedPoint.calories} kcal</strong> | Treino: <strong>{selectedPoint.workoutMin} min</strong> | Peso: <strong>{selectedPoint.weightKg} kg</strong>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase ${selectedPoint.completed ? 'bg-emerald-500/20 text-[#25e69e] border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}`}>
                {selectedPoint.completed ? 'Meta Batida' : 'Dia em Andamento'}
              </span>
            </div>
          </div>
        )}

      </div>

      {/* Bottom 3-Phase Progression Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 relative z-10">
        
        {/* Phase 1 Progress */}
        <div className="bg-[#021812] border border-[#0d3b2f] rounded-2xl p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#25e69e]" />
              <span className="text-xs font-black text-white">Fase 1: Desinflamação</span>
            </div>
            <p className="text-[11px] text-emerald-400/70">Dias 1 a 7 • 100% Concluída</p>
          </div>
          <span className="px-2.5 py-1 rounded-xl bg-[#25e69e]/15 text-[#25e69e] border border-[#25e69e]/30 text-xs font-black">
            96% Score
          </span>
        </div>

        {/* Phase 2 Progress */}
        <div className="bg-[#08291f] border border-[#25e69e]/40 rounded-2xl p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#25e69e] animate-ping" />
              <span className="text-xs font-black text-white">Fase 2: Queima Turbo</span>
            </div>
            <p className="text-[11px] text-emerald-200">Dias 8 a 18 • Em Progresso Ativo</p>
          </div>
          <span className="px-2.5 py-1 rounded-xl bg-[#25e69e] text-[#021812] text-xs font-black shadow-md">
            94% Score
          </span>
        </div>

        {/* Phase 3 Progress */}
        <div className="bg-[#021812] border border-[#0d3b2f] rounded-2xl p-3.5 flex items-center justify-between gap-3 opacity-70">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-600" />
              <span className="text-xs font-black text-slate-300">Fase 3: Consolidação</span>
            </div>
            <p className="text-[11px] text-slate-500">Dias 19 a 25 • Desbloqueia no D19</p>
          </div>
          <span className="px-2.5 py-1 rounded-xl bg-[#052219] text-slate-400 border border-[#0d3b2f] text-xs font-bold">
            Pendente
          </span>
        </div>

      </div>

    </div>
  );
};
