import React from 'react';
import { 
  Download, 
  BookOpen, 
  FileText, 
  Headphones, 
  BarChart3, 
  Flame, 
  Salad, 
  Gift, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink,
  CheckCircle2,
  Clock,
  Eye,
  ArrowRight
} from 'lucide-react';
import { MaterialItem } from '../types';

interface MaterialCardProps {
  material: MaterialItem;
  isDownloaded: boolean;
  onOpenReader: (material: MaterialItem) => void;
  onDownload: (material: MaterialItem) => void;
}

export const MaterialCard: React.FC<MaterialCardProps> = ({
  material,
  isDownloaded,
  onOpenReader,
  onDownload
}) => {
  // Select icon based on category or type
  const getIcon = () => {
    switch (material.type) {
      case 'audio':
        return <Headphones className="w-6 h-6 text-white" />;
      case 'sheet':
        return <BarChart3 className="w-6 h-6 text-white" />;
      default:
        if (material.category === 'cardapios') return <Salad className="w-6 h-6 text-white" />;
        if (material.category === 'shots') return <Flame className="w-6 h-6 text-white" />;
        if (material.isBonus) return <Gift className="w-6 h-6 text-white" />;
        return <BookOpen className="w-6 h-6 text-white" />;
    }
  };

  const getTypeBadge = () => {
    switch (material.type) {
      case 'pdf':
        return { label: 'PDF E-BOOK', bg: 'bg-purple-500/20 text-purple-200 border-purple-500/40' };
      case 'audio':
        return { label: 'ÁUDIO MP3', bg: 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-500/40' };
      case 'sheet':
        return { label: 'PLANILHA', bg: 'bg-indigo-500/20 text-indigo-200 border-indigo-500/40' };
      case 'link':
        return { label: 'LINK EXTERNO', bg: 'bg-amber-500/20 text-amber-200 border-amber-500/40' };
      default:
        return { label: 'DOCUMENTO', bg: 'bg-slate-700 text-slate-300 border-slate-600' };
    }
  };

  const typeBadge = getTypeBadge();

  return (
    <div className={`group relative bg-[#0D1222]/95 border rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-purple-600/15 hover:-translate-y-1 ${
      isDownloaded ? 'border-emerald-500/50' : 'border-purple-500/20 hover:border-purple-500/50'
    }`}>
      
      {/* Top Banner Cover Area */}
      <div className={`h-32 bg-gradient-to-r ${material.coverGradient || 'from-purple-800 to-indigo-950'} p-4 relative flex flex-col justify-between overflow-hidden`}>
        {/* Abstract Pattern overlay */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px]" />
        
        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-lg border backdrop-blur-md ${typeBadge.bg}`}>
              {typeBadge.label}
            </span>
            {material.badge && (
              <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-lg bg-yellow-400 text-slate-950 shadow-sm">
                {material.badge}
              </span>
            )}
          </div>

          {/* Downloaded Checkmark */}
          {isDownloaded && (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950/90 border border-emerald-400 text-emerald-300 text-[10px] font-bold backdrop-blur-sm">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>Salvo</span>
            </div>
          )}
        </div>

        {/* Bottom of Header */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-inner">
              {getIcon()}
            </div>
            <span className="text-white text-xs font-bold drop-shadow-sm">
              {material.pagesOrDuration}
            </span>
          </div>
          <span className="text-[11px] font-mono font-bold text-purple-200 bg-black/40 px-2 py-0.5 rounded-lg backdrop-blur-sm border border-white/10">
            {material.fileSize}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          <h3 className="font-extrabold text-base text-white group-hover:text-purple-300 transition-colors leading-snug">
            {material.title}
          </h3>
          <p className="text-xs text-purple-400 font-semibold">
            {material.subtitle}
          </p>
          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
            {material.description}
          </p>
        </div>

        {/* Tags */}
        {material.tags && material.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {material.tags.map((tag, idx) => (
              <span key={idx} className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-purple-950/60 text-purple-300 border border-purple-500/30">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-3 border-t border-purple-500/20 flex items-center gap-2">
          
          {/* Read / View Online */}
          <button
            onClick={() => onOpenReader(material)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold bg-[#141A2E] hover:bg-purple-950/80 text-slate-200 border border-purple-500/30 hover:border-purple-400 transition-all hover:text-white"
          >
            {material.type === 'audio' ? (
              <>
                <Headphones className="w-3.5 h-3.5 text-fuchsia-400" />
                <span>Ouvir Áudio</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-purple-400" />
                <span>Ler Online</span>
              </>
            )}
          </button>

          {/* Direct Download - Purple Electric Style */}
          <button
            onClick={() => onDownload(material)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md ${
              isDownloaded
                ? 'bg-purple-950 hover:bg-purple-800 text-purple-200 border border-purple-500/50'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-purple-600/30 hover:scale-[1.02] active:scale-95'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isDownloaded ? 'Baixar Novamente' : 'Baixar'}</span>
          </button>
        </div>

      </div>

      {/* Footer Info */}
      <div className="px-5 py-2.5 bg-[#080B14] border-t border-purple-500/20 flex items-center justify-between text-[10px] text-slate-400">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3 text-purple-400" />
          {material.lastUpdated}
        </span>
        <span className="font-mono text-purple-300 font-bold">
          {material.downloadCount.toLocaleString()} downloads
        </span>
      </div>

    </div>
  );
};
