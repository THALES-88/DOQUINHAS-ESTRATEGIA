export interface HighlightItem {
  id: string;
  order: string;
  title: string;
  purpose: string;
  replaces: string[];
  cadence: string;
  slidesPlan: string[];
}

export interface PinnedPostItem {
  slot: string;
  status: 'Manter' | 'Criar';
  title: string;
  format: string;
  objective: string;
  scriptNotes: string;
}

export interface ContentPillar {
  id: 'sensorial' | 'karaoke' | 'agenda' | 'historia';
  name: string;
  frequency: string;
  goal: string;
  whatToRecord: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export interface CaptionTemplate {
  id: string;
  label: string;
  occasion: string;
  beforeText: string;
  afterHook: string;
  afterBody: string;
}

export interface ActionTask {
  id: string;
  week: 1 | 2 | 3 | 4;
  weekTitle: string;
  focus: string;
  title: string;
  detail: string;
  done: boolean;
}

export interface KpiEntry {
  id: string;
  monthLabel: string;
  linkClicks: number;
  birthdayBookings: number;
  sharesAndSaves: number;
  nonFollowerReachPct: number;
  note: string;
}

import heroChoppImg from '../assets/images/hero_doquinhas_chopp_1795890822843.jpg';
import porcoesChapaImg from '../assets/images/content_porcoes_chapa_1795890823530.jpg';
import karaokeNoiteImg from '../assets/images/content_karaoke_noite_1795890823656.jpg';
import sinucaBarImg from '../assets/images/content_sinuca_bar_1795890825517.jpg';

export const IMAGES = {
  heroChopp: heroChoppImg,
  porcoesChapa: porcoesChapaImg,
  karaokeNoite: karaokeNoiteImg,
  sinucaBar: sinucaBarImg,
};

export const PROFILE_META = {
  handle: '@doquinhasbar',
  owners: 'João Pedro & Brenda',
  address: 'Av. do Contorno, 2720 — Varginha/MG',
  founded: 'Tradição desde 1971 · 5 anos da gestão atual',
  followers: '10,4 mil',
  postsCount: '59',
};

export const BIO_COMPARISON = {
  currentIssues: [
    {
      issue: 'Primeira linha desperdiçada',
      detail: 'Começar com "assista aos stories" não explica o diferencial da casa para novos visitantes.',
    },
    {
      issue: 'Erro de grafia',
      detail: 'Uso de "drink’s" com apóstrofo incorreto reduz a percepção de cuidado da marca.',
    },
    {
      issue: 'Gancho comercial oculto',
      detail: 'O Open Chopp grátis para aniversariantes fica escondido nas legendas, fora da bio.',
    },
  ],
  recommendedBio: `DOQUINHAS BAR
🍻 Chopp gelado, porções, sinuca e o melhor karaokê de Varginha
🎤 Quinta e Sexta: Karaokê | Sábado: Eventos & Festas
🎂 Aniversariante ganha Open Chopp — reserve abaixo 👇
📍 Av. do Contorno, 2720 • Varginha/MG`,
};

export const CURRENT_HIGHLIGHTS_TO_ARCHIVE = [
  'Festa junina',
  'Rock day',
  'Drop style',
  'Authentic',
  'Madhouse',
  'Eventos antigos',
  'Destaques duplicados',
];

export const FIXED_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'agenda',
    order: '01',
    title: 'Agenda',
    purpose: 'Programação da semana sempre acessível no topo do perfil.',
    replaces: ['Festa junina', 'Rock day', 'Drop style'],
    cadence: 'Atualizada toda terça-feira',
    slidesPlan: [
      'Card 1: Quinta-feira (Karaokê & Sinuca + horário de abertura)',
      'Card 2: Sexta-feira (Open Chopp Krug + Karaokê)',
      'Card 3: Sábado (Festa ou evento especial com link direto de ingresso)',
    ],
  },
  {
    id: 'cardapio',
    order: '02',
    title: 'Cardápio',
    purpose: 'Unificar Porções e Drinks com fotos reais para reduzir dúvida antes da ida.',
    replaces: ['Porções (separado)', 'Drinks (separado)'],
    cadence: 'Revisão mensal com novidades da chapa',
    slidesPlan: [
      'Card 1: Chopp Krug trincando e baldes da casa',
      'Card 2: Porções e espetinhos que mais saem na chapa',
      'Card 3: Drinks clássicos e opções sem álcool',
    ],
  },
  {
    id: 'aniversarios',
    order: '03',
    title: 'Aniversários',
    purpose: 'Transformar a isca de Open Chopp grátis em reservas semanais de mesa.',
    replaces: ['Benefício escondido em legendas'],
    cadence: 'Alimentado toda sexta/sábado com comemorações reais',
    slidesPlan: [
      'Card 1: Regra clara do Open Chopp gratuito para aniversariante',
      'Card 2: Fotos e reposts de mesas comemorando no Doquinhas',
      'Card 3: Chamada direta para reservar mesa no WhatsApp',
    ],
  },
  {
    id: 'karaoke-sinuca',
    order: '04',
    title: 'Karaokê & Sinuca',
    purpose: 'Mostrar em vídeo o clima leve e participativo da quinta e sexta.',
    replaces: ['Authentic', 'Madhouse'],
    cadence: 'Novos clipes curtos todo fim de semana',
    slidesPlan: [
      'Card 1: Trecho de 5s da galera cantando junto no palco',
      'Card 2: Mesa de sinuca girando e clima de balcão',
      'Card 3: Regras simples para colocar música na fila do karaokê',
    ],
  },
  {
    id: 'avaliacoes',
    order: '05',
    title: 'Avaliações',
    purpose: 'Prova social imediata com prints reais do Google e clientes marcados.',
    replaces: ['Stories sem contexto fixo'],
    cadence: '2 novos prints por semana via QR Code de mesa',
    slidesPlan: [
      'Card 1: Print de avaliação 5 estrelas elogiando o atendimento e chopp',
      'Card 2: Depoimento de aniversariante sobre a festa no bar',
      'Card 3: Convite discreto para avaliar no Google após a visita',
    ],
  },
  {
    id: 'info-local',
    order: '06',
    title: 'Info & Local',
    purpose: 'Unificar localização e horário de funcionamento em 2 cards diretos.',
    replaces: ['Localização (separado)', 'Horário (separado)'],
    cadence: 'Fixo e atualizado apenas quando houver feriado',
    slidesPlan: [
      'Card 1: Endereço exato (Av. do Contorno, 2720) + referência para Uber',
      'Card 2: Dias e horários de quinta, sexta e sábado',
    ],
  },
];

export const PINNED_POSTS: PinnedPostItem[] = [
  {
    slot: 'Fixado 01',
    status: 'Manter',
    title: 'Vídeo comemorativo de 5 anos com João Pedro & Brenda',
    format: 'Reels / Vídeo humano',
    objective: 'Conexão humana e confiança na gestão atual que cuida de uma casa de 1971.',
    scriptNotes: 'Excelente ativo de marca já existente no perfil. Mantém o rosto dos donos logo na primeira dobra do feed.',
  },
  {
    slot: 'Fixado 02',
    status: 'Criar',
    title: 'Uma noite no Doquinhas em 15 segundos',
    format: 'Reels dinâmico (cortes de 1,5s)',
    objective: 'Experiência em movimento para quem visita o perfil pela primeira vez decidir ir hoje.',
    scriptNotes: 'Sequência: chopp tirado na torneira -> chapa chiando -> tacada na sinuca -> refrão no karaokê -> brinde na mesa.',
  },
  {
    slot: 'Fixado 03',
    status: 'Criar',
    title: 'Como comemorar seu aniversário + Programação Fixa',
    format: 'Carrossel limpo (5 lâminas)',
    objective: 'Conversão recorrente de grupos e aniversariantes sem precisar explicar tudo no direct.',
    scriptNotes: 'Capa direta com oferta do Open Chopp, regras objetivas, resumo Quinta/Sexta/Sábado e CTA para o link da bio.',
  },
];

export const LINK_AUDIT = {
  leaks: [
    {
      title: 'Fragmentação de Domínios',
      current: 'Bio exibe doquinhas.com + doquinhasbar.canva.link enquanto ingressos vão para doquinhas.com/ingressos.',
      fix: 'Unificar tudo em doquinhas.com/links (ou na Home), eliminando páginas intermediárias externas.',
    },
    {
      title: 'Título Genérico no Navegador',
      current: '"Tech & Gaming Mobile Website in Fuchsia Orange Cream Bright Gradients Style"',
      fix: '"Doquinhas Bar · Karaokê, Sinuca & Eventos em Varginha" para transmitir confiança ao abrir ou compartilhar no WhatsApp.',
    },
    {
      title: 'Hierarquia de Botões Invertida',
      current: 'Ordem atual: Nosso site -> Ingressos -> WhatsApp -> Nos avalie no Google (sem Cardápio nem Aniversário).',
      fix: 'Priorizar reserva de mesa/aniversário e ingressos no topo, deixando avaliação no Google como ação pós-consumo.',
    },
  ],
  recommendedButtons: [
    {
      id: 'aniversario',
      order: '01',
      label: 'Reservar Mesa / Aniversário (Open Chopp Grátis)',
      destination: 'WhatsApp com mensagem pré-preenchida',
      role: 'Ação principal',
      previewTitle: 'Reserva de Aniversário & Mesas',
      previewDetail: 'Abre o WhatsApp já com data, quantidade de amigos e solicitação do benefício de Open Chopp gratuito.',
    },
    {
      id: 'ingressos',
      order: '02',
      label: 'Ingressos Próximos Eventos',
      destination: 'doquinhas.com/ingressos',
      role: 'Venda direta',
      previewTitle: 'Bilheteria de Sábado',
      previewDetail: 'Direciona o público de pista direto para o lote vigente das festas e edições especiais de sábado.',
    },
    {
      id: 'cardapio',
      order: '03',
      label: 'Ver Cardápio Digital (Porções, Chopp & Drinks)',
      destination: 'doquinhas.com/cardapio',
      role: 'Quebra de objeção',
      previewTitle: 'Cardápio da Casa',
      previewDetail: 'Chopp Krug, porções na chapa, espetinhos e carta de drinks para decidir antes mesmo de sair de casa.',
    },
    {
      id: 'mapa',
      order: '04',
      label: 'Como Chegar (Google Maps / Uber)',
      destination: 'Av. do Contorno, 2720 · Varginha/MG',
      role: 'Facilidade de trajeto',
      previewTitle: 'Rota Direta — Av. do Contorno, 2720',
      previewDetail: 'Link direto com o pino exato da entrada do Doquinhas Bar para facilitar corrida de aplicativo.',
    },
    {
      id: 'google',
      order: '05',
      label: 'Já veio ao Doquinhas? Avalie no Google',
      destination: 'Perfil Google Meu Negócio',
      role: 'Ação secundária',
      previewTitle: 'Avaliação Pós-Consumo',
      previewDetail: 'Posicionado por último para não competir com reservas, reforçando o ranqueamento local em Varginha.',
    },
  ],
};

export const CONTENT_PILLARS: ContentPillar[] = [
  {
    id: 'sensorial',
    name: 'Desejo Sensorial',
    frequency: '2x por semana',
    goal: 'Despertar sede e fome no fim da tarde de quinta e sexta.',
    whatToRecord: [
      'Close na torneira enchendo o Chopp Krug trincando com colarinho cremoso',
      'Fumaça e chiado real da chapa de porções e espetinhos saindo da cozinha',
      'Preparo de drinks no balcão em clipes verticais de 5 a 8 segundos',
    ],
    imageUrl: IMAGES.porcoesChapa,
    imageAlt: 'Porção quente na chapa com espetinhos e copo de chopp gelado ao lado',
  },
  {
    id: 'karaoke',
    name: 'Prova Social & Karaokê',
    frequency: '1 a 2x por semana',
    goal: 'Quem aparece no vídeo reposta nos Stories e marca amigos em Varginha.',
    whatToRecord: [
      'Trechos de 5 a 8s das melhores performances e duetos animados no palco',
      'Reações espontâneas da plateia cantando o refrão junto (com consentimento)',
      'Jogadas rápidas na mesa de sinuca mostrando o clima descontraído',
    ],
    imageUrl: IMAGES.karaokeNoite,
    imageAlt: 'Grupo de amigos sorrindo e cantando juntos no karaokê do bar',
  },
  {
    id: 'agenda',
    name: 'Agenda & Eventos de Sábado',
    frequency: 'Toda terça + reforço',
    goal: 'Substituir flyers avulsos por uma série previsível toda terça-feira.',
    whatToRecord: [
      'Terça da Agenda: Carrossel ou Reels rápido resumindo Quinta, Sexta e Sábado',
      'Selo visual limpo para Noites da Casa (Quinta/Sexta) vs. estética das Collabs (Sábado)',
      'Chamada direta para compra antecipada de lote quando houver festa fechada',
    ],
    imageUrl: IMAGES.sinucaBar,
    imageAlt: 'Mesa de sinuca iluminada por luminária clássica em ambiente de bar noturno',
  },
  {
    id: 'historia',
    name: 'Identidade & História da Casa',
    frequency: 'Quinzenal',
    goal: 'Reforçar legitimidade de 1971 e proximidade da gestão João Pedro & Brenda.',
    whatToRecord: [
      'Bastidores da equipe preparando o bar, limpando torneiras e abrindo as portas',
      'Curiosidades reais sobre a trajetória do Doquinhas desde 1971 em Varginha',
      'João Pedro ou Brenda convidando pessoalmente para edições especiais',
    ],
    imageUrl: IMAGES.heroChopp,
    imageAlt: 'Copo de chopp gelado no balcão de madeira com sinuca ao fundo',
  },
];

export const CAPTION_TEMPLATES: CaptionTemplate[] = [
  {
    id: 'open-chopp',
    label: 'Open Chopp Krug (Sexta)',
    occasion: 'Sexta-feira · Oferta + Reserva',
    beforeText:
      'O recado está dado; hoje tem OPEN CHOPP KRUG! ✨ Venha curtir os melhores momentos com a galera! Ambiente descontraído, música boa e aquele atendimento que você já conhece...',
    afterHook:
      '3 horas de Chopp Krug liberado hoje a partir das 20h — e aniversariante da semana não paga. 🍻👇',
    afterBody: `Marca aqui nos comentários quem vai dividir a mesa com você nesta sexta no Doquinhas.

🎤 Karaokê e sinuca rolando a noite toda
📍 Av. do Contorno, 2720 · Varginha/MG
🎂 Vai comemorar? Garanta sua mesa no link da bio antes que lote.`,
  },
  {
    id: 'quinta-karaoke',
    label: 'Quinta do Karaokê & Sinuca',
    occasion: 'Quinta-feira · Happy Hour & Palco',
    beforeText:
      'Quinta-feira é dia de Doquinhas! Ambiente top, chopp gelado, porções deliciosas e música para você aproveitar com seus amigos...',
    afterHook:
      'Quinta é dia de escolher sua música no karaokê antes que a fila cresça e pedir porção saindo da chapa. 🎤🍻',
    afterBody: `Chegue cedo para pegar mesa perto da sinuca e garantir o primeiro chopp trincando.

🕗 A partir das 19h na Av. do Contorno, 2720
📲 Cardápio completo e reservas no link da bio.`,
  },
  {
    id: 'terca-agenda',
    label: 'Terça da Agenda Semanal',
    occasion: 'Toda Terça-feira · Programação Fixa',
    beforeText:
      'Confira a nossa programação completa da semana aqui no Doquinhas Bar! Temos diversas atrações esperando por você...',
    afterHook:
      'Sua semana em Varginha já tem roteiro: salva este post para combinar o grupo no WhatsApp. 👇',
    afterBody: `• QUINTA: Karaokê livre + sinuca + porções na chapa
• SEXTA: Open Chopp Krug (20h às 23h) + Karaokê
• SÁBADO: Festa especial — ingressos no link da bio

🎂 Aniversariante da semana ganha Open Chopp. Reserve sua mesa pelo WhatsApp.`,
  },
  {
    id: 'festa-sabado',
    label: 'Festa de Sábado (Collab)',
    occasion: 'Sábado · Evento Segmentado',
    beforeText:
      'Sábado vai ser inesquecível no Doquinhas! Não fique de fora desse mega evento com grandes atrações e muita energia positiva...',
    afterHook:
      'Sábado a pista do Doquinhas muda de ritmo: lote promocional disponível até sexta às 22h. 🎟️',
    afterBody: `Line-up confirmado, som de pista e casa aberta a partir das 22h.

🎟️ Garanta seu ingresso antecipado direto em doquinhas.com/ingressos (link na bio)
📍 Av. do Contorno, 2720 · Varginha/MG`,
  },
];

export const INITIAL_ACTION_TASKS: ActionTask[] = [
  {
    id: 'w1-1',
    week: 1,
    weekTitle: 'Semana 1',
    focus: 'Arrumar a Casa (Conversão)',
    title: 'Atualizar Bio do @doquinhasbar',
    detail: 'Remover "assista aos stories", corrigir "drink’s" e destacar Open Chopp para aniversariantes na linha 4.',
    done: false,
  },
  {
    id: 'w1-2',
    week: 1,
    weekTitle: 'Semana 1',
    focus: 'Arrumar a Casa (Conversão)',
    title: 'Enxugar Destaques de 13 para 6 fixos',
    detail: 'Arquivar eventos passados e manter apenas Agenda, Cardápio, Aniversários, Karaokê & Sinuca, Avaliações e Info & Local.',
    done: false,
  },
  {
    id: 'w1-3',
    week: 1,
    weekTitle: 'Semana 1',
    focus: 'Arrumar a Casa (Conversão)',
    title: 'Unificar Link da Bio em doquinhas.com/links',
    detail: 'Substituir o título padrão do Canva ("Tech & Gaming...") e reordenar os 5 botões priorizando Reserva/Aniversário.',
    done: false,
  },
  {
    id: 'w1-4',
    week: 1,
    weekTitle: 'Semana 1',
    focus: 'Arrumar a Casa (Conversão)',
    title: 'Configurar mensagem padrão no WhatsApp de reservas',
    detail: 'Criar link wa.me pré-preenchido com data e número de convidados para facilitar fechamento.',
    done: false,
  },
  {
    id: 'w2-1',
    week: 2,
    weekTitle: 'Semana 2',
    focus: 'Captação de Acervo Visual',
    title: 'Gravar 4 clipes verticais de Chopp Krug e Drinks',
    detail: 'Clipes de 5s com celular na vertical, lente limpa, focando colarinho e condensação no copo.',
    done: false,
  },
  {
    id: 'w2-2',
    week: 2,
    weekTitle: 'Semana 2',
    focus: 'Captação de Acervo Visual',
    title: 'Gravar 3 clipes da chapa e porções saindo quentes',
    detail: 'Captar som ambiente do chiado e fumaça antes de ir para a mesa.',
    done: false,
  },
  {
    id: 'w2-3',
    week: 2,
    weekTitle: 'Semana 2',
    focus: 'Captação de Acervo Visual',
    title: 'Gravar 3 clipes rápidos de Sinuca e Karaokê',
    detail: 'Duetos animados e refrão com a casa cantando junto (com consentimento dos clientes).',
    done: false,
  },
  {
    id: 'w3-1',
    week: 3,
    weekTitle: 'Semana 3',
    focus: 'Novos Fixados & Ritmo',
    title: 'Publicar e fixar Reels "Uma noite no Doquinhas em 15s"',
    detail: 'Substituir o segundo post fixado usando o acervo captado na Semana 2.',
    done: false,
  },
  {
    id: 'w3-2',
    week: 3,
    weekTitle: 'Semana 3',
    focus: 'Novos Fixados & Ritmo',
    title: 'Publicar e fixar Carrossel de Aniversários + Programação',
    detail: 'Terceiro post fixado explicando o Open Chopp gratuito e a grade Quinta/Sexta/Sábado.',
    done: false,
  },
  {
    id: 'w3-3',
    week: 3,
    weekTitle: 'Semana 3',
    focus: 'Novos Fixados & Ritmo',
    title: 'Instaurar a "Terça da Agenda" + novas legendas',
    detail: 'Publicar programação semanal toda terça usando a regra das 2 primeiras linhas com gancho direto.',
    done: false,
  },
  {
    id: 'w4-1',
    week: 4,
    weekTitle: 'Semana 4',
    focus: 'Expansão & Prova Social',
    title: 'Ativar 1 Collab com criador local de Varginha',
    detail: 'Convidar perfil de gastronomia/rolês ou humor universitário na quinta/sexta para Reels em Collab.',
    done: false,
  },
  {
    id: 'w4-2',
    week: 4,
    weekTitle: 'Semana 4',
    focus: 'Expansão & Prova Social',
    title: 'Implantar QR Code de avaliação Google nas mesas',
    detail: 'Display discreto nas mesas + atualização do destaque Avaliações com os novos prints.',
    done: false,
  },
  {
    id: 'w4-3',
    week: 4,
    weekTitle: 'Semana 4',
    focus: 'Expansão & Prova Social',
    title: 'Enviar convite personalizado para aniversariantes',
    detail: 'Entregar arte "Meu aniversário é no Doquinhas!" no WhatsApp no ato da reserva para repost nos Stories.',
    done: false,
  },
];

export const INITIAL_KPI_LOG: KpiEntry[] = [
  {
    id: 'baseline',
    monthLabel: 'Linha de Base (Atual)',
    linkClicks: 145,
    birthdayBookings: 6,
    sharesAndSaves: 18,
    nonFollowerReachPct: 22,
    note: 'Antes da unificação do link e migração para vídeos curtos.',
  },
  {
    id: 'meta-mes-1',
    monthLabel: 'Meta Mês 1 (Pós-Ajustes)',
    linkClicks: 310,
    birthdayBookings: 14,
    sharesAndSaves: 45,
    nonFollowerReachPct: 42,
    note: 'Após atualização da Bio, destaques enxutos e Terça da Agenda.',
  },
];
