import React, { useState } from 'react';
import { 
  MessageCircle, 
  HelpCircle, 
  X, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  ExternalLink,
  Smartphone,
  Flame,
  Leaf
} from 'lucide-react';
import { PortalSettings } from '../types';

interface SupportButtonProps {
  settings: PortalSettings;
}

const FAQS = [
  {
    q: 'Como faço para baixar os PDFs no celular (Android ou iPhone)?',
    a: 'Basta clicar no botão roxo "Baixar" abaixo de cada material. O PDF será baixado diretamente na sua pasta de Downloads ou aberto no leitor de arquivos do seu celular. Você também pode clicar em "Ler Online" para visualizar diretamente no navegador sem ocupar espaço na memória.'
  },
  {
    q: 'O acesso ao Método Manjaro é vitalício?',
    a: 'Sim! Você tem acesso garantido e vitalício a todos os materiais, e-books, cardápios e atualizações que forem adicionadas ao portal.'
  },
  {
    q: 'Por onde devo começar a aplicar o método?',
    a: 'Recomendamos começar pelo "Guia Oficial: O Protocolo Manjaro Natural 25 Dias" (Capítulo 1 e 2) e imprimir o "Cardápio Anti-Inflamatório de 21 Dias" para iniciar o seu reset digestivo.'
  },
  {
    q: 'Como funciona o link direto por e-mail?',
    a: 'O link que você recebeu no seu e-mail já contém sua autorização exclusiva. Sempre que quiser acessar, basta clicar nele novamente ou salvar a página nos seus favoritos.'
  }
];

export const SupportButton: React.FC<SupportButtonProps> = ({ settings }) => {
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const cleanPhone = settings.supportWhatsApp ? settings.supportWhatsApp.replace(/\D/g, '') : '';
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent('Olá! Sou aluno(a) do Método Manjaro 25 Dias e gostaria de tirar uma dúvida sobre meus downloads.')}`;

  return (
    <>
      {/* Floating Action Buttons */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        
        {/* Quick FAQ Button */}
        <button
          onClick={() => setIsFaqOpen(true)}
          className="p-3 rounded-full bg-[#11162B] hover:bg-purple-950 text-slate-200 border border-purple-500/30 shadow-xl transition-transform hover:scale-105 flex items-center gap-2 text-xs font-bold"
          title="Dúvidas Frequentes"
        >
          <HelpCircle className="w-4 h-4 text-purple-400" />
          <span className="hidden sm:inline">Dúvidas Frequentes</span>
        </button>

        {/* WhatsApp Direct Help Button */}
        {settings.supportWhatsApp && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-2xl shadow-emerald-500/30 transition-transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Suporte WhatsApp</span>
          </a>
        )}

      </div>

      {/* FAQ Modal */}
      {isFaqOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="bg-[#0D1222] border border-purple-500/40 rounded-3xl w-full max-w-xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            
            <div className="p-5 bg-gradient-to-r from-purple-950 via-[#11162B] to-purple-950 border-b border-purple-500/30 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-purple-400" />
                <h3 className="font-extrabold text-base">Dúvidas Frequentes sobre os Downloads</h3>
              </div>
              <button
                onClick={() => setIsFaqOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div 
                    key={idx}
                    className="border border-purple-500/20 bg-[#080B14] rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-4 text-left font-bold text-xs sm:text-sm text-slate-200 hover:text-purple-300 flex items-center justify-between gap-3"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 shrink-0 text-purple-400" /> : <ChevronDown className="w-4 h-4 shrink-0 text-slate-500" />}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-purple-500/10">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-4 bg-[#080B14] border-t border-purple-500/20 flex items-center justify-between">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-purple-300 hover:underline flex items-center gap-1 font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Ainda tem dúvidas? Fale com a equipe
              </a>
              <button
                onClick={() => setIsFaqOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-[#141A2E] text-slate-300 hover:bg-purple-950"
              >
                Fechar
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
