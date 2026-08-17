import React, { useRef } from 'react';
import { X, Award, Download, CheckCircle2, ShieldCheck, Sparkles, Leaf } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  userEmail: string | null;
  userName: string | null;
  downloadedCount: number;
  totalMaterials: number;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  userEmail,
  userName,
  downloadedCount,
  totalMaterials,
  onClose
}) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const displayName = userName || userEmail || 'Aluno Oficial VIP';
  const issueDate = new Date().toLocaleDateString('pt-BR');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0D1222] border border-purple-500/40 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl">
        
        {/* Modal Header */}
        <div className="p-4 bg-gradient-to-r from-purple-900 to-indigo-950 text-white flex items-center justify-between border-b border-purple-500/30">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-300" />
            <h3 className="font-extrabold text-sm">Certificado de Acesso & Conclusão</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-black/30 hover:bg-black/50 text-white/80 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Display Area */}
        <div className="p-6 bg-[#080B14] flex justify-center">
          <div 
            ref={certificateRef}
            className="w-full bg-[#0D1326] border-4 border-double border-purple-500/40 rounded-2xl p-6 sm:p-8 text-center text-white space-y-4 relative shadow-2xl"
          >
            {/* Corner Decorative Ornaments */}
            <div className="absolute top-2 left-2 text-purple-400 text-xs">✦</div>
            <div className="absolute top-2 right-2 text-purple-400 text-xs">✦</div>
            <div className="absolute bottom-2 left-2 text-purple-400 text-xs">✦</div>
            <div className="absolute bottom-2 right-2 text-purple-400 text-xs">✦</div>

            {/* Certificate Header */}
            <div className="space-y-1">
              <div className="w-12 h-12 rounded-full bg-purple-600/20 border-2 border-purple-400 mx-auto flex items-center justify-center mb-2 shadow-lg shadow-purple-600/30">
                <Leaf className="w-6 h-6 text-emerald-400" />
              </div>
              <p className="text-[10px] uppercase tracking-widest font-black text-purple-300">
                MÉTODO MANJARO • NATURAL 25 DIAS
              </p>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-yellow-300 tracking-wide">
                CERTIFICADO DE CONCESSÃO
              </h2>
            </div>

            <p className="text-xs text-slate-300 max-w-md mx-auto pt-2">
              Certificamos que o(a) aluno(a) abaixo possui acesso vitalício e homologado a todos os manuais, cardápios, shots e ferramentas oficiais do Método Manjaro 25 Dias.
            </p>

            {/* Student Name Display */}
            <div className="py-3">
              <span className="text-lg sm:text-2xl font-black bg-gradient-to-r from-purple-200 via-white to-purple-200 bg-clip-text text-transparent underline decoration-purple-500 decoration-2 underline-offset-8">
                {displayName}
              </span>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-purple-500/20 text-xs text-slate-400">
              <div>
                <span className="block text-[10px] uppercase font-bold text-purple-400">Status de Liberação</span>
                <span className="text-emerald-400 font-bold flex items-center justify-center gap-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 100% Homologado
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-purple-400">Data de Emissão</span>
                <span className="text-slate-200 font-medium">{issueDate}</span>
              </div>
            </div>

            {/* Seal */}
            <div className="pt-3 flex items-center justify-center gap-2 text-[10px] text-purple-300/80">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Chave de Autenticidade Digital: MANJ-2026-AUTH-VIP</span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 bg-[#080B14] border-t border-purple-500/20 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            Você baixou {downloadedCount} de {totalMaterials} materiais disponíveis.
          </span>
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 uppercase tracking-wider transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Imprimir / Salvar PDF</span>
          </button>
        </div>

      </div>
    </div>
  );
};
