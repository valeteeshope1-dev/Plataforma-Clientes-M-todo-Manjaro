import React, { useState } from 'react';
import { 
  BookOpen, 
  Download, 
  Search, 
  CheckCircle2, 
  Eye, 
  Headphones, 
  BarChart3, 
  Flame, 
  Salad, 
  Gift, 
  Sparkles, 
  FileText,
  FileSpreadsheet,
  ArrowDownToLine,
  Play
} from 'lucide-react';
import { MaterialItem, MaterialCategory } from '../types';
import { Book3DCover } from './Book3DCover';

interface DarkMaterialsSectionProps {
  materials: MaterialItem[];
  downloadedItems: string[];
  selectedCategory: MaterialCategory;
  onSelectCategory: (category: MaterialCategory) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onOpenReader: (material: MaterialItem) => void;
  onDownload: (material: MaterialItem) => void;
}

export const DarkMaterialsSection: React.FC<DarkMaterialsSectionProps> = ({
  materials,
  downloadedItems,
  selectedCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  onOpenReader,
  onDownload
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const categories: { id: MaterialCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'todos', label: 'Todos os Materiais', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'protocolo', label: 'Guia Oficial 20D', icon: <Flame className="w-3.5 h-3.5" /> },
    { id: 'cardapios', label: 'Cardápios & Receitas', icon: <Salad className="w-3.5 h-3.5" /> },
    { id: 'shots', label: 'Shots & Bebidas', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'planilhas', label: 'Planilhas & Diário', icon: <BarChart3 className="w-3.5 h-3.5" /> },
    { id: 'audios', label: 'Áudios Anti-Compulsão', icon: <Headphones className="w-3.5 h-3.5" /> },
    { id: 'bonus', label: 'Super Bônus', icon: <Gift className="w-3.5 h-3.5" /> }
  ];

  const filteredMaterials = materials.filter(item => {
    const matchesCategory = selectedCategory === 'todos' || item.category === selectedCategory;
    const matchesSearch = !searchTerm.trim() || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  // Helper for pill badge styling based on accent color
  const getBadgeStyle = (accentColor?: string) => {
    switch (accentColor) {
      case 'amber':
        return 'bg-[#78350f]/80 text-[#fde68a] border-[#b45309]/50';
      case 'blue':
        return 'bg-[#0369a1]/80 text-[#bae6fd] border-[#0284c7]/50';
      case 'purple':
        return 'bg-[#581c87]/80 text-[#f5d0fe] border-[#7e22ce]/50';
      case 'rose':
        return 'bg-[#831843]/80 text-[#fbcfe8] border-[#9d174d]/50';
      case 'emerald':
      default:
        return 'bg-[#064e3b]/80 text-[#a7f3d0] border-[#059669]/50';
    }
  };

  // Helper for ribbon/slogan styling
  const getRibbonStyle = (accentColor?: string) => {
    switch (accentColor) {
      case 'amber':
        return 'bg-gradient-to-r from-[#9a3412] to-[#c2410c] text-white border-amber-500/30';
      case 'blue':
        return 'bg-gradient-to-r from-[#0369a1] to-[#0284c7] text-white border-sky-500/30';
      case 'purple':
        return 'bg-gradient-to-r from-[#6b21a8] to-[#9333ea] text-white border-purple-500/30';
      case 'rose':
        return 'bg-gradient-to-r from-[#be185d] to-[#db2777] text-white border-pink-500/30';
      case 'emerald':
      default:
        return 'bg-gradient-to-r from-[#047857] to-[#059669] text-white border-emerald-500/30';
    }
  };

  // Helper for card border and background
  const getCardThemeStyle = (accentColor?: string) => {
    switch (accentColor) {
      case 'amber':
        return 'border-[#451a03] hover:border-[#b45309] bg-[#120701]';
      case 'blue':
        return 'border-[#082f49] hover:border-[#0284c7] bg-[#02131f]';
      case 'purple':
        return 'border-[#3b0764] hover:border-[#9333ea] bg-[#120320]';
      case 'rose':
        return 'border-[#500724] hover:border-[#db2777] bg-[#17030c]';
      case 'emerald':
      default:
        return 'border-[#093527] hover:border-[#10b981] bg-[#021812]';
    }
  };

  return (
    <section className="bg-[#03140f] border border-[#0b3327] rounded-3xl p-5 sm:p-7 lg:p-8 shadow-2xl space-y-6 text-slate-100">
      
      {/* Header with Search and Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#0b3327] pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#25e69e] animate-pulse" />
            <span className="text-[11px] font-black text-[#25e69e] uppercase tracking-wider">
              BIBLIOTECA OFICIAL DO ALUNO
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Seus Materiais Comprados & Liberados
          </h2>
          <p className="text-xs sm:text-sm text-emerald-200/70 mt-0.5">
            Clique no card para abrir o leitor online ou fazer o download em PDF diretamente no seu aparelho.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-emerald-400/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar receitas, treinos, shots..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#06241a] border border-[#0e4837] rounded-2xl text-xs text-white placeholder-emerald-400/40 focus:outline-none focus:ring-2 focus:ring-[#25e69e]/40 focus:border-[#25e69e] transition-all font-medium"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = cat.id === 'todos' 
            ? materials.length 
            : materials.filter(m => m.category === cat.id).length;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-[#25e69e] text-[#031d15] shadow-lg shadow-emerald-500/20 font-black scale-105'
                  : 'bg-[#06241a] text-emerald-200/80 hover:bg-[#0c372b] hover:text-white border border-[#0d3b2d]'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                isSelected ? 'bg-[#031d15]/30 text-[#031d15]' : 'bg-[#03140f] text-emerald-300'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid of Materials - Matching img11.png Showcase */}
      {filteredMaterials.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 sm:gap-6 items-start">
          {filteredMaterials.map((material) => {
            const isDownloaded = downloadedItems.includes(material.id);

            // If material has a full 3D illustrated card image (provided by user)
            if (material.imageUrl) {
              return (
                <div 
                  key={material.id}
                  className="rounded-[24px] border border-[#0d3b2d] bg-[#021812] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-950/70 hover:border-emerald-500/60 hover:-translate-y-1 group"
                >
                  {/* Full High-Resolution 3D Product Image Container */}
                  <div 
                    onClick={() => onOpenReader(material)}
                    className="relative w-full aspect-[3/3.8] overflow-hidden cursor-pointer bg-[#021812] select-none"
                    title={`Clique para abrir e visualizar ${material.title}`}
                  >
                    <img 
                      src={material.imageUrl} 
                      alt={material.title} 
                      className="w-full h-full object-cover object-top block transition-transform duration-300 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />

                    {/* Downloaded pill badge */}
                    {isDownloaded && (
                      <span className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-black px-2.5 py-1 rounded-full bg-[#25e69e] text-[#031d15] shadow-lg z-10 border border-[#031d15]/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Salvo
                      </span>
                    )}

                    {/* Hover Overlay Hint for Direct Click */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 pointer-events-none z-10">
                      <span className="px-4 py-2 rounded-xl bg-white text-slate-950 font-black text-xs shadow-2xl flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                        {material.type === 'audio' ? (
                          <>
                            <Headphones className="w-4 h-4 text-purple-600" />
                            Ouvir Áudio
                          </>
                        ) : (
                          <>
                            <Eye className="w-4 h-4 text-emerald-600" />
                            Visualizar / Ler
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Clean Action Buttons Bar Flush Directly Below Image */}
                  <div className="p-3 bg-[#031711] border-t border-[#0d3b2d] grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onOpenReader(material)}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-[11px] sm:text-xs font-bold bg-[#082b20] hover:bg-[#0e4433] text-emerald-200 border border-[#12533e] transition-all hover:scale-[1.02] active:scale-95"
                    >
                      {material.type === 'audio' ? (
                        <>
                          <Headphones className="w-3.5 h-3.5 text-[#25e69e]" />
                          <span>Ouvir</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#25e69e]" />
                          <span>Ler Online</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => onDownload(material)}
                      className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-[11px] sm:text-xs font-black uppercase tracking-tight transition-all ${
                        isDownloaded
                          ? 'bg-[#093d2c] hover:bg-[#0f543e] text-emerald-300 border border-[#16634a]'
                          : 'bg-[#25e69e] hover:bg-[#1fd490] text-[#021812] shadow-md shadow-emerald-500/20 hover:scale-[1.02] active:scale-95'
                      }`}
                    >
                      <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span className="truncate">{isDownloaded ? 'Salvo' : 'Baixar'}</span>
                    </button>
                  </div>
                </div>
              );
            }

            // Fallback for custom materials without imageUrl
            return (
              <div 
                key={material.id}
                onMouseEnter={() => setHoveredId(material.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`rounded-[26px] border p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-black/70 group relative overflow-hidden ${getCardThemeStyle(material.accentColor)}`}
              >
                {/* Top Badge Pill */}
                <div className="flex items-center justify-between gap-2 mb-2 z-10">
                  <div className="flex-1 text-center">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-xs ${getBadgeStyle(material.accentColor)}`}>
                      {material.badgeLabel || material.badge || 'MATERIAL LIBERADO'}
                    </span>
                  </div>

                  {isDownloaded && (
                    <span className="absolute top-4 right-4 flex items-center gap-1 text-[9px] font-black px-2 py-0.5 rounded-full bg-[#25e69e] text-[#031d15] shadow-xs">
                      <CheckCircle2 className="w-3 h-3" />
                      Salvo
                    </span>
                  )}
                </div>

                {/* Card Title */}
                <div className="text-center mb-2 z-10 min-h-[44px] flex items-center justify-center">
                  <h3 className="text-sm sm:text-base font-black text-white uppercase tracking-tight group-hover:text-[#25e69e] transition-colors leading-tight">
                    {material.title}
                  </h3>
                </div>

                {/* Slogan Banner */}
                {material.sloganBanner && (
                  <div className="text-center mb-2 z-10">
                    <div className={`px-2.5 py-1 rounded-xl text-[9px] font-black uppercase tracking-wide border shadow-inner inline-block w-full truncate ${getRibbonStyle(material.accentColor)}`}>
                      {material.sloganBanner}
                    </div>
                  </div>
                )}

                {/* 3D Mockup Book Cover Stage */}
                <div 
                  onClick={() => onOpenReader(material)}
                  className="cursor-pointer my-1 relative"
                  title="Clique para ler online e visualizar o material completo"
                >
                  <Book3DCover material={material} />

                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center gap-2 pointer-events-none">
                    <span className="px-3.5 py-2 rounded-xl bg-white text-black font-black text-xs shadow-xl flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-3.5 h-3.5" />
                      Visualizar
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 my-3 z-10">
                  <button
                    onClick={() => onOpenReader(material)}
                    className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] font-bold bg-[#082b20] hover:bg-[#0e4433] text-emerald-200 border border-[#12533e] transition-all hover:scale-[1.02] active:scale-95"
                  >
                    {material.type === 'audio' ? (
                      <>
                        <Headphones className="w-3 h-3 text-[#25e69e]" />
                        <span>Ouvir</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3 h-3 text-[#25e69e]" />
                        <span>Ler Online</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => onDownload(material)}
                    className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] font-black uppercase tracking-tight transition-all ${
                      isDownloaded
                        ? 'bg-[#093d2c] hover:bg-[#0f543e] text-emerald-300 border border-[#16634a]'
                        : 'bg-[#25e69e] hover:bg-[#1fd490] text-[#021812] shadow-md shadow-emerald-500/20 hover:scale-[1.02] active:scale-95'
                    }`}
                  >
                    <Download className="w-3 h-3 stroke-[2.5]" />
                    <span className="truncate">
                      {isDownloaded ? 'Salvo' : 'Baixar'}
                    </span>
                  </button>
                </div>

                {/* Bottom Footer Info Bar */}
                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] sm:text-[11px] font-extrabold text-slate-300 z-10">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    {material.type === 'audio' ? (
                      <>
                        <Headphones className="w-3.5 h-3.5 text-purple-400" />
                        <span>ÁUDIO MP3</span>
                      </>
                    ) : material.type === 'sheet' ? (
                      <>
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                        <span>PLANILHA</span>
                      </>
                    ) : (
                      <>
                        <FileText className="w-3.5 h-3.5 text-rose-400" />
                        <span>E-BOOK PDF</span>
                      </>
                    )}
                  </div>

                  <div className="text-slate-300 uppercase font-bold tracking-tight">
                    {material.pagesOrDuration}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-[#06241a] rounded-3xl border border-[#0d3b2d]">
          <BookOpen className="w-12 h-12 text-emerald-400/40 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white">Nenhum material encontrado</h3>
          <p className="text-xs text-emerald-300/60 mt-1">Tente buscar por outro termo ou selecione "Todos os Materiais".</p>
        </div>
      )}

    </section>
  );
};
