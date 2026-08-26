import React, { useState, useRef } from 'react';
import { 
  Dumbbell, 
  UtensilsCrossed, 
  Moon, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  Flame,
  Droplets,
  Zap,
  CheckCircle2
} from 'lucide-react';

interface GoalTrackCarouselProps {
  onOpenMaterialByCategory: (category: string) => void;
  onOpenCalculator?: () => void;
}

interface GoalCardData {
  id: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  primaryValue: string;
  totalValue: string;
  unitLabel: string;
  gradient: string;
  ringOffset: number; // For SVG strokeDashoffset (0 to 201)
  glowColor: string;
  statusBadge: string;
}

export const GoalTrackCarousel: React.FC<GoalTrackCarouselProps> = ({
  onOpenMaterialByCategory,
  onOpenCalculator
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeGoalIndex, setActiveGoalIndex] = useState(0);

  const goalHeaders = [
    { title: 'Construção Muscular & Força', subtitle: 'Queima Ativa & Tonificação • Fase 1' },
    { title: 'Queima de Gordura & Cardio', subtitle: 'Aceleração Metabólica 20 Dias' },
    { title: 'Nutrição & Saciedade', subtitle: 'Cardápios & Shots Matinais' },
    { title: 'Sono & Recuperação', subtitle: 'Reprogramação Mental & Sono Profundo' }
  ];

  const cards: GoalCardData[] = [
    {
      id: 'exercises',
      category: 'protocolo',
      icon: Dumbbell,
      title: '10 Exercícios',
      subtitle: '1h e 50 minutos',
      primaryValue: '5',
      totalValue: '10',
      unitLabel: '',
      gradient: 'from-[#00c6ff] via-[#0088ff] to-[#0066ff]',
      ringOffset: 100, // 50%
      glowColor: 'shadow-cyan-500/30',
      statusBadge: '50% Concluído'
    },
    {
      id: 'meals',
      category: 'cardapios',
      icon: UtensilsCrossed,
      title: '6 Refeições',
      subtitle: '1604.0 kcal',
      primaryValue: '4',
      totalValue: '6',
      unitLabel: '',
      gradient: 'from-[#ff6b6b] via-[#ff5252] to-[#ff4081]',
      ringOffset: 67, // ~66%
      glowColor: 'shadow-rose-500/30',
      statusBadge: 'Cardápio Diário'
    },
    {
      id: 'sleep',
      category: 'audios',
      icon: Moon,
      title: 'Sono & Repouso',
      subtitle: '8 horas',
      primaryValue: '8',
      totalValue: '',
      unitLabel: 'hrs',
      gradient: 'from-[#00e676] via-[#00c853] to-[#00b0ff]',
      ringOffset: 25, // ~88%
      glowColor: 'shadow-emerald-500/30',
      statusBadge: 'Sono Profundo'
    },
    {
      id: 'shots',
      category: 'shots',
      icon: Flame,
      title: 'Shots Matinais',
      subtitle: '2 Shots em Jejum',
      primaryValue: '2',
      totalValue: '2',
      unitLabel: 'shots',
      gradient: 'from-[#ff9900] via-[#ff6600] to-[#ff3300]',
      ringOffset: 0, // 100%
      glowColor: 'shadow-orange-500/30',
      statusBadge: 'Termogênico'
    },
    {
      id: 'water',
      category: 'planilhas',
      icon: Droplets,
      title: 'Hidratação 3L',
      subtitle: 'Meta de 3.000 ml',
      primaryValue: '2.5',
      totalValue: '3L',
      unitLabel: 'L',
      gradient: 'from-[#00d2ff] via-[#3a7bd5] to-[#2b5876]',
      ringOffset: 34, // 83%
      glowColor: 'shadow-blue-500/30',
      statusBadge: 'Meta de Água'
    },
    {
      id: 'hiit',
      category: 'bonus',
      icon: Zap,
      title: 'Queima Turbo',
      subtitle: '20 min HIIT 20D',
      primaryValue: '20',
      totalValue: 'min',
      unitLabel: 'min',
      gradient: 'from-[#a855f7] via-[#8b5cf6] to-[#6366f1]',
      ringOffset: 50,
      glowColor: 'shadow-purple-500/30',
      statusBadge: 'Super Bônus'
    }
  ];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: 'smooth' });
      setActiveGoalIndex((prev) => (prev > 0 ? prev - 1 : goalHeaders.length - 1));
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: 'smooth' });
      setActiveGoalIndex((prev) => (prev < goalHeaders.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <div className="space-y-4">
      
      {/* GOAL Header with Title and Scroll Arrows (< >) exactly as in screenshot */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-black text-cyan-400 uppercase tracking-widest block">
            OBJETIVOS & METAS
          </span>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {goalHeaders[activeGoalIndex]?.title || 'Construção Muscular & Força'}
            </h2>
            <span className="text-xs text-emerald-300/80 font-bold hidden sm:inline">
              • {goalHeaders[activeGoalIndex]?.subtitle}
            </span>
          </div>
        </div>

        {/* Interactive Navigation Arrows (< >) matching screenshot */}
        <div className="flex items-center gap-1.5">
          <button 
            onClick={scrollLeft}
            className="w-8 h-8 rounded-full bg-[#08281f] hover:bg-[#0f4435] text-emerald-300 hover:text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 border-none shadow-sm"
            title="Ver objetivo anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={scrollRight}
            className="w-8 h-8 rounded-full bg-[#08281f] hover:bg-[#0f4435] text-emerald-300 hover:text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 border-none shadow-sm"
            title="Ver próximo objetivo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Carousel Container */}
      <div 
        ref={scrollContainerRef}
        className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-3 pt-1 scroll-smooth snap-x snap-mandatory scrollbar-none select-none"
        style={{ scrollbarWidth: 'none' }}
      >
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.id}
              onClick={() => onOpenMaterialByCategory(card.category)}
              className={`min-w-[270px] sm:min-w-[310px] lg:min-w-[330px] snap-start rounded-3xl p-5 sm:p-6 bg-gradient-to-r ${card.gradient} text-white shadow-xl ${card.glowColor} cursor-pointer relative overflow-hidden transition-all duration-200 hover:scale-[1.02] hover:shadow-2xl group shrink-0 border-none`}
            >
              
              {/* Subtle ambient lighting */}
              <div className="absolute -top-10 -right-10 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />

              <div className="flex items-center justify-between gap-4 relative z-10">
                
                {/* Left Side: Icon & Details */}
                <div className="space-y-3 flex-1 min-w-0">
                  
                  {/* Clean Icon Box */}
                  <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center border border-white/30 shadow-inner group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white drop-shadow-xs" />
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold tracking-tight leading-tight text-white drop-shadow-xs truncate">
                      {card.title}
                    </h3>
                    <p className="text-xs text-white/90 font-semibold mt-0.5 truncate">
                      {card.subtitle}
                    </p>
                  </div>

                </div>

                {/* Right Side: Radial Progress Ring matching screenshot (e.g. "5/10", "4/6", "8 hrs") */}
                <div className="relative w-20 h-20 sm:w-22 sm:h-22 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    {/* Background Track */}
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      stroke="rgba(255, 255, 255, 0.25)"
                      strokeWidth="6"
                      fill="transparent"
                    />
                    {/* Active Arc */}
                    <circle
                      cx="40"
                      cy="40"
                      r="32"
                      stroke="#ffffff"
                      strokeWidth="6"
                      strokeDasharray="201"
                      strokeDashoffset={card.ringOffset}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-700 ease-out"
                    />
                  </svg>

                  {/* Center Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-base sm:text-lg font-black text-white leading-none">
                      {card.primaryValue}
                      {card.totalValue && (
                        <span className="text-xs font-bold text-white/80">
                          /{card.totalValue}
                        </span>
                      )}
                    </span>
                    {card.unitLabel && (
                      <span className="text-[8px] font-bold text-white/90 uppercase tracking-tight mt-0.5">
                        {card.unitLabel}
                      </span>
                    )}
                  </div>
                </div>

              </div>

              {/* Bottom Action Footer */}
              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] text-white font-bold relative z-10">
                <span className="text-white/80 font-medium">
                  {card.statusBadge}
                </span>
                <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1 underline underline-offset-2">
                  Acessar Conteúdo →
                </span>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

