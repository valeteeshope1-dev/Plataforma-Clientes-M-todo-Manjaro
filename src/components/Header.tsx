import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  User, 
  Settings, 
  Calculator, 
  Award, 
  Flame, 
  LogOut, 
  Send,
  Leaf,
  CheckCircle2,
  HelpCircle,
  Users
} from 'lucide-react';
import { PortalSettings } from '../types';

interface HeaderProps {
  settings: PortalSettings;
  userEmail: string | null;
  userName: string | null;
  isAdmin: boolean;
  downloadedCount: number;
  totalMaterials: number;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  onOpenCalculator: () => void;
  onOpenCertificate: () => void;
  onOpenEmailTemplates: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  userEmail,
  userName,
  isAdmin,
  downloadedCount,
  totalMaterials,
  onOpenLogin,
  onOpenAdmin,
  onOpenCalculator,
  onOpenCertificate,
  onOpenEmailTemplates,
  onLogout
}) => {
  const progressPercent = totalMaterials > 0 ? Math.round((downloadedCount / totalMaterials) * 100) : 0;

  return (
    <header className="sticky top-0 z-30 bg-[#080B14]/95 backdrop-blur-md border-b border-purple-500/20 text-white shadow-2xl">
      {/* Top Welcome Announcement Bar */}
      {settings.showAnnouncement && (
        <div className="bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-900 text-white text-xs py-1.5 px-4 text-center font-bold shadow-inner flex items-center justify-center gap-2 border-b border-purple-500/30">
          <span className="text-yellow-300 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> ÁREA DE MEMBROS OFICIAL:
          </span>
          <span>Seu acesso vitalício aos e-books, cardápios e super bônus está 100% liberado!</span>
          <span className="hidden md:inline-flex items-center gap-1 bg-emerald-500/30 px-2 py-0.5 rounded text-[11px] font-mono text-emerald-200 border border-emerald-400/30 ml-2">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Acesso Verificado
          </span>
        </div>
      )}

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Oficial Método Manjaro Natural 25 Dias */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <Leaf className="w-5 h-5 text-emerald-400 fill-emerald-400/30" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-lg sm:text-xl tracking-tight text-white group-hover:text-purple-300 transition-colors uppercase">
                    MÉTODO MANJARO
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] tracking-widest font-extrabold uppercase bg-purple-600/30 text-purple-300 border border-purple-500/40 px-1.5 py-0.2 rounded">
                    PORTAL DO ALUNO
                  </span>
                  <span className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Downloads Liberados
                  </span>
                </div>
              </div>
            </div>

            {/* Mobile Producer Badge (only if admin) */}
            {isAdmin && (
              <div className="flex md:hidden items-center gap-2">
                <button
                  onClick={onOpenAdmin}
                  className="p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all bg-purple-600 text-white shadow-purple-600/30"
                  title="Painel do Produtor"
                >
                  <Settings className="w-4 h-4" />
                  <span className="text-[11px]">Admin</span>
                </button>
              </div>
            )}
          </div>

          {/* User Status, Progress & Utility Action Buttons */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2 w-full md:w-auto">
            
            {/* Quick Tools Buttons */}
            <button
              onClick={onOpenCalculator}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#111628] hover:bg-purple-950/60 border border-purple-500/30 hover:border-purple-500 text-slate-200 hover:text-purple-200 transition-all shadow-sm"
              title="Calcular meta de proteína e hidratação"
            >
              <Calculator className="w-3.5 h-3.5 text-purple-400" />
              <span>Calculadora de Metas</span>
            </button>

            <button
              onClick={onOpenCertificate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#111628] hover:bg-indigo-950/60 border border-purple-500/30 hover:border-indigo-500 text-slate-200 hover:text-indigo-200 transition-all shadow-sm"
              title="Ver meu Certificado de Matrícula"
            >
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Meu Certificado</span>
            </button>

            {/* Email Templates shortcut (only if admin) */}
            {isAdmin && (
              <button
                onClick={onOpenEmailTemplates}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#111628] hover:bg-purple-900/40 border border-purple-500/30 text-slate-300 hover:text-white transition-all"
                title="Copiar Modelos de E-mail de Entrega"
              >
                <Send className="w-3.5 h-3.5 text-purple-400" />
                <span>Modelos de E-mail</span>
              </button>
            )}

            {/* User Logged In / Access Badge */}
            {userEmail ? (
              <div className="flex items-center gap-2 bg-[#111628] border border-purple-500/40 rounded-xl pl-3 pr-2 py-1 shadow-sm">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <div className="text-left">
                    <p className="text-[11px] font-bold text-purple-200 leading-tight truncate max-w-[140px] sm:max-w-[180px]">
                      {userName || userEmail}
                    </p>
                    <p className="text-[9px] text-emerald-400 leading-none font-semibold">Acesso VIP Ativo</p>
                  </div>
                </div>
                <button
                  onClick={onLogout}
                  className="text-slate-400 hover:text-rose-400 p-1 rounded hover:bg-slate-800 transition-colors ml-1"
                  title="Trocar E-mail / Sair"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-lg shadow-purple-600/40 hover:scale-105 active:scale-95"
              >
                <User className="w-3.5 h-3.5" />
                <span>Identificar Meu E-mail</span>
              </button>
            )}
          </div>
        </div>

        {/* Client Progress Bar Indicator */}
        <div className="mt-3 pt-2.5 border-t border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="font-medium text-slate-300">Seu Progresso de Downloads:</span>
            <div className="flex-1 sm:w-48 bg-slate-900 rounded-full h-2 overflow-hidden ring-1 ring-purple-500/30">
              <div 
                className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-emerald-400 h-full rounded-full transition-all duration-700"
                style={{ width: `${Math.max(progressPercent, 14)}%` }}
              />
            </div>
            <span className="font-bold text-purple-300 text-[11px]">{downloadedCount}/{totalMaterials} baixados ({progressPercent}%)</span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Acesso Vitalício Garantido
            </span>
            <span className="hidden sm:inline text-slate-600">•</span>
            <span className="hidden sm:inline text-purple-300">Suporte ao Aluno Disponível</span>
          </div>
        </div>
      </div>
    </header>
  );
};
