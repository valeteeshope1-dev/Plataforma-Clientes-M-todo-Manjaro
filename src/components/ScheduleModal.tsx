import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  CheckCircle2, 
  Flame, 
  Clock, 
  Award, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  Dumbbell,
  Salad,
  Droplets,
  Moon,
  Zap,
  Target,
  Check
} from 'lucide-react';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenMaterial: () => void;
  currentDay: number;
  completedDays: number[];
  onToggleDayCompletion: (day: number) => void;
  onSelectDay: (day: number) => void;
}

interface DayInfo {
  day: number;
  phase: number;
  title: string;
  focus: string;
  exercise: string;
  nutrition: string;
  shot: string;
  water: string;
  audio: string;
}

const PROTOCOL_DAYS_DATA: DayInfo[] = [
  {
    day: 1,
    phase: 1,
    title: 'Reset & Desinflamação Inicial',
    focus: 'Eliminação da retenção de líquidos e ativação do intestino.',
    exercise: '15 min Mobilidade & Caminhada Ativa',
    nutrition: 'Cardápio Anti-inchaço + Chá Termogênico',
    shot: 'Shot de Limão com Cúrcuma e Gengibre',
    water: 'Meta 2.5 Litros de Água',
    audio: 'Áudio 1: Desbloqueio Mental & Ansiedade'
  },
  {
    day: 2,
    phase: 1,
    title: 'Estímulo Digestivo & Fibras',
    focus: 'Regulação do trânsito intestinal e redução da fome emocional.',
    exercise: '18 min Alongamento & Queima Leve',
    nutrition: 'Proteína Magra + Fibras Sacietógenas',
    shot: 'Shot Matinal com Vinagre de Maçã Orgânico',
    water: 'Meta 2.7 Litros de Água',
    audio: 'Áudio 2: Reprogramação do Apetite'
  },
  {
    day: 3,
    phase: 1,
    title: 'Desintoxicação Hepática',
    focus: 'Aceleração da eliminação de toxinas e gordura visceral.',
    exercise: '20 min Queima Ativa em Casa',
    nutrition: 'Sopa Funcional + Vegetais Verdes',
    shot: 'Shot Termogênico com Pimenta Caiena',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 3: Controle da Compulsão por Doces'
  },
  {
    day: 4,
    phase: 1,
    title: 'Saciedade Prolongada',
    focus: 'Ajuste de insulina para evitar picos de fome à tarde.',
    exercise: '20 min Fortalecimento de Core & Postura',
    nutrition: 'Omelete com Espinafre & Sementes',
    shot: 'Shot Digestivo com Hortelã & Limão',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 4: Foco & Disciplina Diária'
  },
  {
    day: 5,
    phase: 1,
    title: 'Eliminação de Gases & Retenção',
    focus: 'Esvaziamento gástrico saudável e sensação de leveza.',
    exercise: '22 min Circuito Funcional 20D',
    nutrition: 'Proteína Grelhada + Purê de Abóbora',
    shot: 'Shot Ativador com Própolis & Canela',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 5: Sono Profundo Reparador'
  },
  {
    day: 6,
    phase: 1,
    title: 'Adaptação Metabólica',
    focus: 'O corpo começa a utilizar gordura estocada como energia primária.',
    exercise: '25 min Caminhada Acelerada / HIIT',
    nutrition: 'Bowl Low-Carb com Castanhas',
    shot: 'Shot de Gengibre & Cravo',
    water: 'Meta 3.2 Litros de Água',
    audio: 'Áudio 6: Autoestima & Conexão Corporal'
  },
  {
    day: 7,
    phase: 1,
    title: 'Fechamento do Reset Digestivo',
    focus: 'Avaliação de desinchaço e medidas da primeira semana.',
    exercise: '20 min Alongamento Profundo & Yoga Flow',
    nutrition: 'Detox Líquido Noturno + Caldo de Ossos',
    shot: 'Shot Matinal Revitalizante',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 7: Celebração da Primeira Vitória'
  },
  {
    day: 8,
    phase: 2,
    title: 'Entrada na Fase Turbo Queima',
    focus: 'Aceleração máxima do metabolismo e saciedade por proteínas.',
    exercise: '25 min Circuito Metabólico Fase 2',
    nutrition: 'Frango com Ervas & Salada Colorida',
    shot: 'Shot Turbo com Canela e Cúrcuma',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 8: Quebra de Crenças Limitantes'
  },
  {
    day: 9,
    phase: 2,
    title: 'Gasto Calórico Otimizado',
    focus: 'Intensificação do gasto energético em repouso.',
    exercise: '25 min Treino de Força & Glúteos',
    nutrition: 'Salmão/Peixe Grelhado com Aspargos',
    shot: 'Shot Matinal Ativador de Queima',
    water: 'Meta 3.2 Litros de Água',
    audio: 'Áudio 9: Blindagem Contra Sabotadores'
  },
  {
    day: 10,
    phase: 2,
    title: 'Controle Absoluto de Fome',
    focus: 'Sensação prolongada de estômago satisfeito o dia todo.',
    exercise: '20 min HIIT Queima Gordura',
    nutrition: 'Carne Magra Moída com Abobrinha',
    shot: 'Shot com Limão & Alecrim',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 10: Vencendo a Fome Noturna'
  },
  {
    day: 11,
    phase: 2,
    title: 'Pico de Energia & Disposição',
    focus: 'Mais vitalidade física sem cansaço no meio da tarde.',
    exercise: '25 min Treino de Membros Superiores',
    nutrition: 'Mix de Folhas + Atum Sólido & Azeite',
    shot: 'Shot Energético com Matcha & Limão',
    water: 'Meta 3.2 Litros de Água',
    audio: 'Áudio 11: Energia Mental Inabalável'
  },
  {
    day: 12,
    phase: 2,
    title: 'Desbloqueio de Platô',
    focus: 'Estímulo metabólico cruzado para queimar as gorduras mais teimosas.',
    exercise: '25 min Cardio Intermitente em Casa',
    nutrition: 'Crepioca Fit de Chia com Recheio Proteico',
    shot: 'Shot Termogênico Especial de Gengibre',
    water: 'Meta 3.5 Litros de Água',
    audio: 'Áudio 12: Superando Momentos Difíceis'
  },
  {
    day: 13,
    phase: 2,
    title: 'Definição & Tonificação',
    focus: 'Preservação muscular e redução do percentual de gordura.',
    exercise: '25 min Circuito Full Body Funcional',
    nutrition: 'Ovos Poché com Abacate & Fibras',
    shot: 'Shot Matinal Detox Suave',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 13: Mentalidade de Campeão'
  },
  {
    day: 14,
    phase: 2,
    title: 'Fechamento da 2ª Semana',
    focus: 'Comparação de fotos de antes e depois e medição da cintura.',
    exercise: '20 min Mobilidade & Recuperação Ativa',
    nutrition: 'Almoço Livre Controlado + Chá Hibisco',
    shot: 'Shot Antioxidante de Frutas Vermelhas',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 14: Orgulho da Sua Transformação'
  },
  {
    day: 15,
    phase: 3,
    title: 'Início da Consolidação',
    focus: 'Ajuste do ponto de equilíbrio metabólico para manter o peso.',
    exercise: '25 min Treino de Resistência & Ritmo',
    nutrition: 'Cardápio de Estabilização Low-Carb',
    shot: 'Shot Revigorante de Cúrcuma & Pimenta',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 15: Novo Estilo de Vida Definitivo'
  },
  {
    day: 16,
    phase: 3,
    title: 'Autonomia Alimentar',
    focus: 'Aprender a fazer escolhas certas em restaurantes e eventos.',
    exercise: '20 min Treino Rápido de Queima',
    nutrition: 'Combinações Inteligentes Fora de Casa',
    shot: 'Shot Matinal Probiótico',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 16: Liberdade Sem Culpa'
  },
  {
    day: 17,
    phase: 3,
    title: 'Fortalecimento Imunológico',
    focus: 'Nutrientes para pele firme, cabelos e imunidade blindada.',
    exercise: '25 min Treino de Pernas & Core',
    nutrition: 'Refeições Ricas em Antioxidantes e Zinco',
    shot: 'Shot com Própolis Verde & Limão Siciliano',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 17: Cuidado Integral e Bem-Estar'
  },
  {
    day: 18,
    phase: 3,
    title: 'Ritmo Circadiano Perfeito',
    focus: 'Equilíbrio hormonal de cortisol e melatonina para sono profundo.',
    exercise: '20 min Caminhada ao Ar Livre',
    nutrition: 'Jantar Leve 3 Horas Antes de Dormir',
    shot: 'Shot Noturno Calmante com Camomila',
    water: 'Meta 2.8 Litros de Água',
    audio: 'Áudio 18: Sono Reparador e Rejuvenescimento'
  },
  {
    day: 19,
    phase: 3,
    title: 'Blindagem Anti-Sanfona',
    focus: 'Mecanismo biológico para nunca mais recuperar os quilos perdidos.',
    exercise: '25 min Circuito Metabólico de Queima',
    nutrition: 'Regra 80/20 de Sustentabilidade',
    shot: 'Shot Matinal Tradicional de Ativação',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 19: O Fim do Efeito Sanfona'
  },
  {
    day: 20,
    phase: 3,
    title: 'Consagração dos 20 Dias',
    focus: 'Resultado final do protocolo oficial com medidas e novo corpo.',
    exercise: '30 min Treino Celebrativo de Alta Energia',
    nutrition: 'Banquete Saudável e Equilibrado',
    shot: 'Shot Dourado de Encerramento',
    water: 'Meta 3.5 Litros de Água',
    audio: 'Áudio 20: Sua Nova Versão para Sempre'
  },
  {
    day: 21,
    phase: 3,
    title: 'Manutenção & Transição',
    focus: 'Estratégias para semanas pós-protocolo.',
    exercise: '20 min Treino Leve de Hábito',
    nutrition: 'Cardápio Sustentável de Manutenção',
    shot: 'Shot Matinal de Hábito Diário',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 21: Hábitos Automáticos'
  },
  {
    day: 22,
    phase: 3,
    title: 'Constância Sem Sofrimento',
    focus: 'Como manter o corpo seco com refeições prazerosas.',
    exercise: '20 min Atividade ao Ar Livre',
    nutrition: 'Receitas Fit Fáceis para o Dia a Dia',
    shot: 'Shot Digestivo com Ervas Frescas',
    water: 'Meta 2.8 Litros de Água',
    audio: 'Áudio 22: Paz com o Espelho'
  },
  {
    day: 23,
    phase: 3,
    title: 'Equilíbrio Social & Eventos',
    focus: 'Como aproveitar finais de semana sem prejudicar os ganhos.',
    exercise: '20 min Treino Express de 15 Minutos',
    nutrition: 'Compensação Metabólica Inteligente',
    shot: 'Shot Matinal Desinchaço',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 23: Vencendo Deslizes com Leveza'
  },
  {
    day: 24,
    phase: 3,
    title: 'Mindset de Longo Prazo',
    focus: 'Identidade saudável consolidada no subconsciente.',
    exercise: '25 min Treino de Força & Mobilidade',
    nutrition: 'Plano Alimentar de Rotina Prática',
    shot: 'Shot Energético Matinal',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 24: Eu Sou Minha Prioridade'
  },
  {
    day: 25,
    phase: 3,
    title: 'Certificado & Vitória Total',
    focus: 'Emissão do Certificado Oficial de Conclusão do Método Evolua Fit.',
    exercise: 'Treino Livre ou Caminhada Comemorativa',
    nutrition: 'Celebração Saudável & Equilíbrio Pleno',
    shot: 'Shot da Vitória Evolua Fit',
    water: 'Meta 3.0 Litros de Água',
    audio: 'Áudio 25: A Mensagem Final de Conquista'
  }
];

const PHASES_INFO = [
  {
    number: 1,
    name: 'Fase 1: Desinflamação & Reset',
    daysRange: 'Dias 1 a 7',
    desc: 'Eliminação da retenção, desinchaço imediato e início dos shots matinais em jejum.',
    color: 'from-cyan-500 to-blue-600',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
  },
  {
    number: 2,
    name: 'Fase 2: Queima Turbo & Aceleração',
    daysRange: 'Dias 8 a 14',
    desc: 'Metabolismo acelerado, maior saciedade proteica e controle da ansiedade noturna.',
    color: 'from-rose-500 to-pink-600',
    badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40'
  },
  {
    number: 3,
    name: 'Fase 3: Consolidação & Anti-Sanfona',
    daysRange: 'Dias 15 a 25',
    desc: 'Estabilização do peso conquistado, novos hábitos automáticos e emissão do certificado.',
    color: 'from-emerald-500 to-teal-600',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  }
];

export const ScheduleModal: React.FC<ScheduleModalProps> = ({
  isOpen,
  onClose,
  onOpenMaterial,
  currentDay,
  completedDays = [],
  onToggleDayCompletion,
  onSelectDay
}) => {
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(currentDay || 8);
  const [activeWeekTab, setActiveWeekTab] = useState<number>(0); // 0: Todos, 1: Sem 1, 2: Sem 2, 3: Sem 3, 4: Sem 4

  if (!isOpen) return null;

  const totalDays = 25;
  const completedCount = completedDays.length;
  const progressPercent = Math.round((completedCount / totalDays) * 100);
  const streakDays = completedCount; // Consecutive days completed

  const selectedDayData = PROTOCOL_DAYS_DATA.find(d => d.day === selectedDayNumber) || PROTOCOL_DAYS_DATA[0];
  const isSelectedDayCompleted = completedDays.includes(selectedDayNumber);

  // Filter days by week if tab selected
  const filteredDays = PROTOCOL_DAYS_DATA.filter(d => {
    if (activeWeekTab === 1) return d.day >= 1 && d.day <= 7;
    if (activeWeekTab === 2) return d.day >= 8 && d.day <= 14;
    if (activeWeekTab === 3) return d.day >= 15 && d.day <= 21;
    if (activeWeekTab === 4) return d.day >= 22 && d.day <= 25;
    return true; // All
  });

  const weekTabs = [
    { id: 0, label: 'Todos (25 Dias)' },
    { id: 1, label: 'Semana 1 (1-7)' },
    { id: 2, label: 'Semana 2 (8-14)' },
    { id: 3, label: 'Semana 3 (15-21)' },
    { id: 4, label: 'Semana 4 (22-25)' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-[#031913] border border-[#0d3b2f] rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-100 my-auto">
        
        {/* Modal Top Header */}
        <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-[#0d3b2f] flex items-center justify-between bg-[#041f17]/90 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#25e69e]/15 border border-[#25e69e]/30 text-[#25e69e] flex items-center justify-center shadow-inner">
              <Calendar className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase text-[#25e69e] tracking-widest">
                  CRONOGRAMA OFICIAL
                </span>
                <span className="text-xs text-slate-400 font-bold hidden sm:inline">•</span>
                <span className="text-xs text-emerald-300/80 font-semibold hidden sm:inline">
                  Método 20 Dias Natural
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-tight">
                Calendário de Progresso & Metas
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-[#08291f] hover:bg-[#0f4435] text-emerald-300 hover:text-white flex items-center justify-center transition-all border border-[#10483a]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-4 sm:p-6 lg:p-7 overflow-y-auto space-y-6">
          
          {/* Progress Summary Cards Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            
            {/* Days Completed Card */}
            <div className="bg-gradient-to-br from-[#06241b] to-[#041a13] border border-[#0d3b2f] p-4 rounded-2xl space-y-1 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                  Dias Concluídos
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#25e69e]" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white">
                {completedCount} <span className="text-sm font-bold text-emerald-400/70">/ {totalDays}</span>
              </div>
              <p className="text-[11px] text-emerald-300/70 font-medium">
                {progressPercent}% do protocolo concluído
              </p>
              {/* Mini progress bar */}
              <div className="w-full bg-[#08281f] h-1.5 rounded-full overflow-hidden mt-2">
                <div 
                  className="bg-gradient-to-r from-emerald-400 to-[#25e69e] h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Current Day / Today Card */}
            <div className="bg-gradient-to-br from-[#06241b] to-[#041a13] border border-[#0d3b2f] p-4 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-400">
                  Dia Selecionado
                </span>
                <Clock className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white flex items-center gap-1.5">
                <span>Dia {selectedDayNumber}</span>
              </div>
              <p className="text-[11px] text-cyan-300/80 font-medium truncate">
                {selectedDayNumber === currentDay ? '★ Dia de Hoje Ativo' : `Fase ${selectedDayData.phase}`}
              </p>
            </div>

            {/* Streak Card */}
            <div className="bg-gradient-to-br from-[#06241b] to-[#041a13] border border-[#0d3b2f] p-4 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                  Sequência Ativa
                </span>
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white">
                {streakDays} <span className="text-sm font-bold text-amber-400">Dias</span>
              </div>
              <p className="text-[11px] text-amber-300/70 font-medium">
                Ritmo metabólico contínuo
              </p>
            </div>

            {/* Phase Badge Card */}
            <div className="bg-gradient-to-br from-[#06241b] to-[#041a13] border border-[#0d3b2f] p-4 rounded-2xl space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-rose-400">
                  Fase Atual
                </span>
                <Target className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-white truncate">
                Fase {selectedDayData.phase}
              </div>
              <p className="text-[11px] text-rose-300/80 font-medium truncate">
                {selectedDayData.phase === 1 ? 'Desinflamação' : selectedDayData.phase === 2 ? 'Queima Turbo' : 'Consolidação'}
              </p>
            </div>

          </div>

          {/* Week Filter Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-none">
            {weekTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveWeekTab(tab.id)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeWeekTab === tab.id
                    ? 'bg-[#25e69e] text-[#031d15] font-extrabold shadow-md shadow-emerald-500/20 scale-[1.02]'
                    : 'bg-[#06241b] text-emerald-300/80 hover:bg-[#0a3528] hover:text-white border border-[#0d3b2f]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Interactive Calendar Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#25e69e]" />
                Grade de Dias do Protocolo (Clique para detalhes)
              </span>
              <span className="text-emerald-400/60 font-semibold text-[11px]">
                {completedCount} de {totalDays} marcados como feitos
              </span>
            </div>

            {/* Days Grid: 5 cols on mobile, 7 cols on larger screens like a real calendar */}
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-2 sm:gap-3">
              {filteredDays.map(item => {
                const isCompleted = completedDays.includes(item.day);
                const isSelected = selectedDayNumber === item.day;
                const isToday = item.day === currentDay;

                return (
                  <div
                    key={item.day}
                    onClick={() => {
                      setSelectedDayNumber(item.day);
                      onSelectDay(item.day);
                    }}
                    className={`relative p-3 rounded-2xl cursor-pointer transition-all duration-200 flex flex-col items-center justify-between text-center select-none min-h-[90px] sm:min-h-[100px] border ${
                      isSelected
                        ? 'ring-2 ring-[#25e69e] border-transparent bg-[#0a3d2e] shadow-lg shadow-emerald-900/40 scale-[1.03]'
                        : isCompleted
                        ? 'bg-[#062c20] border-emerald-500/30 hover:bg-[#093829]'
                        : isToday
                        ? 'bg-[#052922] border-cyan-500/50 hover:bg-[#09352c]'
                        : 'bg-[#051c15] border-[#0d3b2f] hover:bg-[#07281f] text-slate-400'
                    }`}
                  >
                    
                    {/* Top status indicator */}
                    <div className="w-full flex items-center justify-between">
                      <span className={`text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md ${
                        item.phase === 1 
                          ? 'bg-cyan-500/20 text-cyan-300' 
                          : item.phase === 2 
                          ? 'bg-rose-500/20 text-rose-300' 
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}>
                        F{item.phase}
                      </span>

                      {/* Checkmark or Status Circle */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleDayCompletion(item.day);
                        }}
                        className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                          isCompleted
                            ? 'bg-[#25e69e] text-[#031d15] shadow-xs'
                            : 'bg-[#08291f] text-slate-600 hover:text-emerald-300 border border-[#10483a]'
                        }`}
                        title={isCompleted ? 'Marcar como não concluído' : 'Marcar como concluído'}
                      >
                        {isCompleted ? <Check className="w-3 h-3 stroke-[3]" /> : <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />}
                      </button>
                    </div>

                    {/* Big Day Number */}
                    <div className="my-1">
                      <span className={`text-xl sm:text-2xl font-black ${
                        isSelected 
                          ? 'text-white' 
                          : isCompleted 
                          ? 'text-emerald-300' 
                          : isToday 
                          ? 'text-cyan-300' 
                          : 'text-slate-300'
                      }`}>
                        {item.day}
                      </span>
                      <span className="text-[9px] block text-emerald-400/60 font-bold uppercase tracking-tight">
                        {isCompleted ? 'Feito' : isToday ? 'Hoje' : 'Dia'}
                      </span>
                    </div>

                    {/* Bottom Tag */}
                    {isToday && (
                      <span className="text-[8px] font-black uppercase bg-cyan-400 text-slate-950 px-1.5 py-0.2 rounded-full tracking-wider animate-pulse">
                        HOJE
                      </span>
                    )}

                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Day Details Panel */}
          <div className="bg-[#052219] border border-[#0d3b2f] rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl">
            
            {/* Header of Selected Day */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#0d3b2f] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#093527] border border-[#10483a] flex flex-col items-center justify-center text-white shrink-0">
                  <span className="text-[10px] font-black text-[#25e69e] uppercase">DIA</span>
                  <span className="text-lg font-black leading-none">{selectedDayData.day}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                      selectedDayData.phase === 1 
                        ? 'bg-cyan-500/20 text-cyan-300' 
                        : selectedDayData.phase === 2 
                        ? 'bg-rose-500/20 text-rose-300' 
                        : 'bg-emerald-500/20 text-emerald-300'
                    }`}>
                      Fase {selectedDayData.phase}
                    </span>
                    {isSelectedDayCompleted ? (
                      <span className="text-[10px] font-bold text-[#25e69e] bg-[#25e69e]/10 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3" /> Concluído
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full">
                        Em Andamento
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-white mt-1">
                    {selectedDayData.title}
                  </h3>
                </div>
              </div>

              {/* Toggle Completion Button */}
              <button
                onClick={() => onToggleDayCompletion(selectedDayData.day)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 self-start sm:self-auto ${
                  isSelectedDayCompleted
                    ? 'bg-[#08291f] text-emerald-300 hover:bg-[#0e3b2e] border border-[#10483a]'
                    : 'bg-[#25e69e] hover:bg-[#1fd490] text-[#031d15] shadow-lg shadow-emerald-500/20'
                }`}
              >
                {isSelectedDayCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#25e69e]" />
                    <span>Desmarcar Dia {selectedDayData.day}</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Marcar Dia {selectedDayData.day} como Concluído</span>
                  </>
                )}
              </button>
            </div>

            {/* Day Focus Description */}
            <p className="text-xs sm:text-sm text-emerald-200/90 font-medium">
              🎯 <strong>Foco do Dia:</strong> {selectedDayData.focus}
            </p>

            {/* Daily Protocol Action Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
              
              {/* Exercise */}
              <div className="bg-[#041a13] border border-[#0d3b2f] p-3.5 rounded-2xl flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0">
                  <Dumbbell className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-cyan-400 block">
                    Treino do Dia
                  </span>
                  <span className="text-xs text-white font-bold block leading-snug">
                    {selectedDayData.exercise}
                  </span>
                </div>
              </div>

              {/* Nutrition */}
              <div className="bg-[#041a13] border border-[#0d3b2f] p-3.5 rounded-2xl flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center shrink-0">
                  <Salad className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-rose-400 block">
                    Cardápio & Saciedade
                  </span>
                  <span className="text-xs text-white font-bold block leading-snug">
                    {selectedDayData.nutrition}
                  </span>
                </div>
              </div>

              {/* Morning Shot */}
              <div className="bg-[#041a13] border border-[#0d3b2f] p-3.5 rounded-2xl flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-amber-400 block">
                    Shot Matinal em Jejum
                  </span>
                  <span className="text-xs text-white font-bold block leading-snug">
                    {selectedDayData.shot}
                  </span>
                </div>
              </div>

              {/* Hydration */}
              <div className="bg-[#041a13] border border-[#0d3b2f] p-3.5 rounded-2xl flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
                  <Droplets className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-blue-400 block">
                    Hidratação & Chás
                  </span>
                  <span className="text-xs text-white font-bold block leading-snug">
                    {selectedDayData.water}
                  </span>
                </div>
              </div>

              {/* Audio Night */}
              <div className="bg-[#041a13] border border-[#0d3b2f] p-3.5 rounded-2xl flex items-start gap-3 sm:col-span-2 lg:col-span-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-[#25e69e] flex items-center justify-center shrink-0">
                  <Moon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black uppercase text-[#25e69e] block">
                    Reprogramação Noturna & Sono
                  </span>
                  <span className="text-xs text-white font-bold block leading-snug">
                    {selectedDayData.audio}
                  </span>
                </div>
              </div>

            </div>

          </div>

          {/* 3 Protocol Phases Overview */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-black uppercase tracking-wider text-emerald-300 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#25e69e]" />
              Estrutura das 3 Fases do Método 20D
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {PHASES_INFO.map(phase => (
                <div 
                  key={phase.number} 
                  className="bg-[#041913] border border-[#0d3b2f] p-4 rounded-2xl space-y-2 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${phase.badgeColor}`}>
                      {phase.daysRange}
                    </span>
                    <span className="text-xs font-bold text-slate-400">Fase {phase.number}</span>
                  </div>
                  <h5 className="text-sm font-extrabold text-white">
                    {phase.name}
                  </h5>
                  <p className="text-xs text-emerald-300/70 leading-relaxed font-medium">
                    {phase.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="px-5 sm:px-7 py-4 border-t border-[#0d3b2f] bg-[#041f17] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-emerald-300/80 font-medium text-center sm:text-left">
            🎯 Seu progresso é salvo automaticamente a cada dia marcado.
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-300 hover:bg-[#08291f] transition-colors border border-[#10483a]"
            >
              Fechar
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenMaterial();
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-[#25e69e] hover:brightness-110 text-[#031d15] font-black text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5"
            >
              <span>Abrir Guia & Protocolo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
