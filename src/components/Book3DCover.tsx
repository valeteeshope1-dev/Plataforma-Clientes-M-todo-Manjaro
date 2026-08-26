import React from 'react';
import { 
  Dumbbell, 
  Flame, 
  Salad, 
  Sparkles, 
  Heart, 
  Headphones, 
  Check, 
  CheckCircle2, 
  Clock, 
  Home, 
  Timer, 
  ChefHat, 
  Activity, 
  Moon, 
  FileSpreadsheet, 
  ShieldCheck, 
  Leaf, 
  Baby,
  Smile,
  Target
} from 'lucide-react';
import { MaterialItem } from '../types';

interface Book3DCoverProps {
  material: MaterialItem;
}

export const Book3DCover: React.FC<Book3DCoverProps> = ({ material }) => {
  const { id, imageUrl, title, accentColor = 'emerald' } = material;

  if (imageUrl) {
    return (
      <div className="relative w-full h-56 sm:h-64 flex items-center justify-center py-2 select-none group-hover:scale-[1.03] transition-transform duration-300">
        {/* Background Ambient Glow */}
        <div
          className={`absolute inset-0 rounded-2xl pointer-events-none opacity-40 blur-xl ${
            accentColor === 'amber'
              ? 'bg-amber-600/25'
              : accentColor === 'blue'
              ? 'bg-sky-600/25'
              : accentColor === 'purple'
              ? 'bg-purple-600/25'
              : accentColor === 'rose'
              ? 'bg-rose-600/25'
              : 'bg-emerald-600/25'
          }`}
        />

        {/* 3D Mockup Container */}
        <div className="relative flex items-center justify-center h-full max-w-full px-2 z-10">
          <img
            src={imageUrl}
            alt={title}
            className="max-h-48 sm:max-h-56 w-auto object-contain filter drop-shadow-[0_15px_22px_rgba(0,0,0,0.85)] pointer-events-none transition-all duration-300 group-hover:brightness-105"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </div>

        {/* Soft ground reflection shadow */}
        <div className="absolute bottom-1 w-32 sm:w-40 h-2.5 bg-black/80 rounded-full blur-md pointer-events-none" />
      </div>
    );
  }

  // Render specific 3D mockup based on material ID or category (fallback)
  switch (id) {
    case 'mat-01': // Evolua Fit E-book Principal
      return (
        <div className="relative w-full h-56 sm:h-64 flex items-center justify-center py-2 select-none group-hover:scale-[1.03] transition-transform duration-300">
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 via-emerald-900/10 to-transparent rounded-2xl pointer-events-none" />
          
          {/* 3D Book Container */}
          <div className="relative flex items-center justify-center">
            {/* Book Spine (Left 3D side) */}
            <div className="w-5 sm:w-6 h-44 sm:h-48 bg-gradient-to-r from-[#01251c] via-[#044233] to-[#01231a] rounded-l-md border-y border-l border-emerald-500/40 shadow-[-8px_10px_20px_rgba(0,0,0,0.8)] flex flex-col justify-between py-3 items-center text-[8px] font-black text-emerald-300/80 uppercase tracking-widest -mr-[1px] z-10">
              <span className="rotate-180 [writing-mode:vertical-rl] tracking-widest text-[9px] font-extrabold text-emerald-200">
                EVOLUA FIT
              </span>
              <Leaf className="w-2.5 h-2.5 text-emerald-400" />
            </div>

            {/* Book Front Face */}
            <div className="w-32 sm:w-36 h-44 sm:h-48 bg-gradient-to-br from-[#064e3b] via-[#022c22] to-[#011a14] rounded-r-md border border-emerald-400/40 shadow-[10px_15px_25px_rgba(0,0,0,0.7)] p-3 flex flex-col justify-between relative overflow-hidden z-20">
              {/* Glossy top-left highlight reflection */}
              <div className="absolute -top-10 -left-10 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-400/15 via-transparent to-transparent pointer-events-none" />

              {/* Cover Header */}
              <div className="text-center pt-1">
                <div className="inline-flex items-center gap-1">
                  <span className="text-sm sm:text-base font-black text-white tracking-wider">
                    EVOLUA
                  </span>
                  <span className="text-sm sm:text-base font-black text-[#25e69e] tracking-wider flex items-center gap-0.5">
                    FIT <Leaf className="w-3.5 h-3.5 fill-[#25e69e] text-[#25e69e]" />
                  </span>
                </div>
                <div className="text-[7px] text-emerald-300 font-bold uppercase tracking-widest mt-0.5">
                  Protocolo Natural
                </div>
              </div>

              {/* Cover Center Visual: 3 Circles of the 3 Phases */}
              <div className="my-auto py-1">
                <div className="grid grid-cols-3 gap-1 px-1">
                  <div className="flex flex-col items-center bg-black/40 border border-emerald-500/30 rounded-lg p-1 text-center">
                    <Sparkles className="w-3 h-3 text-[#25e69e] mb-0.5" />
                    <span className="text-[6px] font-bold text-emerald-200 uppercase leading-none">Desinflama</span>
                  </div>
                  <div className="flex flex-col items-center bg-black/40 border border-emerald-500/30 rounded-lg p-1 text-center">
                    <Flame className="w-3 h-3 text-amber-400 mb-0.5" />
                    <span className="text-[6px] font-bold text-amber-200 uppercase leading-none">Acelera</span>
                  </div>
                  <div className="flex flex-col items-center bg-black/40 border border-emerald-500/30 rounded-lg p-1 text-center">
                    <ShieldCheck className="w-3 h-3 text-cyan-300 mb-0.5" />
                    <span className="text-[6px] font-bold text-cyan-200 uppercase leading-none">Consolida</span>
                  </div>
                </div>
              </div>

              {/* Cover Footer */}
              <div className="text-center border-t border-emerald-500/20 pt-1">
                <span className="text-[6.5px] font-extrabold text-emerald-200/90 uppercase tracking-tight block">
                  3 Fases • 100% Natural
                </span>
              </div>
            </div>

            {/* Book Pages Thickness / Edge on right */}
            <div className="w-2 sm:w-2.5 h-[166px] sm:h-[182px] bg-gradient-to-r from-slate-200 via-slate-100 to-slate-300 rounded-r-xs shadow-[5px_5px_12px_rgba(0,0,0,0.6)] -ml-[1px] z-0 border-y border-r border-slate-400/40 opacity-90" />
          </div>

          {/* Book Bottom Shadow on Table */}
          <div className="absolute bottom-1 w-44 h-3 bg-black/80 rounded-full blur-md" />
        </div>
      );

    case 'mat-02': // Alongamento & Mobilidade
      return (
        <div className="relative w-full h-56 sm:h-64 flex items-center justify-center py-2 select-none group-hover:scale-[1.03] transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 via-transparent to-transparent rounded-2xl pointer-events-none" />
          
          <div className="relative flex items-center justify-center">
            {/* Book Spine */}
            <div className="w-5 sm:w-6 h-44 sm:h-48 bg-gradient-to-r from-[#01261d] via-[#074b3a] to-[#022a20] rounded-l-md border-y border-l border-emerald-500/40 shadow-[-8px_10px_20px_rgba(0,0,0,0.8)] flex flex-col justify-between py-3 items-center text-[8px] font-black text-emerald-300 -mr-[1px] z-10">
              <span className="rotate-180 [writing-mode:vertical-rl] tracking-widest text-[8px] font-bold text-emerald-200">
                ALONGAMENTO & MOBILIDADE
              </span>
              <Activity className="w-2.5 h-2.5 text-emerald-400" />
            </div>

            {/* Front Face */}
            <div className="w-32 sm:w-36 h-44 sm:h-48 bg-gradient-to-br from-[#065f46] via-[#043e2e] to-[#022018] rounded-r-md border border-emerald-400/40 shadow-[10px_15px_25px_rgba(0,0,0,0.7)] p-3 flex flex-col justify-between relative overflow-hidden z-20">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-emerald-300/20 rounded-full blur-xl pointer-events-none" />

              <div>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight leading-tight">
                  Alongamento <br />
                  <span className="text-[#25e69e]">& Mobilidade</span>
                </h4>
              </div>

              {/* Illustration / Graphic */}
              <div className="my-auto flex flex-col items-center justify-center py-1">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-[#25e69e] shadow-inner mb-1">
                  <Activity className="w-7 h-7 animate-pulse text-[#25e69e]" />
                </div>
                <span className="text-[7px] font-bold text-emerald-200 text-center px-1 leading-tight">
                  13 Exercícios Guiados • 10-15 Min/Dia
                </span>
              </div>

              <div className="bg-black/40 rounded-md p-1 border border-emerald-500/30 text-center">
                <span className="text-[6.5px] font-bold text-white block">
                  Sem Equipamentos • Na Sua Sala
                </span>
              </div>
            </div>

            {/* Pages Edge */}
            <div className="w-2 sm:w-2.5 h-[166px] sm:h-[182px] bg-gradient-to-r from-slate-200 via-slate-100 to-slate-300 rounded-r-xs shadow-[5px_5px_12px_rgba(0,0,0,0.6)] -ml-[1px] z-0 opacity-90" />
          </div>

          <div className="absolute bottom-1 w-44 h-3 bg-black/80 rounded-full blur-md" />
        </div>
      );

    case 'mat-03': // 250 Receitas Low Carb
      return (
        <div className="relative w-full h-56 sm:h-64 flex items-center justify-center py-2 select-none group-hover:scale-[1.03] transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-t from-amber-950/30 via-transparent to-transparent rounded-2xl pointer-events-none" />
          
          <div className="relative flex items-center justify-center">
            {/* Book Spine */}
            <div className="w-5 sm:w-6 h-44 sm:h-48 bg-gradient-to-r from-[#381a02] via-[#78350f] to-[#451a03] rounded-l-md border-y border-l border-amber-500/40 shadow-[-8px_10px_20px_rgba(0,0,0,0.8)] flex flex-col justify-between py-3 items-center text-[8px] font-black text-amber-300 -mr-[1px] z-10">
              <span className="rotate-180 [writing-mode:vertical-rl] tracking-widest text-[8px] font-bold text-amber-200">
                250 RECEITAS LOW CARB
              </span>
              <ChefHat className="w-2.5 h-2.5 text-amber-400" />
            </div>

            {/* Front Face */}
            <div className="w-32 sm:w-36 h-44 sm:h-48 bg-gradient-to-br from-[#9a3412] via-[#7c2d12] to-[#431407] rounded-r-md border border-amber-400/40 shadow-[10px_15px_25px_rgba(0,0,0,0.7)] p-3 flex flex-col justify-between relative overflow-hidden z-20">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-amber-300/20 rounded-full blur-xl pointer-events-none" />

              <div className="text-center">
                <ChefHat className="w-4 h-4 text-amber-200 mx-auto mb-0.5" />
                <span className="text-lg sm:text-xl font-black text-white tracking-tight block leading-none">
                  250
                </span>
                <h4 className="text-[10px] sm:text-[11px] font-black text-amber-200 uppercase tracking-tight">
                  Receitas Low Carb
                </h4>
              </div>

              {/* Food Graphic Grid */}
              <div className="my-auto grid grid-cols-2 gap-1 py-1">
                <div className="bg-black/30 border border-amber-500/30 rounded p-1 text-center">
                  <Salad className="w-3 h-3 text-amber-300 mx-auto mb-0.5" />
                  <span className="text-[6px] font-bold text-white block">9 Categorias</span>
                </div>
                <div className="bg-black/30 border border-amber-500/30 rounded p-1 text-center">
                  <Flame className="w-3 h-3 text-amber-400 mx-auto mb-0.5" />
                  <span className="text-[6px] font-bold text-white block">Sem Açúcar</span>
                </div>
              </div>

              <div className="bg-black/50 rounded p-1 border border-amber-500/20 text-center">
                <span className="text-[6.5px] font-extrabold text-amber-100 block">
                  Café • Almoço • Lanches • Doces
                </span>
              </div>
            </div>

            {/* Pages Edge */}
            <div className="w-2 sm:w-2.5 h-[166px] sm:h-[182px] bg-gradient-to-r from-amber-100 via-amber-50 to-amber-200 rounded-r-xs shadow-[5px_5px_12px_rgba(0,0,0,0.6)] -ml-[1px] z-0 opacity-90" />
          </div>

          <div className="absolute bottom-1 w-44 h-3 bg-black/80 rounded-full blur-md" />
        </div>
      );

    case 'mat-04': // Treinos em Casa (Blue / Teal)
      return (
        <div className="relative w-full h-56 sm:h-64 flex items-center justify-center py-2 select-none group-hover:scale-[1.03] transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-t from-sky-950/30 via-transparent to-transparent rounded-2xl pointer-events-none" />
          
          <div className="relative flex items-center justify-center">
            {/* Book Spine */}
            <div className="w-5 sm:w-6 h-44 sm:h-48 bg-gradient-to-r from-[#082f49] via-[#0369a1] to-[#0c4a6e] rounded-l-md border-y border-l border-sky-500/40 shadow-[-8px_10px_20px_rgba(0,0,0,0.8)] flex flex-col justify-between py-3 items-center text-[8px] font-black text-sky-300 -mr-[1px] z-10">
              <span className="rotate-180 [writing-mode:vertical-rl] tracking-widest text-[8px] font-bold text-sky-200">
                TREINOS RÁPIDOS EM CASA
              </span>
              <Dumbbell className="w-2.5 h-2.5 text-sky-400" />
            </div>

            {/* Front Face */}
            <div className="w-32 sm:w-36 h-44 sm:h-48 bg-gradient-to-br from-[#0284c7] via-[#0369a1] to-[#082f49] rounded-r-md border border-sky-400/40 shadow-[10px_15px_25px_rgba(0,0,0,0.7)] p-3 flex flex-col justify-between relative overflow-hidden z-20">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-sky-300/20 rounded-full blur-xl pointer-events-none" />

              <div>
                <div className="flex items-center gap-1 mb-1 text-sky-200">
                  <Timer className="w-3 h-3" />
                  <Dumbbell className="w-3 h-3" />
                  <Home className="w-3 h-3" />
                </div>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight leading-tight">
                  Treinos <br />
                  <span className="text-sky-200">Rápidos em Casa</span>
                </h4>
              </div>

              <div className="my-auto flex flex-col items-center justify-center py-1">
                <div className="w-12 h-12 rounded-full bg-sky-400/20 border border-sky-300/30 flex items-center justify-center text-sky-200 shadow-inner mb-1">
                  <Dumbbell className="w-6 h-6 text-sky-200" />
                </div>
                <span className="text-[7px] font-bold text-sky-100 text-center leading-tight">
                  3 Treinos em Circuito (A, B, C)
                </span>
              </div>

              <div className="bg-black/40 rounded p-1 border border-sky-400/20 text-center">
                <span className="text-[6.5px] font-extrabold text-sky-200 block">
                  15-20 Min • Sem Aparelhos
                </span>
              </div>
            </div>

            {/* Pages Edge */}
            <div className="w-2 sm:w-2.5 h-[166px] sm:h-[182px] bg-gradient-to-r from-slate-200 via-slate-100 to-slate-300 rounded-r-xs shadow-[5px_5px_12px_rgba(0,0,0,0.6)] -ml-[1px] z-0 opacity-90" />
          </div>

          <div className="absolute bottom-1 w-44 h-3 bg-black/80 rounded-full blur-md" />
        </div>
      );

    case 'mat-07': // Treinos para Gestantes (Pink / Purple)
      return (
        <div className="relative w-full h-56 sm:h-64 flex items-center justify-center py-2 select-none group-hover:scale-[1.03] transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-t from-pink-950/30 via-transparent to-transparent rounded-2xl pointer-events-none" />
          
          <div className="relative flex items-center justify-center">
            {/* Book Spine */}
            <div className="w-5 sm:w-6 h-44 sm:h-48 bg-gradient-to-r from-[#4a044e] via-[#86198f] to-[#581c87] rounded-l-md border-y border-l border-pink-500/40 shadow-[-8px_10px_20px_rgba(0,0,0,0.8)] flex flex-col justify-between py-3 items-center text-[8px] font-black text-pink-300 -mr-[1px] z-10">
              <span className="rotate-180 [writing-mode:vertical-rl] tracking-widest text-[8px] font-bold text-pink-200">
                TREINOS PARA GESTANTES
              </span>
              <Heart className="w-2.5 h-2.5 text-pink-400" />
            </div>

            {/* Front Face */}
            <div className="w-32 sm:w-36 h-44 sm:h-48 bg-gradient-to-br from-[#9d174d] via-[#831843] to-[#500724] rounded-r-md border border-pink-400/40 shadow-[10px_15px_25px_rgba(0,0,0,0.7)] p-3 flex flex-col justify-between relative overflow-hidden z-20">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-pink-300/20 rounded-full blur-xl pointer-events-none" />

              <div>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight leading-tight">
                  Treinos Para <br />
                  <span className="text-pink-300">Gestantes</span>
                </h4>
              </div>

              <div className="my-auto flex flex-col items-center justify-center py-1">
                <div className="w-12 h-12 rounded-full bg-pink-400/20 border border-pink-300/30 flex items-center justify-center text-pink-200 shadow-inner mb-1">
                  <Baby className="w-6 h-6 text-pink-200" />
                </div>
                <span className="text-[7px] font-bold text-pink-100 text-center leading-tight">
                  Leve, Seguro & Adaptado
                </span>
              </div>

              <div className="bg-black/40 rounded p-1 border border-pink-400/20 text-center flex items-center justify-center gap-1">
                <Heart className="w-2.5 h-2.5 text-pink-300 fill-pink-300" />
                <span className="text-[6.5px] font-extrabold text-pink-200">
                  Bem-Estar na Gravidez
                </span>
              </div>
            </div>

            {/* Pages Edge */}
            <div className="w-2 sm:w-2.5 h-[166px] sm:h-[182px] bg-gradient-to-r from-pink-100 via-pink-50 to-pink-200 rounded-r-xs shadow-[5px_5px_12px_rgba(0,0,0,0.6)] -ml-[1px] z-0 opacity-90" />
          </div>

          <div className="absolute bottom-1 w-44 h-3 bg-black/80 rounded-full blur-md" />
        </div>
      );

    case 'mat-05': // Áudio Noturno MP3 Box
      return (
        <div className="relative w-full h-56 sm:h-64 flex items-center justify-center py-2 select-none group-hover:scale-[1.03] transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-950/40 via-transparent to-transparent rounded-2xl pointer-events-none" />
          
          <div className="relative flex items-center justify-center">
            {/* Box Spine */}
            <div className="w-5 sm:w-6 h-44 sm:h-48 bg-gradient-to-r from-[#2e1065] via-[#581c87] to-[#3b0764] rounded-l-md border-y border-l border-purple-500/40 shadow-[-8px_10px_20px_rgba(0,0,0,0.8)] flex flex-col justify-between py-3 items-center text-[8px] font-black text-purple-300 -mr-[1px] z-10">
              <span className="rotate-180 [writing-mode:vertical-rl] tracking-widest text-[8px] font-bold text-purple-200">
                ÁUDIO NOTURNO MP3
              </span>
              <Headphones className="w-2.5 h-2.5 text-purple-400" />
            </div>

            {/* Front Face */}
            <div className="w-32 sm:w-36 h-44 sm:h-48 bg-gradient-to-br from-[#6b21a8] via-[#4c1d95] to-[#1e1b4b] rounded-r-md border border-purple-400/40 shadow-[10px_15px_25px_rgba(0,0,0,0.7)] p-3 flex flex-col justify-between relative overflow-hidden z-20">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-purple-300/20 rounded-full blur-xl pointer-events-none" />

              <div className="text-center">
                <span className="text-[7px] font-black text-purple-300 uppercase tracking-widest block">
                  Binaural 432Hz
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight leading-tight">
                  Áudio Noturno
                </h4>
              </div>

              {/* Glowing Headphones Graphic */}
              <div className="my-auto flex flex-col items-center justify-center py-1">
                <div className="w-14 h-14 rounded-full bg-purple-500/30 border border-purple-400/40 flex items-center justify-center text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.4)] mb-1">
                  <Headphones className="w-7 h-7 text-purple-200 animate-pulse" />
                </div>
                <div className="flex items-center gap-1 text-[7px] text-purple-200 font-bold">
                  <Moon className="w-2.5 h-2.5 text-purple-300 fill-purple-300" />
                  <span>Anti-Compulsão Noturna</span>
                </div>
              </div>

              <div className="bg-black/50 rounded p-1 border border-purple-400/20 text-center">
                <span className="text-[6.5px] font-extrabold text-purple-200 block">
                  Redução de Cortisol • 18 Min
                </span>
              </div>
            </div>

            {/* Case Edge */}
            <div className="w-2 sm:w-2.5 h-[166px] sm:h-[182px] bg-gradient-to-r from-purple-200 via-purple-100 to-purple-300 rounded-r-xs shadow-[5px_5px_12px_rgba(0,0,0,0.6)] -ml-[1px] z-0 opacity-90" />
          </div>

          <div className="absolute bottom-1 w-44 h-3 bg-black/80 rounded-full blur-md" />
        </div>
      );

    case 'mat-06': // Planilha & Diário de Bordo Binder
    default:
      return (
        <div className="relative w-full h-56 sm:h-64 flex items-center justify-center py-2 select-none group-hover:scale-[1.03] transition-transform duration-300">
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/40 via-transparent to-transparent rounded-2xl pointer-events-none" />
          
          <div className="relative flex items-center justify-center">
            {/* Spiral Ring Binder on Left */}
            <div className="w-5 sm:w-6 h-44 sm:h-48 bg-gradient-to-r from-[#022c22] to-[#044434] rounded-l-md border-y border-l border-emerald-500/40 shadow-[-8px_10px_20px_rgba(0,0,0,0.8)] flex flex-col justify-between py-2 items-center -mr-[1px] z-10">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="w-3.5 h-1.5 rounded-full bg-slate-300 border border-slate-500 shadow-sm" />
              ))}
            </div>

            {/* Front Cover */}
            <div className="w-32 sm:w-36 h-44 sm:h-48 bg-gradient-to-br from-[#064e3b] via-[#022c22] to-[#01140f] rounded-r-md border border-emerald-400/40 shadow-[10px_15px_25px_rgba(0,0,0,0.7)] p-3 flex flex-col justify-between relative overflow-hidden z-20">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-emerald-300/20 rounded-full blur-xl pointer-events-none" />

              <div>
                <span className="text-[7px] font-black text-emerald-400 uppercase tracking-widest block">
                  Checklists 25 Dias
                </span>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-tight leading-tight">
                  Diário de Bordo <br />
                  <span className="text-[#25e69e]">& Planilhas</span>
                </h4>
              </div>

              <div className="my-auto flex flex-col items-center justify-center py-1">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-[#25e69e] shadow-inner mb-1">
                  <CheckCircle2 className="w-6 h-6 text-[#25e69e]" />
                </div>
                <span className="text-[7px] font-bold text-emerald-200 text-center leading-tight">
                  Tabelas de Medidas & Checklists
                </span>
              </div>

              <div className="bg-black/40 rounded p-1 border border-emerald-500/20 text-center">
                <span className="text-[6.5px] font-extrabold text-emerald-200 block">
                  Pronto Para Imprimir ou Preencher
                </span>
              </div>
            </div>

            {/* Pages Edge */}
            <div className="w-2 sm:w-2.5 h-[166px] sm:h-[182px] bg-gradient-to-r from-slate-200 via-slate-100 to-slate-300 rounded-r-xs shadow-[5px_5px_12px_rgba(0,0,0,0.6)] -ml-[1px] z-0 opacity-90" />
          </div>

          <div className="absolute bottom-1 w-44 h-3 bg-black/80 rounded-full blur-md" />
        </div>
      );
  }
};
