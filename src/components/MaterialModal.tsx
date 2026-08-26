import React, { useState, useRef } from 'react';
import { 
  X, 
  Download, 
  BookOpen, 
  Play, 
  Pause, 
  Volume2, 
  CheckCircle2, 
  Sparkles, 
  ChevronRight, 
  Share2,
  Copy,
  Check,
  ShieldCheck,
  Headphones,
  Printer
} from 'lucide-react';
import { MaterialItem } from '../types';

interface MaterialModalProps {
  material: MaterialItem | null;
  userEmail: string | null;
  userName: string | null;
  onClose: () => void;
  onDownload: (material: MaterialItem) => void;
}

export const MaterialModal: React.FC<MaterialModalProps> = ({
  material,
  userEmail,
  userName,
  onClose,
  onDownload
}) => {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  if (!material) return null;

  const chapters = material.chapters || [];
  const currentChapter = chapters[activeChapterIndex] || {
    title: material.title,
    content: material.description
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioRef.current.play().catch(e => console.log('Audio playback error:', e));
      setIsPlayingAudio(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const total = audioRef.current.duration || 1;
    setAudioProgress((current / total) * 100);
  };

  const handleCopyText = () => {
    const fullText = `${material.title}\n\n${currentChapter.title}\n\n${currentChapter.content}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0D1222] border border-purple-500/40 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className={`p-5 bg-gradient-to-r ${material.coverGradient || 'from-emerald-950 via-[#0b3b33] to-[#080B14]'} text-white relative`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              {material.imageUrl && (
                <div className="hidden sm:block w-16 h-20 shrink-0 rounded-lg overflow-hidden border border-white/20 shadow-lg bg-black/40">
                  <img
                    src={material.imageUrl}
                    alt={material.title}
                    className="w-full h-full object-contain p-1"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-lg bg-black/40 border border-white/20">
                    {material.type.toUpperCase()} • {material.pagesOrDuration}
                  </span>
                  {material.badge && (
                    <span className="text-[10px] uppercase font-black px-2.5 py-0.5 rounded-lg bg-emerald-400 text-slate-950">
                      {material.badge}
                    </span>
                  )}
                </div>
                <h2 className="text-lg sm:text-xl font-black leading-tight text-white">
                  {material.title}
                </h2>
                <p className="text-xs text-emerald-200 font-medium line-clamp-1">
                  {material.subtitle}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-black/40 hover:bg-black/70 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Student Watermark Bar */}
          <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/80">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Acesso exclusivo para: <strong className="text-emerald-200">{userName || userEmail || 'Membro VIP Evolua Fit'}</strong>
            </span>
            <span className="font-mono text-[10px] bg-black/30 px-2 py-0.5 rounded text-emerald-200 font-bold">
              Tamanho: {material.fileSize}
            </span>
          </div>
        </div>

        {/* Audio Player if Material is Audio */}
        {material.type === 'audio' && (
          <div className="p-4 bg-[#11162B] border-b border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <audio
              ref={audioRef}
              src={material.audioUrl || 'https://actions.google.com/sounds/v1/ambiences/calm_water.ogg'}
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlayingAudio(false)}
            />
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={toggleAudio}
                className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-purple-600/40 transition-transform active:scale-95"
              >
                {isPlayingAudio ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
              </button>
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Headphones className="w-3.5 h-3.5 text-purple-400" />
                  Player de Áudio Integrado
                </p>
                <p className="text-[11px] text-purple-300">
                  {isPlayingAudio ? 'Tocando áudio de reprogramação...' : 'Clique para ouvir agora'}
                </p>
              </div>
            </div>

            {/* Audio Progress Bar */}
            <div className="w-full sm:flex-1 max-w-md bg-slate-800 rounded-full h-2 overflow-hidden ring-1 ring-purple-500/30">
              <div
                className="bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-300 h-full rounded-full transition-all duration-300"
                style={{ width: `${audioProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Main Body with Sidebar Chapters & Reading Pane */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Chapter Selector Sidebar (if multi-chapter) */}
          {chapters.length > 1 && (
            <div className="md:col-span-4 bg-[#080B14] border-b md:border-b-0 md:border-r border-purple-500/20 p-4 overflow-y-auto max-h-48 md:max-h-none space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-purple-400 px-2">
                Capítulos & Módulos ({chapters.length})
              </p>
              <div className="space-y-1">
                {chapters.map((ch, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveChapterIndex(idx)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                      activeChapterIndex === idx
                        ? 'bg-purple-600/30 text-purple-200 border border-purple-500/60 font-bold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-purple-950/30'
                    }`}
                  >
                    <span className="truncate">{idx + 1}. {ch.title}</span>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60 text-purple-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Reading Content Pane */}
          <div className={`${chapters.length > 1 ? 'md:col-span-8' : 'col-span-12'} p-6 overflow-y-auto max-h-[50vh] md:max-h-[60vh] space-y-6 text-slate-200 bg-[#0D1222]/80`}>
            
            <div className="flex items-center justify-between pb-3 border-b border-purple-500/20">
              <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-400" />
                {currentChapter.title}
              </h3>

              <button
                onClick={handleCopyText}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold bg-[#141A2E] hover:bg-purple-950 text-slate-300 border border-purple-500/30 transition-colors"
                title="Copiar texto para anotações"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-purple-400" />
                    <span>Copiar Trecho</span>
                  </>
                )}
              </button>
            </div>

            {/* Formatted Content Paragraphs */}
            <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300 font-sans">
              {currentChapter.content.split('\n').map((paragraph, pIdx) => {
                if (!paragraph.trim()) return <br key={pIdx} />;
                
                if (paragraph.startsWith('-') || paragraph.startsWith('•') || /^\d+\./.test(paragraph)) {
                  return (
                    <div key={pIdx} className="flex items-start gap-2 pl-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                      <span>{paragraph.replace(/^[-•]\s*/, '')}</span>
                    </div>
                  );
                }

                if (paragraph.includes(':') && paragraph.length < 50) {
                  return (
                    <p key={pIdx} className="font-bold text-purple-300 pt-2">
                      {paragraph}
                    </p>
                  );
                }

                return (
                  <p key={pIdx} className="text-slate-300">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Bottom Tip Callout */}
            <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-4 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-200">
                <strong className="text-white block pb-0.5">Dica de Aplicação do Protocolo Evolua Fit:</strong>
                Salve este documento no seu celular para consultar durante as compras e no preparo dos pratos diários.
              </div>
            </div>

          </div>

        </div>

        {/* Modal Footer with Download Action */}
        <div className="p-4 bg-[#080B14] border-t border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Documento Oficial Certificado • Evolua Fit Protocolo Natural</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold bg-[#141A2E] hover:bg-slate-800 text-slate-300 border border-white/10 transition-colors"
            >
              Fechar Leitor
            </button>

            <button
              onClick={() => onDownload(material)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/30 transition-all hover:scale-105"
            >
              <Download className="w-4 h-4" />
              <span>Baixar Arquivo Completo</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
