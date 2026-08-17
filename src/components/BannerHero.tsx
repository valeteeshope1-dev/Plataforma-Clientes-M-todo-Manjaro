import React from 'react';
import { 
  Sparkles, 
  Download, 
  Search, 
  CheckCircle2, 
  Flame, 
  Salad, 
  BookOpen, 
  Gift, 
  Headphones, 
  BarChart3, 
  ArrowRight,
  ShieldCheck,
  Zap,
  PlayCircle,
  MessageCircle,
  HelpCircle,
  Clock,
  Compass,
  FileCheck
} from 'lucide-react';
import { MaterialCategory, PortalSettings } from '../types';

interface BannerHeroProps {
  settings: PortalSettings;
  userEmail: string | null;
  userName: string | null;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  selectedCategory: MaterialCategory;
  onSelectCategory: (cat: MaterialCategory) => void;
  categoryCounts: Record<MaterialCategory, number>;
  onDownloadAllPdf: () => void;
  onScrollToMaterials: () => void;
}

export const BannerHero: React.FC<BannerHeroProps> = ({
  settings,
  userEmail,
  userName,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  categoryCounts,
  onDownloadAllPdf,
  onScrollToMaterials
}) => {
  const categories: { id: MaterialCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'todos', label: 'Todos os Materiais', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'protocolo', label: '1. Guia Oficial 25 Dias', icon: <Compass className="w-4 h-4" /> },
    { id: 'cardapios', label: '2. Cardápios & Receitas', icon: <Salad className="w-4 h-4" /> },
    { id: 'shots', label: '3. Shots & Bebidas', icon: <Flame className="w-4 h-4" /> },
    { id: 'planilhas', label: '4. Planilha & Diário', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'audios', label: '5. Áudio Anti-Compulsão', icon: <Headphones className="w-4 h-4" /> },
    { id: 'bonus', label: '6. Super Bônus Exclusivos', icon: <Gift className="w-4 h-4" /> },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0D1222] via-[#080B14] to-[#080B14] border-b border-purple-500/20 pt-8 pb-10">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-purple-600/15 via-indigo-600/5 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute -top-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* Welcome Banner Card */}
        <div className="relative rounded-3xl overflow-hidden border border-purple-500/40 bg-gradient-to-r from-[#12182e] via-[#101528] to-[#171433] shadow-2xl p-6 sm:p-10">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Left Column: Personalized Greeting & Instructions */}
            <div className="space-y-4 max-w-2xl text-center lg:text-left">
              
              {/* Badge: Approved Access */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>PARABÉNS! SEU ACESSO ESTÁ LIBERADO E ATIVO</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-2xl sm:text-4xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                Olá, <span className="bg-gradient-to-r from-purple-300 via-fuchsia-200 to-yellow-200 bg-clip-text text-transparent">{userName || 'Aluno(a) VIP'}</span>! <br />
                Seja muito bem-vindo(a) ao <br className="hidden sm:inline" />
                <span className="text-purple-400">Método Manjaro Natural 25 Dias</span>
              </h1>

              {/* Subheadline / Orientation */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                Esta é a sua <strong className="text-white">Central Oficial de Alunos</strong>. Aqui você tem acesso vitalício a todos os e-books em PDF, cardápios anti-inflamatórios, receitas de shots matinais, planilhas e super bônus. Você pode ler online ou baixar direto para o seu celular ou computador.
              </p>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={onScrollToMaterials}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-purple-600/40 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Acessar Meus Downloads Agora</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Guarantee Pill */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-[11px] text-slate-400">
                <span className="flex items-center gap-1 text-purple-300 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Compatível com iPhone, Android e PC
                </span>
                <span className="flex items-center gap-1 text-purple-300 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Downloads Ilimitados & Vitalícios
                </span>
              </div>

            </div>

            {/* Right Column: "Como Começar" (4 Steps Visual Card) */}
            <div className="w-full lg:w-96 bg-[#080B14]/90 border border-purple-500/30 rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-yellow-300" />
                  <h3 className="font-extrabold text-sm text-white">Passo a Passo Inicial</h3>
                </div>
                <span className="text-[10px] uppercase font-bold text-purple-300 bg-purple-950 px-2 py-0.5 rounded border border-purple-500/30">
                  Guia Rápido
                </span>
              </div>

              <div className="space-y-3">
                
                {/* Step 1 */}
                <div 
                  onClick={onScrollToMaterials}
                  className="flex items-start gap-3 p-2.5 rounded-xl bg-[#12182b] hover:bg-purple-950/40 border border-purple-500/20 cursor-pointer transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white">Baixe o Guia Oficial 25 Dias</h4>
                    <p className="text-[11px] text-slate-400">Entenda as 3 fases do reset metabólico e da saciedade.</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div 
                  onClick={onScrollToMaterials}
                  className="flex items-start gap-3 p-2.5 rounded-xl bg-[#12182b] hover:bg-purple-950/40 border border-purple-500/20 cursor-pointer transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white">Imprima o Cardápio de 21 Dias</h4>
                    <p className="text-[11px] text-slate-400">Tenha em mãos as refeições práticas para o café, almoço e jantar.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div 
                  onClick={onScrollToMaterials}
                  className="flex items-start gap-3 p-2.5 rounded-xl bg-[#12182b] hover:bg-purple-950/40 border border-purple-500/20 cursor-pointer transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-fuchsia-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white">Escolha o seu Shot Matinal</h4>
                    <p className="text-[11px] text-slate-400">Ative seu efeito térmico logo pela manhã em jejum.</p>
                  </div>
                </div>

                {/* Step 4 */}
                <div 
                  onClick={onScrollToMaterials}
                  className="flex items-start gap-3 p-2.5 rounded-xl bg-[#12182b] hover:bg-purple-950/40 border border-purple-500/20 cursor-pointer transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  <div>
                    <h4 className="text-xs font-bold text-white">Ouça o Áudio Anti-Compulsão</h4>
                    <p className="text-[11px] text-slate-400">Reprograme sua mente à noite para eliminar o apetite emocional.</p>
                  </div>
                </div>

              </div>

              <div className="pt-1 text-center">
                <button
                  onClick={onScrollToMaterials}
                  className="text-xs font-bold text-purple-300 hover:text-purple-200 underline inline-flex items-center gap-1"
                >
                  Ver todos os 8 arquivos liberados abaixo ↓
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Search & Category Filter Navigation */}
        <div id="materiais-section" className="space-y-4 pt-2">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <FileCheck className="w-6 h-6 text-purple-400" />
                Seus Materiais de Download Liberados
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Clique em <strong className="text-purple-300">"Baixar"</strong> para salvar o arquivo no seu aparelho ou em <strong className="text-purple-300">"Ler Online"</strong> para abrir diretamente aqui.
              </p>
            </div>

            {/* Realtime Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por e-book, cardápio, receita..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-[#0D1222] border border-purple-500/30 rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all shadow-inner"
              />
              {searchTerm && (
                <button
                  onClick={() => onSearchChange('')}
                  className="text-xs text-slate-400 hover:text-white absolute right-3 top-1/2 -translate-y-1/2"
                >
                  Limpar
                </button>
              )}
            </div>

          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {categories.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              const isActive = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap shadow-sm ${
                    isActive
                      ? 'bg-purple-600 text-white shadow-purple-600/30 border border-purple-400 scale-[1.02]'
                      : 'bg-[#0D1222] hover:bg-[#141A2E] text-slate-300 hover:text-white border border-purple-500/20'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                    isActive ? 'bg-black/30 text-white' : 'bg-slate-800 text-purple-300'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

        </div>

      </div>

    </section>
  );
};
