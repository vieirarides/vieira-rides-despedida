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
  clinicSpace: '/src/assets/images/katu_clinic_space_1796071583834.jpg',
  wellnessCare: '/src/assets/images/katu_wellness_care_1796071581735.jpg',
} as const;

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
    id: 'medicina-chinesa',
    title: 'Medicina Chinesa',
    category: 'movimento',
    categoryLabel: 'Movimento e Reabilitação',
    summary: 'Abordagem integrativa focada no reequilíbrio do corpo, da mente e da qualidade de vida.',
    details:
      'Integrada aos demais cuidados da clínica para tratar desconfortos físicos e sobrecargas do dia a dia de maneira completa e acolhedora.',
  },
  {
    index: '04.',
    id: 'massagem-relaxante',
    title: 'Massagem Relaxante',
    category: 'bem-estar',
    categoryLabel: 'Bem-estar e Estética',
    summary: 'Manobras suaves e rítmicas para reduzir a tensão muscular e aliviar o estresse da rotina.',
    details:
      'Um convite ao desligamento total em um ambiente calmo e preparado para melhorar a circulação, renovar as energias e devolver leveza ao corpo.',
  },
  {
    index: '05.',
    id: 'estetica',
    title: 'Estética Facial e Corporal',
    category: 'bem-estar',
    categoryLabel: 'Bem-estar e Estética',
    summary: 'Protocolos que unem resultados reais, revitalização e um momento genuíno de autocuidado.',
    details:
      'Tratamentos desenhados para respeitar a sua individualidade — da revitalização facial ao cuidado corporal — valorizando saúde, vitalidade e autoestima.',
  },
  {
    index: '06.',
    id: 'nail-designer',
    title: 'Nail Designer',
    category: 'bem-estar',
    categoryLabel: 'Bem-estar e Estética',
    summary: 'Do cuidado clássico de manicure e pedicure à esmaltação em gel e alongamentos naturais.',
    details:
      'Acabamento cuidadoso que une resistência, higiene rigorosa e naturalidade para completar o seu momento de cuidado na clínica.',
  },
];
