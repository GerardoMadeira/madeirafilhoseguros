export const business = {
  name: 'Madeira Filho Seguros',
  phoneDisplay: '(11) 94791-0440',
  phoneNumber: '+5511947910440',
  whatsappMessage: 'Olá! Gostaria de solicitar uma cotação de seguro.',
  email: 'gerardo@madeirafilhoseguros.com.br',
  serviceAreas: ['São Paulo', 'Todo o Brasil'],
  coverageLabel: 'São Paulo e todo o Brasil',
  hours: 'Horário comercial',
  logoPath: 'images/logo-madeira-filho.webp',
  faviconPath: 'images/favicon-mf.webp',
};

export const phoneHref = `tel:${business.phoneNumber}`;
export const emailHref = `mailto:${business.email}`;
export const whatsappUrl = `https://wa.me/${business.phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(business.whatsappMessage)}`;

export const solutions = [
  { number: '01', name: 'Seguro Auto', description: 'Proteção pensada para acompanhar você em cada trajeto.' },
  { number: '02', name: 'Seguro Residencial', description: 'Mais tranquilidade para cuidar do seu espaço.' },
  { number: '03', name: 'Seguro Empresarial', description: 'Soluções para apoiar a proteção do seu negócio.' },
  { number: '04', name: 'Seguro de Vida', description: 'Cuidado e proteção para você e quem importa.' },
  { number: '05', name: 'Seguro de Saúde', description: 'Opções de proteção para a sua saúde.' },
  { number: '06', name: 'Responsabilidade Civil', description: 'Proteção para responsabilidades relacionadas à sua atividade.' },
  { number: '07', name: 'Seguro de Equipamentos', description: 'Proteção para equipamentos importantes no seu dia a dia.' },
  { number: '08', name: 'Seguro Condomínio', description: 'Apoio à proteção das áreas e estruturas do condomínio.' },
];

export const differentials = [
  { number: '01', icon: '◌', title: 'Atendimento próximo', description: 'Uma conversa atenta para entender o que você precisa.' },
  { number: '02', icon: '⌁', title: 'Orientação clara', description: 'Apoio para compreender coberturas e opções disponíveis.' },
  { number: '03', icon: '◇', title: 'Soluções adequadas', description: 'Busca por alternativas alinhadas ao seu perfil.' },
  { number: '04', icon: 'arrow', title: 'Acompanhamento', description: 'Suporte ao longo da vigência e na renovação.' },
];

export const steps = [
  { number: '01', title: 'Você nos conta', description: 'Compartilha o que precisa proteger e suas prioridades.' },
  { number: '02', title: 'Entendemos seu perfil', description: 'Avaliamos suas necessidades para orientar a busca.' },
  { number: '03', title: 'Apresentamos opções', description: 'Conheça as alternativas disponíveis para o seu perfil.' },
  { number: '04', title: 'Seguimos ao seu lado', description: 'Conte com acompanhamento durante a vigência do seguro.' },
];
