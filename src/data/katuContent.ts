export type ServiceCategory = 'all' | 'movimento' | 'bem-estar';

export interface ClinicService {
  index: string;
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  details: string;
}

export interface ClinicPhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
  orientation: 'landscape' | 'portrait';
}

export const KATU_LINKS = {
  website: 'https://katubemestar.seufisio.site/',
  scheduling: 'https://katubemestar.seufisio.site/#agendamento',
  instagram: 'https://instagram.com/katucuidadoebemestar',
  instagramHandle: '@katucuidadoebemestar',
  whatsapp: 'https://wa.me/5519995864721',
  phoneDisplay: '+55 (19) 99586-4721',
  email: 'katubemestar@gmail.com',
  addressLine: 'Avenida Dr. Carlos de Campos, 810',
  neighborhoodCity: 'Vila Industrial, Campinas - SP',
  fullAddress: 'Avenida Dr. Carlos de Campos, 810 — Vila Industrial, Campinas - SP',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Avenida+Dr+Carlos+de+Campos+810+Vila+Industrial+Campinas+SP',
} as const;

export const VISUAL_ASSETS = {
  heroFarewell: '/src/assets/images/hero_farewell_journey_1796071582930.jpg',
  reception: '/assets/aistudio/IMG-20261201-WA0023_c1311b13.jpg',
  pilatesStudio: '/assets/aistudio/IMG-20261201-WA0022_f51483e4.jpg',
  facade: '/assets/aistudio/IMG-20261201-WA0026_6aa9d527.jpg',
  nailRoom: '/assets/aistudio/IMG-20261201-WA0030_1217eaf5.jpg',
  lashesRoom: '/assets/aistudio/IMG-20261201-WA0027_54ad06d6.jpg',
} as const;

export const CLINIC_PHOTOS: ClinicPhoto[] = [
  {
    id: 'recepcao',
    src: VISUAL_ASSETS.reception,
    title: 'Recepção Katu',
    subtitle: 'Ambiente acolhedor logo na entrada da clínica',
    alt: 'Recepção real da clínica Katu Cuidado e Bem Estar com parede verde sálvia e logotipo dourado',
    orientation: 'landscape',
  },
  {
    id: 'pilates',
    src: VISUAL_ASSETS.pilatesStudio,
    title: 'Estúdio de Pilates',
    subtitle: 'Aparelhos completos em espaço amplo e iluminado',
    alt: 'Sala real de Pilates da clínica Katu equipada com Cadillac, Reformer, Barrel e Chair',
    orientation: 'landscape',
  },
  {
    id: 'fachada',
    src: VISUAL_ASSETS.facade,
    title: 'Fachada na Vila Industrial',
    subtitle: 'Avenida Dr. Carlos de Campos, 810 — fácil acesso em Campinas',
    alt: 'Fachada real da clínica Katu Cuidado e Bem Estar na esquina da Avenida Dr. Carlos de Campos, 810 em Campinas',
    orientation: 'landscape',
  },
  {
    id: 'cilios',
    src: VISUAL_ASSETS.lashesRoom,
    title: 'Sala de Cílios e Sobrancelhas',
    subtitle: 'Espaço reservado e confortável para cuidados com o olhar',
    alt: 'Sala real de cílios e sobrancelhas da clínica Katu com maca ergonômica e iluminação dedicada',
    orientation: 'portrait',
  },
  {
    id: 'nails',
    src: VISUAL_ASSETS.nailRoom,
    title: 'Sala de Nail Designer',
    subtitle: 'Manicure, pedicure, esmaltação em gel e alongamentos',
    alt: 'Sala real de Nail Designer Tatiana Mariuzzo na clínica Katu com esmalteria completa',
    orientation: 'portrait',
  },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    index: '01.',
    id: 'pilates',
    title: 'Pilates Clínico',
    category: 'movimento',
    categoryLabel: 'Movimento e Reabilitação',
    summary: 'Aulas personalizadas com fisioterapeutas especializados, respeitando o seu ritmo e objetivo.',
    details:
      'Na Katu, cada aula de Pilates é planejada de forma individualizada para promover força, postura, mobilidade e equilíbrio em todas as fases da vida.',
  },
  {
    index: '02.',
    id: 'fisioterapia',
    title: 'Fisioterapia Especializada',
    category: 'movimento',
    categoryLabel: 'Movimento e Reabilitação',
    summary: 'Alívio de dores musculoesqueléticas, recuperação de lesões e retorno seguro à rotina.',
    details:
      'Atendimento conduzido por fisioterapeutas pós-graduados em ortopedia e trauma, com avaliação criteriosa para restaurar movimento, autonomia e bem-estar.',
  },
  {
    index: '03.',
    id: 'massagem-relaxante',
    title: 'Massagem Relaxante',
    category: 'bem-estar',
    categoryLabel: 'Bem-estar e Estética',
    summary: 'Manobras suaves e rítmicas para reduzir a tensão muscular e aliviar o estresse da rotina.',
    details:
      'Um convite ao desligamento total em um ambiente calmo e preparado para melhorar a circulação, renovar as energias e devolver leveza ao corpo.',
  },
  {
    index: '04.',
    id: 'estetica',
    title: 'Estética Facial e Corporal',
    category: 'bem-estar',
    categoryLabel: 'Bem-estar e Estética',
    summary: 'Protocolos que unem resultados reais, revitalização e um momento genuíno de autocuidado.',
    details:
      'Tratamentos desenhados para respeitar a sua individualidade — da revitalização facial ao cuidado corporal — valorizando saúde, vitalidade e autoestima.',
  },
  {
    index: '05.',
    id: 'cilios-sobrancelhas',
    title: 'Cílios e Sobrancelhas',
    category: 'bem-estar',
    categoryLabel: 'Bem-estar e Estética',
    summary: 'Sala dedicada ao design de sobrancelhas e cuidados com cílios com naturalidade e conforto.',
    details:
      'Atendimento em ambiente reservado e acolhedor, pensado para realçar o olhar com técnicas delicadas, higiene rigorosa e respeito aos seus traços.',
  },
  {
    index: '06.',
    id: 'nail-designer',
    title: 'Nail Designer',
    category: 'bem-estar',
    categoryLabel: 'Bem-estar e Estética',
    summary: 'Do cuidado clássico de manicure e pedicure à esmaltação em gel e alongamentos naturais.',
    details:
      'Espaço próprio de esmalteria e acabamento cuidadoso que une resistência, higiene e naturalidade para completar o seu momento de cuidado na clínica.',
  },
];
