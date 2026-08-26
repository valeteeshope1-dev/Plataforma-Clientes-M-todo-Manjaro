import { MaterialItem, PortalSettings } from '../types';

export const DEFAULT_SETTINGS: PortalSettings = {
  portalTitle: 'Evolua Fit - Protocolo Natural 20 Dias',
  portalSubtitle: 'Área oficial de membros: baixe os PDFs completos do seu método, guias de 3 fases, cardápios, receitas low carb e bônus de treinos e mobilidade.',
  producerName: 'Evolua Fit Oficial',
  supportWhatsApp: '+55 11 98765-4321',
  supportEmail: 'suporte@evoluafit.com',
  vipCommunityUrl: 'https://chat.whatsapp.com/exemplo-comunidade-vip',
  announcementText: '🎉 BEM-VINDO(A) AO EVOLUA FIT • TODOS OS SEUS MATERIAIS EM PDF E BÔNUS FORAM LIBERADOS!',
  showAnnouncement: true,
  customBrandColor: 'purple',
  securityWatermarkEnabled: true,
};

export const INITIAL_MATERIALS: MaterialItem[] = [
  {
    id: 'mat-01',
    title: 'Evolua Fit: Guia Oficial do Protocolo Natural',
    subtitle: 'Desinflamação • Aceleração Metabólica • Consolidação (3 Fases • 100% Natural)',
    category: 'protocolo',
    type: 'pdf',
    fileSize: '4.8 MB',
    pagesOrDuration: '17 Páginas',
    description: 'Manual completo e oficial do Evolua Fit. Apresenta o cronograma estruturado em 3 fases (Desinflamação Dias 1 a 7, Aceleração da Queima Dias 8 a 18, Consolidação Dias 19 a 20+), receitas do Chá Desinchaço e Shot Termogênico, cardápios modelo, checklists diários, lista de compras completa e tabela de substituições inteligentes.',
    imageUrl: 'https://i.ibb.co/ZzRWhfcd/05-evolua-fit-guia-principal.png',
    coverGradient: 'from-[#005a4c] via-[#0b3b33] to-[#080B14]',
    iconName: 'BookOpen',
    badge: 'GUIA PRINCIPAL OFICIAL',
    badgeLabel: 'E-BOOK PRINCIPAL',
    accentColor: 'emerald',
    sloganBanner: 'GUIA OFICIAL DO PROTOCOLO NATURAL',
    cardHighlights: ['Desinflamação', 'Aceleração Metabólica', 'Consolidação (3 Fases)'],
    featured: true,
    downloadCount: 4250,
    tags: ['Oficial', '3 Fases', '20 Dias', 'Checklists Diários', 'Lista de Compras'],
    lastUpdated: 'Edição Oficial 2026',
    chapters: [
      {
        title: 'Aviso Importante & Bem-vindo(a) ao Método',
        content: `O Evolua Fit não é mais uma dieta da moda. É um cronograma estruturado em 3 fases, pensado para reorganizar, na ordem certa, os hábitos que mais influenciam o inchaço, a fome excessiva e o acúmulo de gordura: alimentação, sono, hidratação e movimento.\n\nCada fase tem um objetivo específico:\n• Fase 1 (Dias 1 a 7): desinflamar e organizar a digestão.\n• Fase 2 (Dias 8 a 18): intensificar os hábitos que ajudam o corpo a usar a gordura como fonte de energia e fortalecer o controle da fome.\n• Fase 3 (Dias 19 a 20+): consolidar esses hábitos para que os resultados se mantenham a longo prazo.\n\nNão existe fórmula mágica nem milagre — existe consistência. Este guia foi pensado para caber na sua rotina real, sem ingredientes caros, sem horas na cozinha e sem academia.`
      },
      {
        title: 'Fase 1 (Dias 1 a 7): Desinflamação & Reset Digestivo',
        content: `Objetivo da Fase:\nReduzir a inflamação e a retenção de líquido que muitas vezes mascaram resultados reais, melhorar a digestão e preparar o corpo para as fases seguintes.\n\nPilares desta Fase:\n• Hidratação reforçada: no mínimo 2 litros de água por dia, distribuídos ao longo do dia.\n• Redução de alimentos ultraprocessados, frituras e excesso de sódio.\n• Aumento do consumo de fibras: vegetais, folhas verde-escuras e frutas com casca.\n• Proteína magra presente em todas as refeições principais.\n• Sono de 7 a 8 horas por noite, com horários regulares.\n\nAlimentos para Priorizar:\n- Proteínas magras: Frango desfiado, peixe branco, ovos, tofu, iogurte natural sem açúcar.\n- Vegetais e folhas: Couve, espinafre, rúcula, abobrinha, pepino, brócolis.\n- Frutas baixo IG: Morango, abacate, maçã verde, kiwi, frutas vermelhas.\n- Gorduras boas: Azeite extravirgem, castanhas (porção pequena), abacate.\n- Líquidos: Água, água de coco sem açúcar, chás sem açúcar.\n\nHábito-Chave da Fase 1:\nBeba um copo grande de água ao despertar, antes de qualquer outra coisa.\n\nReceita — Chá Desinchaço:\n• 1 pedaço pequeno de gengibre fresco\n• Suco de meio limão\n• 1 colher de chá de hibisco seco (ou 1 sachê)\n• 300 ml de água\nModo de Preparo: Ferva a água com o gengibre por 5 minutos. Apague o fogo, adicione o hibisco e deixe em infusão por mais 5 minutos. Coe, espere amornar e adicione o limão. Beba de 1 a 2 vezes ao dia, de preferência pela manhã e no meio da tarde.\n\nEstratégia Anti-Compulsão:\nSempre que sentir vontade de comer algo açucarado, espere 10 minutos e beba um copo de água — boa parte da "fome por doce" é, na prática, sede ou ansiedade disfarçada.`
      },
      {
        title: 'Fase 2 (Dias 8 a 18): Aceleração da Queima Natural',
        content: `Objetivo da Fase:\nIntensificar os hábitos que favorecem o uso da gordura corporal como fonte de energia e fortalecer o controle sobre a fome e a vontade de comer doces.\n\nPilares desta Fase:\n• Mantenha todos os hábitos consolidados na Fase 1.\n• Inclua proteína e fibra em todas as refeições — inclusive nos lanches — para prolongar a saciedade.\n• Introduza o Shot Termogênico Matinal na rotina.\n• Pratique alguma atividade física leve todos os dias (mínimo 20 a 30 minutos) — use o bônus Treinos em Casa.\n• Organize os horários das refeições, evitando repetir refeições pesadas tarde da noite.\n\nHábito-Chave da Fase 2:\nTome o Shot Termogênico Matinal de 20 a 30 minutos antes do café da manhã.\n\nReceita — Shot Termogênico Matinal:\n• Suco de 1 limão\n• 1 cm de gengibre fresco ralado\n• Uma pitada de canela em pó\n• 100 ml de água\nModo de Preparo: Misture todos os ingredientes, espremendo bem o gengibre para extrair o suco, e beba em jejum.\n\nCardápio Modelo:\n- Café da manhã: Shot termogênico + ovos mexidos com aveia e canela\n- Lanche da manhã: Iogurte natural com chia\n- Almoço: Peixe grelhado + arroz integral + legumes refogados + salada crua\n- Lanche da tarde: Mix de castanhas + 1 quadrado de cacau 100%\n- Jantar: Omelete de legumes ou sopa proteica leve`
      },
      {
        title: 'Fase 3 (Dias 19 a 25): Consolidação & Controle de Medidas',
        content: `Objetivo da Fase:\nEstabilizar os resultados conquistados e construir uma rotina sustentável, capaz de continuar funcionando muito depois do Dia 25 — sem o efeito sanfona.\n\nPilares desta Fase:\n• Reintrodução gradual e consciente de alimentos, seguindo a regra 80/20: 80% das refeições dentro dos princípios do método, 20% com flexibilidade.\n• Identifique quais hábitos das Fases 1 e 2 funcionaram melhor para você, para manter exatamente esses na sua rotina.\n• Preste atenção aos sinais de fome real versus fome emocional.\n• Continue priorizando hidratação e sono.\n\nReceita — Chá Regulador Noturno:\n• 1 colher de chá de camomila, erva-cidreira ou erva-doce\n• 200 ml de água quente\nModo de Preparo: Faça uma infusão por 5 a 10 minutos. Beba sem açúcar, de 30 a 60 minutos antes de dormir.\n\nPlano de Manutenção Contínua (a partir do Dia 26):\n• Continue bebendo pelo menos 2 litros de água por dia.\n• Mantenha proteína e fibra como base das refeições principais.\n• Pratique movimento (caminhada, alongamento ou os treinos do bônus) pelo menos 4 a 5 vezes por semana.\n• Se sentir que precisa de um novo "reset", repita a Fase 1 por uma semana a qualquer momento.`
      },
      {
        title: 'Lista de Compras Completa & Tabela de Substituições',
        content: `Lista de Compras Organizada:\n• Proteínas: Ovos, frango (peito/sobrecoxa sem pele), peixe branco ou sardinha, carne magra (patinho/alcatra), iogurte natural sem açúcar, tofu ou leguminosas.\n• Vegetais e Folhas: Couve, espinafre, rúcula, brócolis, abobrinha, pepino, tomate, cenoura, beterraba, alho, cebola, salsinha.\n• Frutas: Morango e frutas vermelhas, maçã verde, kiwi, abacate, mamão papaia.\n• Gorduras Boas: Azeite extravirgem, castanhas (castanha-do-pará, amêndoas, nozes), abacate.\n• Termogênicos & Chás: Gengibre fresco, canela em pó, limão, hibisco seco, camomila, erva-cidreira, cacau 100%.\n• Carboidratos de Baixo IG: Aveia em flocos, arroz integral ou quinoa, batata-doce, chia e linhaça.\n\nTabela de Substituições Inteligentes:\n- Em vez de Arroz branco -> Troque por: Arroz integral ou "arroz" de couve-flor processada\n- Em vez de Pão branco -> Troque por: Pão integral ou de aveia\n- Em vez de Refrigerante -> Troque por: Água com gás + rodelas de limão\n- Em vez de Macarrão comum -> Troque por: Espaguete de abobrinha ou macarrão de grão-de-bico\n- Em vez de Açúcar refinado -> Troque por: Canela, cacau 100% ou adoçante natural com moderação\n- Em vez de Salgadinhos de pacote -> Troque por: Castanhas ou palitos de vegetais com homus\n- Em vez de Sorvete tradicional -> Troque por: Banana congelada batida ou açaí puro sem xarope\n- Em vez de Molhos prontos -> Troque por: Molho de tomate caseiro com ervas frescas\n- Em vez de Frituras -> Troque por: Versões assadas ou grelhadas dos mesmos alimentos`
      }
    ]
  },
  {
    id: 'mat-02',
    title: 'Alongamento & Mobilidade',
    subtitle: 'Flexibilidade • Postura • Bem-Estar em Poucos Minutos por Dia (13 Exercícios • 10-15 Min/Dia • Sem Equipamentos)',
    category: 'bonus',
    type: 'pdf',
    fileSize: '3.1 MB',
    pagesOrDuration: '17 Páginas',
    description: 'Programa simples de mobilidade e alongamento para destravar o corpo, melhorar a postura e potencializar os resultados do Método Evolua Fit. Inclui 4 exercícios dinâmicos de mobilidade e 9 posturas estáticas de alongamento.',
    imageUrl: 'https://i.ibb.co/392z7j6r/01-alongamento-mobilidade.png',
    coverGradient: 'from-[#005a4c] via-[#0b3b33] to-[#12182b]',
    iconName: 'Sparkles',
    badge: 'BÔNUS 01 OFICIAL',
    badgeLabel: 'BÔNUS 1',
    accentColor: 'emerald',
    sloganBanner: 'LIBERTE SEU CORPO E ACELERE SEUS RESULTADOS!',
    cardHighlights: ['Por Dia (13 Exercícios)', '10-15 Min/Dia', 'Sem Equipamentos'],
    featured: true,
    downloadCount: 3180,
    tags: ['Bônus 01', '13 Exercícios', 'Sem Equipamentos', 'Postura & Bem-Estar'],
    lastUpdated: 'Edição Oficial 2026',
    chapters: [
      {
        title: 'Como Usar Este Bônus & Orientações',
        content: `Os exercícios estão organizados em duas categorias que se complementam:\n• Mobilidade — movimentos dinâmicos e suaves, ideais para aquecer antes de caminhadas, treinos ou logo ao despertar.\n• Alongamento — posturas estáticas, mantidas por alguns segundos, ideais após o treino, no fim do dia ou em pausas no trabalho.\n\nRecomendações:\n- Respire de forma calma e profunda durante todo o exercício.\n- Nunca force uma posição até sentir dor; o alongamento deve ser confortável.\n- A constância importa mais que a intensidade: 10 minutos todos os dias valem mais que 1 hora uma vez por semana.`
      },
      {
        title: 'Mobilidade — Aquecimento Dinâmico (Exercícios 1 a 4)',
        content: `Faça esta sequência antes de caminhadas, treinos ou para acordar o corpo pela manhã (repita 1 a 2 vezes):\n\n1. Rotação de Pescoço (Cervical):\n- Em pé ou sentado, incline a cabeça suavemente para um lado e depois para o outro. Em seguida, leve o queixo lentamente ao peito. Tempo: 30 a 45s.\n\n2. Rotação de Ombros (Trapézio):\n- Eleve os ombros em direção às orelhas e gire para trás e para baixo. Repita no sentido contrário. 10 repetições cada direção.\n\n3. Gato-Camelo (Coluna Inteira):\n- Posição de quatro apoios. Inspire arqueando a coluna para baixo olhando para frente. Expire arredondando a coluna para cima levando o queixo ao peito. 8 a 10 repetições lentas sincronizadas com a respiração.\n\n4. Mobilidade de Tornozelo (Panturrilhas):\n- Sentado, estenda uma perna e gire o tornozelo desenhando círculos no ar. 15 círculos em cada direção, em cada pé.`
      },
      {
        title: 'Alongamento — Posturas Estáticas (Exercícios 5 a 13)',
        content: `5. Abertura de Peito: Mãos atrás das costas entrelaçadas, abra o peito para frente (20 a 30s).\n6. Torção de Coluna Sentado: Pernas cruzadas, gire o tronco apoiando a mão no joelho oposto (20 a 30s cada lado).\n7. Borboleta: Junte as plantas dos pés, joelhos para os lados, incline o tronco (30 a 45s).\n8. Alongamento de Posterior de Coxa: Em pé com joelhos levemente flexionados, incline o tronco para frente a partir do quadril (20 a 30s).\n9. Alongamento de Quadríceps: Em pé, flexione um joelho levando o calcanhar ao glúteo e segure o tornozelo (20 a 30s cada lado).\n10. Alongamento de Panturrilha: De frente para a parede, um passo para trás com calcanhar no chão (20 a 30s cada lado).\n11. Alongamento de Flexor de Quadril: Posição de avanço, empurre o quadril suavemente para frente (20 a 30s cada lado).\n12. Postura da Criança: Ajoelhado, quadris nos calcanhares, tronco estendido à frente no chão (30 a 60s).\n13. Alongamento de Punho: Braço estendido, puxe suavemente os dedos para baixo com a palma para cima e depois para baixo (15 a 20s cada lado).`
      }
    ]
  },
  {
    id: 'mat-03',
    title: '250 Receitas Low Carb',
    subtitle: 'Café da Manhã • Pratos Principais • Lanches • Sobremesas • Sopas • Bebidas (250 Receitas • 9 Categorias)',
    category: 'cardapios',
    type: 'pdf',
    fileSize: '6.4 MB',
    pagesOrDuration: '10 Páginas',
    description: 'Um repertório completo com 250 receitas práticas, saborosas e sem açúcar refinado distribuídas em 9 categorias: Café da Manhã (35), Carnes/Aves/Peixes (50), Vegetariano/Vegano (25), Saladas & Acompanhamentos (25), Lanches & Snacks (25), Sopas & Caldos (15), Sobremesas Low Carb (40), Bebidas/Sucos/Chás (20) e Molhos/Pastas (15).',
    imageUrl: 'https://i.ibb.co/v0pnzb0/02-250-receitas-low-carb.png',
    coverGradient: 'from-[#005a4c] via-[#0b3b33] to-[#171433]',
    iconName: 'Salad',
    badge: 'BÔNUS 02 OFICIAL',
    badgeLabel: 'BÔNUS 2',
    accentColor: 'amber',
    sloganBanner: 'SABOR, SAÚDE E PRATICIDADE TODOS OS DIAS!',
    cardHighlights: ['250 Receitas', '9 Categorias', 'Sabor e Praticidade', 'Todos os Dias'],
    featured: true,
    downloadCount: 3910,
    tags: ['Bônus 02', '250 Receitas', '9 Categorias', 'Sem Açúcar Refinado'],
    lastUpdated: 'Edição Oficial 2026',
    chapters: [
      {
        title: 'Sumário das 9 Categorias & Como Usar',
        content: `As 250 receitas estão divididas nas seguintes seções:\n1. Café da Manhã (35 receitas)\n2. Pratos Principais — Carnes, Aves e Peixes (50 receitas)\n3. Vegetariano e Vegano Low Carb (25 receitas)\n4. Saladas e Acompanhamentos (25 receitas)\n5. Lanches e Snacks (25 receitas)\n6. Sopas e Caldos (15 receitas)\n7. Sobremesas Low Carb (40 receitas)\n8. Bebidas, Sucos e Chás (20 receitas)\n9. Molhos, Pastas e Temperos (15 receitas)`
      },
      {
        title: 'Destaques Café da Manhã & Pratos Principais',
        content: `Café da Manhã:\n• Omelete de Espinafre e Queijo: 2 ovos, 1 xícara de espinafre, 30g queijo ralado.\n• Panqueca de Banana e Ovo com Canela: 1 banana amassada, 2 ovos, canela a gosto.\n• Pão de Queijo de Frigideira: 2 ovos, 50g parmesão, 2 colheres de farinha de coco.\n• Crepioca Low Carb, Waffles de Aveia e Smoothie Verde Proativo.\n\nPratos Principais:\n• Frango Grelhado com Limão e Alecrim marinado.\n• Frango ao Curry com Leite de Coco e cebola.\n• Coxinha de Frango sem Massa (com cream cheese e farinha de amêndoas).\n• Salmão Grelhado com Aspargos e Azeite.\n• Escondidinho de Carne com Purê de Couve-Flor gratinado.\n• Moqueca de Peixe Low Carb com pimentões e leite de coco.`
      }
    ]
  },
  {
    id: 'mat-04',
    title: 'Treinos Rápidos em Casa',
    subtitle: '3 Treinos Completos • Sem Equipamentos • No Conforto da Sua Sala (18 Exercícios • 3 Treinos • 0 Equipamentos)',
    category: 'bonus',
    type: 'pdf',
    fileSize: '3.6 MB',
    pagesOrDuration: '26 Páginas',
    description: 'Treinos rápidos e eficientes organizados em circuitos para fortalecer o corpo todo sem academia e sem aparelhos. Apresenta o Treino A (Inferiores e Glúteos), Treino B (Superior e Core) e Treino C (Full Body e Cardio), além de rotina semanal e diretrizes de progressão.',
    imageUrl: 'https://i.ibb.co/Q7hh832p/03-treinos-rapidos-em-casa.png',
    coverGradient: 'from-[#005a4c] via-[#0b3b33] to-[#0D1222]',
    iconName: 'Flame',
    badge: 'BÔNUS 03 OFICIAL',
    badgeLabel: 'BÔNUS 3',
    accentColor: 'blue',
    sloganBanner: 'RESULTADOS REAIS, SEM SAIR DE CASA!',
    cardHighlights: ['No Conforto da Sua Sala', '18 Exercícios', '3 Treinos', '0 Equipamentos'],
    featured: true,
    downloadCount: 3410,
    tags: ['Bônus 03', '18 Exercícios', '3 Treinos em Circuito', 'Sem Academia'],
    lastUpdated: 'Edição Oficial 2026',
    chapters: [
      {
        title: 'Como Usar os Circuitos & Orientações',
        content: `Formato de Circuito:\nExecute os 6 exercícios do treino em sequência, descansando de 20 a 30 segundos entre cada um. Ao terminar os 6, descanse de 1 a 2 minutos e repita o circuito de 2 a 3 vezes.\n\nAdaptando:\n• Iniciante: 2 rodadas do circuito com menor número de repetições.\n• Avançado: 3 a 4 rodadas, menor tempo de descanso.\n• Aqueça antes de treinar com a sequência de Mobilidade por 3 a 5 minutos.`
      },
      {
        title: 'Treino A, B e C Detalhados',
        content: `Treino A (Inferiores e Glúteos): Agachamento, Afundo, Agachamento Sumô, Glute Bridge, Wall Sit e Elevação de Panturrilhas.\nTreino B (Superior e Core): Flexão de Braço, Prancha, Tríceps no Apoio, Bicicleta, Superman e Toque no Ombro.\nTreino C (Full Body): Polichinelo, Burpee adaptado, Joelho Alto, Agachamento com Salto, Mountain Climber e Skater Jump.`
      }
    ]
  },
  {
    id: 'mat-07',
    title: 'Treinos Para Gestantes',
    subtitle: 'Exercícios adaptados, leves e 100% seguros para o foco em bem-estar e alívio na gravidez',
    category: 'bonus',
    type: 'pdf',
    fileSize: '3.9 MB',
    pagesOrDuration: '15 Páginas',
    description: 'Manual com movimentos leves, fortalecimento do assoalho pélvico, postura, alívio de dores lombares e respiração para gestantes praticarem com conforto e segurança.',
    imageUrl: 'https://i.ibb.co/dJ3vvNxM/04-treinos-para-gestantes.png',
    coverGradient: 'from-pink-900 via-purple-950 to-slate-950',
    iconName: 'Heart',
    badge: 'BÔNUS 04 OFICIAL',
    badgeLabel: 'BÔNUS 4',
    accentColor: 'rose',
    sloganBanner: 'MOVA-SE COM SEGURANÇA, CUIDE DE VOCÊ E DO SEU BEBÊ!',
    cardHighlights: ['Exercícios adaptados', 'Leves e 100% seguros', 'Bem-estar na gravidez'],
    featured: true,
    downloadCount: 2150,
    tags: ['Bônus 04', 'Gestantes', 'Segurança', 'Respiração & Postura'],
    lastUpdated: 'Edição 2026',
    chapters: [
      {
        title: 'Orientações & Recomendações Importantes',
        content: `Exercícios adaptados para o segundo e terceiro trimestres. Lembre-se sempre de manter a hidratação constante, respirar profundamente e consultar seu médico obstetra.`
      }
    ]
  },
  {
    id: 'mat-08',
    title: 'Alongamento & Mobilidade (Rotina Completa)',
    subtitle: 'Guia completo de mobilidade e flexibilidade para acelerar seus resultados',
    category: 'bonus',
    type: 'pdf',
    fileSize: '3.3 MB',
    pagesOrDuration: '10 Páginas',
    description: 'Manual prático com rotina diária de 10 a 15 minutos com 13 exercícios ilustrados sem equipamentos para destravar articulações e acelerar a recuperação muscular.',
    imageUrl: 'https://i.ibb.co/sLpYs3Z/06-bonus-alongamento-mobilidade.png',
    coverGradient: 'from-[#005a4c] via-[#0b3b33] to-[#12182b]',
    iconName: 'Sparkles',
    badge: 'BÔNUS 01 (ED. ESPECIAL)',
    badgeLabel: 'BÔNUS 01',
    accentColor: 'emerald',
    sloganBanner: 'FLEXIBILIDADE • POSTURA • BEM-ESTAR',
    cardHighlights: ['Por Dia (13 Exercícios)', '10-15 Min/Dia', 'Sem Equipamentos'],
    featured: false,
    downloadCount: 1980,
    tags: ['Bônus 01', '13 Exercícios', 'Alongamento', 'Sem Equipamentos'],
    lastUpdated: 'Edição Especial 2026',
    chapters: [
      {
        title: 'Rotina de Alongamento e Flexibilidade',
        content: `13 exercícios práticos para acelerar sua recuperação muscular e manter seu corpo destravado.`
      }
    ]
  },
  {
    id: 'mat-05',
    title: 'Áudio Noturno: Reprogramação & Controle da Compulsão',
    subtitle: 'Frequência sonora binaural para relaxamento profundo, redução de cortisol e sono reparador',
    category: 'audios',
    type: 'audio',
    fileSize: '14.2 MB',
    pagesOrDuration: '18 Minutos',
    description: 'Áudio guiado de relaxamento com indução de ondas alfa/theta para ouvir antes de dormir ou nos momentos de ansiedade alimentar. Ajuda a acalmar a mente, diminuir os picos de cortisol e cessar a vontade de comer doces à noite.',
    imageUrl: 'https://i.ibb.co/S4JqQKqw/09-audio-noturno.png',
    coverGradient: 'from-indigo-900 via-purple-950 to-slate-950',
    iconName: 'Headphones',
    badge: 'ÁUDIO DE APOIO',
    badgeLabel: 'ÁUDIO',
    accentColor: 'purple',
    sloganBanner: 'REPROGRAMAÇÃO & CONTROLE DA COMPULSÃO',
    cardHighlights: ['Reprograme sua mente', 'Reduza a compulsão', 'Durma melhor, emagreça mais'],
    featured: false,
    downloadCount: 2890,
    tags: ['Áudio MP3', 'Anti-Compulsão', 'Sono Noturno', 'Controle da Fome'],
    lastUpdated: 'Edição 2026',
    chapters: [
      {
        title: 'Como Praticar a Reprogramação Noturna',
        content: `Instruções de Uso:\n1. Coloque fones de ouvido para melhor imersão estéreo.\n2. Deite-se em uma posição confortável cerca de 20 minutos antes de dormir.\n3. Tome o Chá Regulador Noturno (camomila ou erva-cidreira) previamente.\n4. Concentre-se na respiração lenta e deixe as instruções guiarem o relaxamento muscular progressivo.`
      }
    ]
  },
  {
    id: 'mat-06',
    title: 'Planilha & Diário de Bordo: Checklists das 3 Fases',
    subtitle: 'Acompanhe seu avanço diário: água, sono, shots matinais, treinos e evolução de medidas',
    category: 'planilhas',
    type: 'sheet',
    fileSize: '1.9 MB',
    pagesOrDuration: 'Tabelas Imprimíveis',
    description: 'Folhas de controle diário para imprimir ou preencher no celular. Contém as tabelas de checklist para os 25 dias completos (Fase 1: Dias 1 a 7, Fase 2: Dias 8 a 18, Fase 3: Dias 19 a 25) e campo para registro de medidas corporais no Dia 1, Dia 13 e Dia 25.',
    imageUrl: 'https://i.ibb.co/M42vHJt/10-planilha-diario-de-bordo.png',
    coverGradient: 'from-emerald-800 via-teal-950 to-slate-950',
    iconName: 'BarChart3',
    badge: 'DIÁRIO DE BORDO',
    badgeLabel: 'PLANILHA',
    accentColor: 'emerald',
    sloganBanner: 'CHECKLISTS DAS 3 FASES',
    cardHighlights: ['Acompanhe seu progresso', 'Defina metas diárias', 'Mantenha o foco e a consistência'],
    featured: false,
    downloadCount: 3050,
    tags: ['Checklists', 'Diário', 'Medidas', 'Imprimível'],
    lastUpdated: 'Edição 2026',
    chapters: [
      {
        title: 'Registro de Medidas & Metas',
        content: `Pontos de Medição Recomendados:\n• Dia 1 (Início): Peso (kg), Circunferência da Cintura (cm), Quadril (cm), Braço (cm).\n• Dia 13 (Meio do Protocolo): Nova medição comparativa.\n• Dia 25 (Conclusão): Medição final e fotos comparativas antes/depois.\n\nLembre-se: A balança oscila devido à hidratação; a fita métrica e o caimento das roupas são os melhores indicadores de perda de gordura.`
      }
    ]
  }
];
