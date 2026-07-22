export type SiteMode = 'demo' | 'production';

export interface BusinessHours {
  days: string;
  open: string;
  close: string;
  isClosed?: boolean;
}

export interface ServiceArea {
  region: string;
  description: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string;
  icon: string;
  benefits: string[];
  process: { step: string; description: string }[];
  cta: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteConfig {
  mode: SiteMode;
  brand: {
    name: string;
    legalName?: string;
    description: string;
    tagline: string;
    logo?: string;
    favicon: string;
  };
  nap: {
    phone: string;
    phoneFormatted: string;
    whatsapp: string;
    whatsappMessage: string;
    email: string;
    address?: {
      street: string;
      neighborhood: string;
      city: string;
      state: string;
      zip: string;
      coordinates?: { lat: number; lng: number };
      mapUrl?: string;
    };
  };
  hours: BusinessHours[];
  areas: ServiceArea[];
  services: Service[];
  faq: FaqItem[];
  cta: {
    primary: string;
    primaryLink: string;
    secondary: string;
    secondaryLink: string;
  };
  seo: {
    canonicalUrl: string;
    socialImage?: string;
    locale: string;
  };
  integrations: {
    formEndpoint?: string;
    scheduleUrl?: string;
    analytics?: {
      cloudflare?: string;
      ga4?: string;
      gtm?: string;
      pixel?: string;
    };
  };
  legal: {
    privacyPolicy: string;
    updatedAt: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
}

export const siteConfig: SiteConfig = {
  mode: 'demo',

  brand: {
    name: 'ClimaCerto Serviços',
    legalName: 'ClimaCerto Serviços Ltda. — ME',
    description:
      'Climatização, manutenção e instalação residencial e comercial na Grande São Paulo. Orçamento rápido e técnicos certificados.',
    tagline: 'Conforto que vem do céu, cuidado que vem da gente.',
    favicon: '/favicon.svg',
  },

  nap: {
    phone: '5511999999999',
    phoneFormatted: '(11) 99999-9999',
    whatsapp: '5511999999999',
    whatsappMessage:
      'Olá! Gostaria de solicitar um orçamento sem compromisso.',
    email: 'contato@climacerto.com.br',
    address: {
      street: 'Rua das Climatizações, 123',
      neighborhood: 'Centro',
      city: 'São Paulo',
      state: 'SP',
      zip: '01001-000',
      coordinates: { lat: -23.55052, lng: -46.63331 },
      mapUrl: 'https://maps.app.goo.gl/example',
    },
  },

  hours: [
    { days: 'Segunda a Sexta', open: '08:00', close: '18:00' },
    { days: 'Sábado', open: '08:00', close: '13:00' },
    { days: 'Domingo', open: '', close: '', isClosed: true },
  ],

  areas: [
    {
      region: 'São Paulo — Zona Sul',
      description:
        'Atendemos bairros como Centro, Vila Mariana, Saúde, Jabaquara e adjacências.',
    },
    {
      region: 'São Paulo — Zona Oeste',
      description:
        'Pinheiros, Butantã, Morumbi, Vila Sônia e região.',
    },
    {
      region: 'Grande São Paulo',
      description:
        'São Bernardo, Santo André, São Caetano, Diadema e municípios próximos.',
    },
  ],

  services: [
    {
      slug: 'instalacao-ar-condicionado',
      title: 'Instalação de Ar Condicionado',
      summary:
        'Instalação profissional com técnicos certificados e garantia de serviço.',
      description:
        'Realizamos a instalação de aparelhos de ar condicionado split, cassete, multi-split e janela. Toda instalação segue as normas técnicas vigentes, com teste de funcionamento, vedação e orientação de uso.',
      icon: 'snowflake',
      benefits: [
        'Técnicos certificados e treinados',
        'Garantia de até 12 meses sobre o serviço',
        'Instalação em até 48 horas',
        'Orçamento sem compromisso',
      ],
      process: [
        { step: '1. Diagnóstico', description: 'Visitamos o local para avaliar o ambiente e as necessidades.' },
        { step: '2. Proposta', description: 'Enviamos o orçamento detalhado com todas as opções.' },
        { step: '3. Instalação', description: 'Profissionais realizam a instalação com segurança e limpeza.' },
        { step: '4. Garantia', description: 'Entregamos o termo de garantia e orientações de uso.' },
      ],
      cta: 'Solicitar instalação',
    },
    {
      slug: 'manutencao-ar-condicionado',
      title: 'Manutenção de Ar Condicionado',
      summary:
        'Manutenção preventiva e corretiva para aumentar a vida útil do seu equipamento.',
      description:
        'Oferecemos manutenção preventiva (limpeza, verificação de gás, componentes elétricos) e corretiva (troca de peças, reparos). A manutenção regular reduz o consumo de energia e evita quebras inesperadas.',
      icon: 'tool',
      benefits: [
        'Aumento da vida útil do equipamento',
        'Redução do consumo de energia',
        'Prevenção de quebras emergenciais',
        'Relatório técnico detalhado',
      ],
      process: [
        { step: '1. Agendamento', description: 'Escolha o melhor dia e horário para a visita.' },
        { step: '2. Inspeção', description: 'Verificamos todas as partes do aparelho.' },
        { step: '3. Serviço', description: 'Realizamos limpeza, ajustes e troca de peças se necessário.' },
        { step: '4. Recomendações', description: 'Orientações para manter o aparelho funcionando bem.' },
      ],
      cta: 'Agendar manutenção',
    },
    {
      slug: 'higienizacao-ar-condicionado',
      title: 'Higienização de Ar Condicionado',
      summary:
        'Limpeza profunda que elimina ácaros, fungos e bactérias do seu aparelho.',
      description:
        'A higienização vai além da limpeza comum: removemos sujeira acumulada, aplicamos produtos bactericidas e fungicidas, e deixamos o ar mais puro para ambientes residenciais e comerciais.',
      icon: 'sparkles',
      benefits: [
        'Eliminação de ácaros e fungos',
        'Ar mais puro e saudável',
        'Eliminação de odores',
        'Recomendado para alérgicos e crianças',
      ],
      process: [
        { step: '1. Avaliação', description: 'Identificamos o nível de sujeira e contaminantes.' },
        { step: '2. Higienização', description: 'Aplicamos produtos específicos com equipamento profissional.' },
        { step: '3. Enxágue e secagem', description: 'Removemos resíduos e secamos completamente.' },
        { step: '4. Verificação', description: 'Testamos o funcionamento e a qualidade do ar.' },
      ],
      cta: 'Solicitar higienização',
    },
  ],

  faq: [
    {
      question: 'Qual é o prazo médio para instalação?',
      answer:
        'Em geral, realizamos a instalação em até 48 horas após a aprovação do orçamento. Para projetos mais complexos, o prazo pode ser combinado previamente.',
    },
    {
      question: 'Vocês atendem em domicílio?',
      answer:
        'Sim, atendemos em residências, comércios e condomínios em toda a Grande São Paulo. Consulte nossa página de áreas atendidas para mais detalhes.',
    },
    {
      question: 'Qual a diferença entre manutenção preventiva e corretiva?',
      answer:
        'A manutenção preventiva é feita periodicamente para evitar problemas (limpeza, verificação de gás, componentes). A corretiva é realizada quando o aparelho já apresenta defeito ou quebra.',
    },
    {
      question: 'Vocês vendem peças ou apenas o serviço?',
      answer:
        'Trabalhamos com serviço especializado. As peças necessárias podem ser adquiridas por conta do cliente ou podemos indicar fornecedores de confiança.',
    },
    {
      question: 'O orçamento é cobrado?',
      answer:
        'Não. O orçamento é gratuito e sem compromisso. Apenas em casos de visita muito distante ou horário especial podemos combinar uma taxa de deslocamento.',
    },
  ],

  cta: {
    primary: 'Solicitar Orçamento',
    primaryLink: '/contato',
    secondary: 'Fale Conosco',
    secondaryLink: 'https://wa.me/5511999999999',
  },

  seo: {
    canonicalUrl: 'https://www.climacerto.com.br',
    locale: 'pt_BR',
  },

  integrations: {
    scheduleUrl: '',
    analytics: {},
  },

  legal: {
    privacyPolicy:
      'Esta é uma política de privacidade modelo para demonstração. Substitua pelo texto jurídico adequado antes da publicação.',
    updatedAt: '21/07/2026',
  },

  navigation: [
    { label: 'Início', href: '/' },
    { label: 'Serviços', href: '/servicos' },
    { label: 'Empresa', href: '/empresa' },
    { label: 'Áreas Atendidas', href: '/areas' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contato', href: '/contato' },
  ],
};