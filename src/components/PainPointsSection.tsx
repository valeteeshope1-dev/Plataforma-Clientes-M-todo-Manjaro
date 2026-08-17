import React from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Flame, 
  Droplets, 
  Clock, 
  Smartphone, 
  FolderDown, 
  ShieldCheck, 
  ArrowRight,
  HelpCircle,
  Headphones,
  BookOpen
} from 'lucide-react';

interface PainPointsSectionProps {
  onExploreMaterials: () => void;
}

export const PainPointsSection: React.FC<PainPointsSectionProps> = ({ onExploreMaterials }) => {
  const pillars = [
    {
      step: '01',
      title: 'Consistência no Shot Matinal',
      desc: 'Tome seu shot logo ao acordar em jejum para modular os hormônios da fome e preparar o trato digestivo para o dia.',
      badge: 'Fase 1: Desinflamar'
    },
    {
      step: '02',
      title: 'Proteína e Hidratação Ajustadas',
      desc: 'Use nossa Calculadora de Metas no topo da página para saber a quantidade exata de água e proteína para o seu peso.',
      badge: 'Fase 2: Saciedade Natural'
    },
    {
      step: '03',
      title: 'Siga o Cardápio de 21 Dias Sem Neura',
      desc: 'As receitas foram pensadas com ingredientes fáceis e acessíveis encontrados em qualquer feira ou supermercado.',
      badge: 'Fase 3: Queima Contínua'
    },
    {
      step: '04',
      title: 'Áudio Anti-Compulsão Noturno',
      desc: 'Coloque seus fones ao deitar para desligar os picos de cortisol e a vontade incontrolável de comer doces à noite.',
      badge: 'Hábito Noturno'
    }
  ];

  const deviceTips = [
    {
      icon: <Smartphone className="w-5 h-5 text-purple-400" />,
      title: 'Como usar no Celular (iPhone ou Android)',
      desc: 'Ao clicar em "Baixar", o arquivo ficará na sua pasta "Arquivos" (iPhone) ou "Downloads" (Android). Se preferir não ocupar memória, basta clicar em "Ler Online" para acessar diretamente no navegador.'
    },
    {
      icon: <FolderDown className="w-5 h-5 text-indigo-400" />,
      title: 'Como salvar no Computador ou Imprimir',
      desc: 'No computador, você pode salvar os PDFs em uma pasta na sua Área de Trabalho ou imprimir o Cardápio e colocar na porta da geladeira para facilitar seu dia a dia.'
    },
    {
      icon: <Clock className="w-5 h-5 text-emerald-400" />,
      title: 'Acesso Vitalício & Ilimitado',
      desc: 'Você pode retornar a esta página quando quiser pelo link do seu e-mail. Todos os seus bônus, novas receitas e atualizações ficam sempre disponíveis aqui sem nenhum custo extra.'
    }
  ];

  return (
    <section className="py-12 bg-gradient-to-b from-[#080B14] via-[#0D1222] to-[#080B14] border-t border-purple-500/20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section 1: Success Pillars for 25 Days */}
        <div className="space-y-6">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>ROTEIRO DE SUCESSO DO ALUNO</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Como Obter o Máximo do Método nos Próximos 25 Dias
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Siga estes 4 passos simples para ativar a saciedade natural e acelerar sua transformação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((item, idx) => (
              <div 
                key={idx}
                className="bg-[#080B14]/90 border border-purple-500/20 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between hover:border-purple-500/50 transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-purple-500/40 group-hover:text-purple-400 transition-colors font-mono">
                      {item.step}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-purple-300 bg-purple-950 px-2 py-0.5 rounded border border-purple-500/30">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm text-white group-hover:text-purple-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-2 border-t border-purple-500/10 flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Método Comprovado</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: How to Use the Portal and Download Files */}
        <div className="bg-[#080B14] border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-600/30 border border-purple-400/40 flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <h3 className="text-lg font-black text-white">Instruções de Uso da Plataforma</h3>
              <p className="text-xs text-slate-400">Tudo o que você precisa saber para baixar e acessar seus materiais com facilidade.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deviceTips.map((tip, idx) => (
              <div key={idx} className="bg-[#12182b] border border-purple-500/20 rounded-2xl p-5 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-black/40 flex items-center justify-center border border-white/10">
                  {tip.icon}
                </div>
                <h4 className="text-sm font-bold text-white">{tip.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-purple-500/20">
            <span className="text-xs text-purple-300 font-medium">
              💡 Dúvidas com algum arquivo? Fale conosco pelo botão verde do WhatsApp no canto da tela.
            </span>
            <button
              onClick={onExploreMaterials}
              className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-purple-600/30"
            >
              Ir para Meus Downloads
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
