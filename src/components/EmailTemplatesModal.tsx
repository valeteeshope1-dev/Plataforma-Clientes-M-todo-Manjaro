import React, { useState } from 'react';
import { X, Send, Copy, Check, MessageSquare, Mail, Sparkles, Flame, CheckCircle2 } from 'lucide-react';

interface EmailTemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  appUrl: string;
}

export const EmailTemplatesModal: React.FC<EmailTemplatesModalProps> = ({
  isOpen,
  onClose,
  appUrl
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const emailSubject = `🎉 [LIBERADO] Seus Materiais e Bônus Oficiais do Método Manjaro 25 Dias!`;
  
  const emailBodyText = `Olá, {{nome}}!

Parabéns pela sua decisão! Seu acesso aos materiais oficiais do Método Manjaro Natural 25 Dias já está liberado.

Você pode baixar agora mesmo os e-books, cardápios anti-inflamatórios, receitas de shots e todos os seus super bônus no link exclusivo abaixo:

👉 CLIQUE AQUI PARA BAIXAR SEUS MATERIAIS:
${appUrl}/?email={{email}}&name={{nome}}

O que você encontrará na sua área de membros:
✅ Guia Oficial: O Protocolo Manjaro Natural 25 Dias
✅ Cardápio Anti-Inflamatório & Saciedade 21 Dias
✅ Guia Secreto dos Shots Matinais & Bebidas Sacietógenas
✅ Planilha & Diário de Bordo de Medidas e Hábitos
✅ Áudio de Reprogramação Mental Anti-Compulsão
✅ Super Bônus: 50 Sobremesas Fit Zero Açúcar
✅ Super Bônus: Manual de Sobrevivência para Festas e Restaurantes

Seu link de acesso é vitalício. Salve esse e-mail nos seus favoritos para consultar sempre que precisar.

Qualquer dúvida, nossa equipe de suporte está à sua disposição.

Com carinho,
Equipe Método Manjaro 25 Dias`;

  const whatsappMessage = `Olá, {{nome}}! Seja muito bem-vindo(a) ao *Método Manjaro Natural 25 Dias*! 🔥

Seus e-books, cardápios e super bônus já foram liberados na sua Central de Membros.

Acesse e baixe tudo com 1 clique aqui:
👉 ${appUrl}/?email={{email}}&name={{nome}}

Bom início de protocolo e conte com a gente! 🚀`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0D1222] border border-purple-500/40 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-black/30 border border-white/20 flex items-center justify-center">
              <Send className="w-5 h-5 text-purple-200" />
            </div>
            <div>
              <h3 className="font-extrabold text-base">Modelos de Mensagem para Disparo</h3>
              <p className="text-xs text-purple-200">Copie e use no ActiveCampaign, Mailchimp, Kiwify, Hotmart ou WhatsApp</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-black/30 hover:bg-black/50 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-white">
          
          {/* Email Template */}
          <div className="bg-[#080B14] border border-purple-500/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-purple-300 font-bold text-xs">
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Modelo de E-mail de Boas-Vindas & Entrega</span>
              </div>

              <button
                onClick={() => copyToClipboard('email', `Assunto: ${emailSubject}\n\n${emailBodyText}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-md shadow-purple-600/30"
              >
                {copiedKey === 'email' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'email' ? 'Copiado!' : 'Copiar E-mail'}</span>
              </button>
            </div>

            <div className="bg-[#141A2E] p-3 rounded-xl text-xs font-mono text-slate-300 space-y-2">
              <p className="text-yellow-300 font-bold">Assunto: {emailSubject}</p>
              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed">
                {emailBodyText}
              </pre>
            </div>
          </div>

          {/* WhatsApp Template */}
          <div className="bg-[#080B14] border border-purple-500/30 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                <MessageSquare className="w-4 h-4" />
                <span>Modelo de Notificação via WhatsApp</span>
              </div>

              <button
                onClick={() => copyToClipboard('zap', whatsappMessage)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md shadow-emerald-500/30"
              >
                {copiedKey === 'zap' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'zap' ? 'Copiado!' : 'Copiar WhatsApp'}</span>
              </button>
            </div>

            <div className="bg-[#141A2E] p-3 rounded-xl text-xs font-sans text-slate-300">
              <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300 leading-relaxed">
                {whatsappMessage}
              </pre>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080B14] border-t border-purple-500/20 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs"
          >
            Concluído
          </button>
        </div>

      </div>
    </div>
  );
};
