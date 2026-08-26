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
  ShieldCheck,
  FileText,
  Clock,
  ArrowRight,
  Filter
} from 'lucide-react';
import { MaterialItem, MaterialCategory } from '../types';

interface MaterialsSectionProps {
  materials: MaterialItem[];
  downloadedItems: string[];
  selectedCategory: MaterialCategory;
  onSelectCategory: (category: MaterialCategory) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onOpenReader: (material: MaterialItem) => void;
  onDownload: (material: MaterialItem) => void;
}

export const MaterialsSection: React.FC<MaterialsSectionProps> = ({
  materials,
  downloadedItems,
  selectedCategory,
  onSelectCategory,
  searchTerm,
  onSearchChange,
  onOpenReader,
  onDownload
}) => {
  const categories: { id: MaterialCategory; label: string; icon: React.ReactNode }[] = [
    { id: 'todos', label: 'Todos os Materiais', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'protocolo', label: 'Guia Oficial 25D', icon: <Flame className="w-3.5 h-3.5" /> },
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

  return (
    <section className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-100 shadow-sm space-y-6">
      
      {/* Section Header & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-[11px] font-extrabold text-cyan-600 uppercase tracking-wider">
              ÁREA EXCLUSIVA DO CLIENTE
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
            Seus Materiais Comprados & Liberados
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Clique no material para ler online ou baixar direto para seu aparelho. Acesso vitalício e ilimitado.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por receita, shot ou guia..."
            className="w-full pl-9.5 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500 transition-all font-medium"
          />
        </div>
      </div>

      {/* Category Pills Bar */}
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
              className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-sm scale-[1.02]'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-100'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                isSelected ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Materials Cards Grid */}
      {filteredMaterials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMaterials.map((material) => {
            const isDownloaded = downloadedItems.includes(material.id);

            return (
              <div 
                key={material.id}
                className="bg-[#FAFCFF] border border-slate-100 hover:border-cyan-400/50 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/10 group"
              >
                {/* Card Top / Visual Banner */}
                <div className={`h-28 bg-gradient-to-r ${material.coverGradient || 'from-cyan-600 to-blue-700'} p-4 relative flex flex-col justify-between overflow-hidden text-white`}>
                  <div className="flex items-center justify-between relative z-10">
                    <span className="text-[10px] uppercase font-black px-2.5 py-0.8 rounded-lg bg-black/30 backdrop-blur-md border border-white/20 tracking-wider">
                      {material.type === 'audio' ? 'Áudio MP3' : material.type === 'sheet' ? 'Planilha' : 'E-Book PDF'}
                    </span>

                    {isDownloaded ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white shadow-xs">
                        <CheckCircle2 className="w-3 h-3" />
                        Salvo
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-xs">
                        Liberado
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-xs font-bold text-white/90">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-white/80" />
                      {material.pagesOrDuration}
                    </span>
                    <span className="font-mono text-[11px] bg-black/20 px-2 py-0.5 rounded-md">
                      {material.fileSize}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-cyan-600 transition-colors leading-snug">
                      {material.title}
                    </h3>
                    <p className="text-xs text-cyan-700 font-semibold">
                      {material.subtitle}
                    </p>
                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                      {material.description}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                    
                    {/* Read Online Button */}
                    <button
                      onClick={() => onOpenReader(material)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-all hover:border-slate-300 shadow-2xs"
                    >
                      {material.type === 'audio' ? (
                        <>
                          <Headphones className="w-3.5 h-3.5 text-cyan-600" />
                          <span>Ouvir</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-cyan-600" />
                          <span>Ler Online</span>
                        </>
                      )}
                    </button>

                    {/* Download Button */}
                    <button
                      onClick={() => onDownload(material)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all shadow-sm ${
                        isDownloaded
                          ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                          : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/25 active:scale-95'
                      }`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isDownloaded ? 'Baixar Novamente' : 'Baixar PDF'}</span>
                    </button>

                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-10 text-center max-w-md mx-auto space-y-3">
          <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
          <h4 className="text-sm font-bold text-slate-800">Nenhum material encontrado</h4>
          <p className="text-xs text-slate-500">
            Não encontramos nenhum item com o termo pesquisado. Clique abaixo para ver todos.
          </p>
          <button
            onClick={() => { onSearchChange(''); onSelectCategory('todos'); }}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800"
          >
            Limpar Filtros
          </button>
        </div>
      )}

    </section>
  );
};
