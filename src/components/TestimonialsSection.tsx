import React from 'react';
import { Star, ShieldCheck, Sparkles, Flame, CheckCircle2, Heart, Award } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Mariana Silveira',
      city: 'Belo Horizonte - MG',
      kilos: '-8.4 kg em 25 dias',
      comment: 'Baixei o cardápio e o guia no primeiro dia. Os shots matinais me tiraram a fome incontrolável logo na primeira semana! O melhor foi que não passei fome nenhuma vez.',
      beforeImg: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80',
      afterImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      badge: 'Aluna Formada'
    },
    {
      name: 'Carla Vasconcelos',
      city: 'São Paulo - SP',
      kilos: '-11.2 kg em 25 dias',
      comment: 'O áudio de reprogramação mental antes de dormir foi o divisor de águas. Parei de assaltar a geladeira às 22h. Minha disposição hoje é outra!',
      beforeImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
      afterImg: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
      badge: 'Aluna Formada'
    },
    {
      name: 'Patrícia Mendes',
      city: 'Curitiba - PR',
      kilos: '-6.7 kg em 25 dias',
      comment: 'As receitas são muito fáceis e práticas. Imprimi a lista de compras e a planilha de medidas, acompanhei dia a dia e o resultado foi incrível. Super recomendo!',
      beforeImg: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&auto=format&fit=crop&q=80',
      afterImg: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&auto=format&fit=crop&q=80',
      badge: 'Aluna Formada'
    }
  ];

  return (
    <section className="py-12 bg-[#080B14] border-t border-purple-500/20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            <span>RESULTADOS DE QUEM APLICOU O MÉTODO</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Inspiração para os Seus Próximos 25 Dias
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Veja o que alunas reais conquistaram ao seguir o passo a passo que você acabou de desbloquear.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div 
              key={idx}
              className="bg-[#0D1222] border border-purple-500/30 rounded-3xl p-5 space-y-4 flex flex-col justify-between shadow-xl hover:border-purple-500/60 transition-all"
            >
              <div className="space-y-3">
                
                {/* Before / After Images */}
                <div className="grid grid-cols-2 gap-2 h-44 rounded-2xl overflow-hidden relative">
                  <div className="relative h-full">
                    <img 
                      src={t.beforeImg} 
                      alt={`Antes ${t.name}`} 
                      className="w-full h-full object-cover grayscale brightness-90"
                    />
                    <span className="absolute bottom-2 left-2 text-[10px] font-black uppercase px-2 py-0.5 rounded bg-black/70 text-slate-300 border border-white/20">
                      Antes
                    </span>
                  </div>

                  <div className="relative h-full">
                    <img 
                      src={t.afterImg} 
                      alt={`Depois ${t.name}`} 
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 right-2 text-[10px] font-black uppercase px-2 py-0.5 rounded bg-purple-600 text-white shadow-md">
                      Depois
                    </span>
                  </div>
                </div>

                {/* Rating & Metric */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-black text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                    {t.kilos}
                  </span>
                </div>

                {/* Comment */}
                <p className="text-xs text-slate-300 italic leading-relaxed">
                  "{t.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-3 border-t border-purple-500/20 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{t.name}</h4>
                  <p className="text-[10px] text-slate-400">{t.city}</p>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
                  {t.badge}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
