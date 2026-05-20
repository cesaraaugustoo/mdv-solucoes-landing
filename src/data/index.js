// ─── WhatsApp ─────────────────────────────────────────────────────────────────
export const WHATSAPP_NUMBER = '5531975106562';
export const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Gostaria de saber mais sobre o Crédito Consignado CLT da MDV Soluções.'
);
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

// ─── Stats ─────────────────────────────────────────────────────────────────────
export const STATS = [
  { value: 5000, suffix: '+', prefix: '', label: 'Clientes Atendidos' },
  { value: 10, suffix: ' Mi+', prefix: 'R$ ', label: 'em Crédito Liberado' },
  { value: 98, suffix: '%', prefix: '', label: 'Taxa de Satisfação' },
  { value: 24, suffix: 'h', prefix: '', label: 'Aprovação Média' },
];

// ─── Benefits ─────────────────────────────────────────────────────────────────
export const BENEFITS = [
  {
    icon: 'Zap',
    title: 'Aprovação Ultra-Rápida',
    description: 'Análise automatizada e resposta em minutos. Sem burocracia, sem filas, sem perda de tempo.',
    gradient: 'from-blue-500 to-blue-700',
    glow: 'rgba(59,130,246,0.25)',
  },
  {
    icon: 'Banknote',
    title: 'Dinheiro na Conta em até 24h',
    description: 'Após aprovação e assinatura, o valor é depositado diretamente na sua conta bancária.',
    gradient: 'from-emerald-500 to-emerald-700',
    glow: 'rgba(16,185,129,0.25)',
  },
  {
    icon: 'TrendingDown',
    title: 'As Menores Taxas do Mercado',
    description: 'Consignado CLT com taxas a partir de 1,29% a.m. Parcelas que realmente cabem no bolso.',
    gradient: 'from-violet-500 to-violet-700',
    glow: 'rgba(139,92,246,0.25)',
  },
  {
    icon: 'Smartphone',
    title: 'Processo 100% Digital',
    description: 'Do pedido à contratação, tudo pelo celular. Sem precisar sair de casa ou comparecer a agências.',
    gradient: 'from-orange-500 to-orange-700',
    glow: 'rgba(249,115,22,0.25)',
  },
  {
    icon: 'Headphones',
    title: 'Atendimento Humanizado',
    description: 'Especialistas reais disponíveis para tirar cada dúvida e guiá-lo pelo melhor caminho.',
    gradient: 'from-pink-500 to-pink-700',
    glow: 'rgba(236,72,153,0.25)',
  },
  {
    icon: 'ShieldCheck',
    title: 'Segurança Certificada',
    description: 'Seus dados protegidos com criptografia de nível bancário. LGPD em plena conformidade.',
    gradient: 'from-cyan-500 to-cyan-700',
    glow: 'rgba(6,182,212,0.25)',
  },
];

// ─── Steps ─────────────────────────────────────────────────────────────────────
export const STEPS = [
  {
    number: '01',
    icon: 'Calculator',
    title: 'Faça Sua Simulação',
    description: 'Informe seus dados básicos e simule o valor desejado. Gratuito e sem compromisso.',
  },
  {
    number: '02',
    icon: 'FileText',
    title: 'Envie os Documentos',
    description: 'Envie seus documentos de forma totalmente digital pelo WhatsApp ou portal seguro.',
  },
  {
    number: '03',
    icon: 'Search',
    title: 'Análise Expressa',
    description: 'Nossa equipe analisa sua proposta com agilidade e retorna com a resposta em minutos.',
  },
  {
    number: '04',
    icon: 'CheckCircle',
    title: 'Crédito na Conta',
    description: 'Aprovado! O valor é depositado na sua conta em até 24 horas úteis.',
  },
];

// ─── Differentials ────────────────────────────────────────────────────────────
export const DIFFERENTIALS = [
  {
    icon: 'Award',
    title: 'Especialistas em Consignado CLT',
    description: 'Equipe altamente qualificada e dedicada exclusivamente ao crédito consignado privado para CLT.',
  },
  {
    icon: 'Lock',
    title: 'Proteção Total dos Dados',
    description: 'Sistema de segurança com criptografia de nível bancário. Sua privacidade é nossa prioridade.',
  },
  {
    icon: 'Eye',
    title: 'Transparência Total',
    description: 'Sem letras miúdas, sem surpresas. Todas as condições apresentadas de forma clara e objetiva.',
  },
  {
    icon: 'Rocket',
    title: 'Tecnologia de Ponta',
    description: 'Plataforma digital moderna que garante uma experiência ágil, segura e sem complicações.',
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    name: 'Carlos Mendonça',
    role: 'Analista de TI',
    avatar: 'CM',
    rating: 5,
    text: 'Processo super rápido e transparente. Em menos de 24h o dinheiro estava na minha conta. Recomendo muito a MDV para todos!',
    avatarGradient: 'from-blue-400 to-blue-600',
  },
  {
    name: 'Ana Paula Santos',
    role: 'Professora Municipal',
    avatar: 'AS',
    rating: 5,
    text: 'Atendimento humanizado de verdade. Me explicaram tudo com paciência e as taxas são as melhores que encontrei no mercado.',
    avatarGradient: 'from-violet-400 to-violet-600',
  },
  {
    name: 'Ricardo Ferreira',
    role: 'Engenheiro Civil',
    avatar: 'RF',
    rating: 5,
    text: 'Fiz tudo pelo celular mesmo. Sem burocracia, sem fila, sem estresse. A MDV é completamente diferente das outras.',
    avatarGradient: 'from-emerald-400 to-emerald-600',
  },
  {
    name: 'Fernanda Lima',
    role: 'Coordenadora de RH',
    avatar: 'FL',
    rating: 5,
    text: 'Segunda vez que uso a MDV. Voltei porque a experiência foi excelente e as condições continuam sendo as melhores.',
    avatarGradient: 'from-pink-400 to-pink-600',
  },
  {
    name: 'Marcos Oliveira',
    role: 'Técnico Especialista',
    avatar: 'MO',
    rating: 5,
    text: 'Aprovado na hora! O processo é rápido, seguro e transparente. Já indiquei para vários colegas de trabalho.',
    avatarGradient: 'from-orange-400 to-orange-600',
  },
  {
    name: 'Juliana Costa',
    role: 'Gerente Administrativa',
    avatar: 'JC',
    rating: 5,
    text: 'Excelente empresa! Profissionalismo, agilidade e as melhores condições. Minha satisfação foi total do início ao fim.',
    avatarGradient: 'from-teal-400 to-teal-600',
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────
export const FAQ_ITEMS = [
  {
    question: 'Quem pode contratar o Crédito Consignado CLT?',
    answer:
      'Trabalhadores com carteira assinada (CLT) em empresas conveniadas podem contratar. É necessário ter vínculo empregatício ativo e renda comprovada. Entre em contato para verificar se sua empresa já está na nossa lista de convênios — é rápido!',
  },
  {
    question: 'Quanto tempo leva para o dinheiro cair na conta?',
    answer:
      'Após a aprovação e a assinatura digital do contrato, o crédito é depositado em até 24 horas úteis diretamente na conta bancária informada. Em muitos casos o processo é ainda mais rápido.',
  },
  {
    question: 'O processo é realmente 100% seguro?',
    answer:
      'Sim! Utilizamos criptografia de ponta a ponta para proteger todos os seus dados. Seguimos integralmente a LGPD e todas as normas do Banco Central do Brasil. Suas informações jamais são compartilhadas sem sua autorização.',
  },
  {
    question: 'Preciso sair de casa para contratar?',
    answer:
      'Não! Todo o processo é 100% digital. Você faz a simulação, envia os documentos e assina o contrato pelo celular ou computador. Não é necessário comparecer a nenhuma agência ou escritório.',
  },
  {
    question: 'Como funciona a análise de crédito?',
    answer:
      'Nossa análise leva em conta seu vínculo empregatício, margem consignável disponível e histórico financeiro. Como o desconto é feito diretamente em folha de pagamento, as taxas são menores e a aprovação é facilitada — mesmo para quem tem restrições no nome.',
  },
  {
    question: 'Quais documentos são necessários?',
    answer:
      'Os documentos básicos são: RG ou CNH, CPF, comprovante de residência atualizado (últimos 3 meses), holerite dos últimos 3 meses e dados bancários. Nossa equipe irá orientá-lo em cada etapa do processo.',
  },
];
