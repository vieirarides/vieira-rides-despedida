import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Expand,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';
import { KatuEmblem } from './components/KatuEmblem';
import { ResilientImage } from './components/ResilientImage';
import {
  CLINIC_PHOTOS,
  CLINIC_SERVICES,
  KATU_LINKS,
  VISUAL_ASSETS,
  type ClinicPhoto,
  type ServiceCategory,
} from './data/katuContent';

const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Todos os cuidados' },
  { id: 'movimento', label: 'Movimento e Reabilitação' },
  { id: 'bem-estar', label: 'Bem-estar e Estética' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const [expandedServiceId, setExpandedServiceId] = useState<string>('pilates');
  const [activePhoto, setActivePhoto] = useState<ClinicPhoto | null>(null);
  const [addressCopied, setAddressCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const visibleServices =
    selectedCategory === 'all'
      ? CLINIC_SERVICES
      : CLINIC_SERVICES.filter((service) => service.category === selectedCategory);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(KATU_LINKS.fullAddress);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2400);
    } catch {
      setAddressCopied(false);
    }
  };

  const handleCopyShareLink = async () => {
    const shareText = `A Vieira Rides encerrou as atividades e agora estamos na Katu Cuidado e Bem Estar! Conheça nosso espaço: ${KATU_LINKS.website}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Vieira Rides → Katu Cuidado e Bem Estar',
          text: shareText,
          url: KATU_LINKS.website,
        });
        return;
      }
      await navigator.clipboard.writeText(KATU_LINKS.website);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2400);
    } catch {
      try {
        await navigator.clipboard.writeText(KATU_LINKS.website);
        setLinkCopied(true);
        window.setTimeout(() => setLinkCopied(false), 2400);
      } catch {
        setLinkCopied(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8F7] text-[#17221F] flex flex-col">
      {/* Top Bar: strictly 3 zones (Wordmark — 4 concise links — 1 primary CTA) */}
      <header className="sticky top-0 z-30 bg-[#F6F8F7]/92 backdrop-blur-md border-b border-[#DCE5E1]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="font-editorial text-2xl font-semibold tracking-tight text-[#17221F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D6B5E] rounded-sm"
          >
            Vieira Rides
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#50615B]"
          >
            <a
              href="#despedida"
              className="hover:text-[#17221F] hover:underline underline-offset-4 decoration-[#6AA392] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Despedida
            </a>
            <a
              href="#clinica"
              className="hover:text-[#17221F] hover:underline underline-offset-4 decoration-[#6AA392] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Nosso Espaço
            </a>
            <a
              href="#servicos"
              className="hover:text-[#17221F] hover:underline underline-offset-4 decoration-[#6AA392] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Serviços
            </a>
            <a
              href="#localizacao"
              className="hover:text-[#17221F] hover:underline underline-offset-4 decoration-[#6AA392] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Localização
            </a>
          </nav>

          <a
            href={KATU_LINKS.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#3D6B5E] text-white text-sm font-medium hover:bg-[#2E5248] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
          >
            <span>Conhecer a Katu</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="inicio" className="flex-1">
        {/* Hero Section: Editorial Statement + Bespoke 16:9 Journey-to-Sanctuary Artwork */}
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#50615B] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Campinas ↔ São Paulo</span>
              <span aria-hidden="true">·</span>
              <span>Encerramento das atividades</span>
              <span aria-hidden="true">·</span>
              <span>Novembro de 2026</span>
            </p>

            <h1
              className="mt-4 font-editorial font-semibold text-[#17221F] tracking-[-0.015em] leading-[1.06] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.45rem, 4.4vw, 3.85rem)' }}
            >
              Fim da estrada para a Vieira Rides. Um novo caminho na Katu.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-[#43534D] max-w-[64ch]">
              É com grande satisfação (eu sei que somente para mim, hahaha) que encerro oficialmente
              as viagens entre Campinas e São Paulo para trabalhar ao lado da minha esposa na nossa
              clínica, a <strong className="font-semibold text-[#17221F]">Katu Cuidado e Bem Estar</strong>.
              Todos os passageiros e amigos de estrada estão convidados a conhecer o nosso espaço.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={KATU_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#3D6B5E] text-white text-[15px] font-medium hover:bg-[#2E5248] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
              >
                <span>Acessar o site da Katu</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#despedida"
                className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-lg border border-[#DCE5E1] bg-white text-[#17221F] text-[15px] font-medium hover:bg-[#EDF3F0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
              >
                Ler o recado aos passageiros
              </a>
            </div>
          </div>

          {/* Dominant Visual Focal Anchor: Bespoke Artwork */}
          <figure className="mt-10 sm:mt-12">
            <div className="overflow-hidden rounded-2xl border border-[#DCE5E1] bg-white">
              <ResilientImage
                src={VISUAL_ASSETS.heroFarewell}
                alt="Arte editorial retratando a transição da estrada entre Campinas e São Paulo para as portas abertas da clínica Katu Cuidado e Bem Estar"
                fallbackLabel="Da estrada para a Katu Cuidado e Bem Estar"
                className="w-full aspect-[16/9] object-cover block"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#50615B]">
              <span>
                Da rotina nas rodovias entre Campinas e São Paulo para as portas abertas da nossa clínica na Vila Industrial.
              </span>
              <span className="text-[#3D6B5E] font-medium whitespace-nowrap">
                katubemestar.seufisio.site
              </span>
            </figcaption>
          </figure>
        </section>

        {/* Section 2: Farewell Letter to Passengers + Real Clinic Reception Photo */}
        <section
          id="despedida"
          className="border-t border-[#DCE5E1] bg-white py-16 sm:py-24"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left: The Heartfelt Letter */}
              <article className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#DCE5E1] bg-[#F6F8F7] p-7 sm:p-10">
                <div>
                  <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#DCE5E1]">
                    <p className="text-[13px] font-medium text-[#50615B]">
                      Recado aos passageiros · 19 de novembro de 2026
                    </p>
                    <KatuEmblem className="w-9 h-9 shrink-0" />
                  </div>

                  <h2 className="mt-7 font-editorial text-3xl sm:text-4xl font-semibold text-[#17221F] leading-tight [text-wrap:balance]">
                    Muito obrigado por toda a jornada até aqui.
                  </h2>

                  <div className="mt-6 space-y-4 text-[16px] leading-[1.72] text-[#2F3D38] max-w-[65ch]">
                    <p>Olá, pessoal!</p>
                    <p>
                      É com grande satisfação (eu sei que somente para mim) que informo o fim das
                      atividades da <strong className="font-semibold text-[#17221F]">Vieira Rides</strong> —
                      HAHAHAHAH.
                    </p>
                    <p>
                      Depois de tantas manhãs, voltas de fim de tarde e boas conversas no trajeto
                      Campinas–São Paulo–Campinas, o sistema de caronas está oficialmente
                      descontinuado. A partir de agora, vou trabalhar com minha esposa em nossa
                      clínica, a <strong className="font-semibold text-[#17221F]">Katu Cuidado e Bem Estar</strong>.
                    </p>
                    <p>
                      Todos vocês estão convidados a vir conhecer o nosso espaço, tomar um café e
                      cuidar da saúde por lá. Muito obrigado a todos — foi um enorme prazer conhecer
                      cada um de vocês!
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#DCE5E1] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-editorial italic text-2xl font-semibold text-[#3D6B5E]">
                      “Que a Força esteja com todos vocês!”
                    </p>
                    <p className="mt-1 text-sm text-[#50615B]">
                      Daniel Vieira · Ex-piloto da rota CPS ↔ SP
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-[#DCE5E1] bg-white text-[#17221F] text-sm font-medium hover:bg-[#EDF3F0] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                  >
                    {linkCopied ? (
                      <>
                        <Check className="w-4 h-4 text-[#3D6B5E]" aria-hidden="true" />
                        <span>Link da Katu copiado</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4 text-[#3D6B5E]" aria-hidden="true" />
                        <span>Compartilhar convite</span>
                      </>
                    )}
                  </button>
                </div>
              </article>

              {/* Right: Clinic Invitation Card featuring Real Reception Photo */}
              <div className="lg:col-span-5 flex flex-col rounded-2xl border border-[#DCE5E1] bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setActivePhoto(CLINIC_PHOTOS[0])}
                  className="relative group flex-1 min-h-[260px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3D6B5E]"
                  aria-label="Ampliar foto da recepção da Katu Cuidado e Bem Estar"
                >
                  <ResilientImage
                    src={VISUAL_ASSETS.reception}
                    alt="Recepção real da clínica Katu Cuidado e Bem Estar com parede verde sálvia e logotipo dourado"
                    fallbackLabel="Recepção Katu Cuidado e Bem Estar"
                    className="w-full h-full object-cover object-center block transition-transform duration-200 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#17221F]/75 text-white text-xs font-medium backdrop-blur-xs">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ver foto</span>
                  </span>
                </button>
                <div className="p-6 sm:p-7 border-t border-[#DCE5E1] bg-white">
                  <p className="text-[13px] font-medium text-[#50615B]">
                    Nosso novo destino · Vila Industrial, Campinas
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-[28px] font-semibold text-[#17221F] leading-snug">
                    Katu Cuidado e Bem Estar
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#43534D]">
                    Pilates, Fisioterapia, Massagem Relaxante, Estética, Cílios e Sobrancelhas e
                    Nail Designer em um espaço feito para desacelerar.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={KATU_LINKS.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#3D6B5E] text-white text-sm font-medium hover:bg-[#2E5248] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                    >
                      <span>Visitar site oficial</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                    <a
                      href={KATU_LINKS.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#DCE5E1] text-[#17221F] text-sm font-medium hover:bg-[#EDF3F0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                    >
                      <Instagram className="w-4 h-4 text-[#3D6B5E] shrink-0" aria-hidden="true" />
                      <span>@katucuidadoebemestar</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: About the Clinic + Authentic Space Gallery */}
        <section id="clinica" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-[13px] font-medium text-[#50615B]">
                Bom · Saudável · Agradável · Bonito
              </p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-[42px] font-semibold text-[#17221F] leading-[1.1] [text-wrap:balance]">
                Cada pessoa é única — e o cuidado também deve ser.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#43534D] max-w-[60ch]">
                Na Katu Cuidado e Bem Estar, unimos conhecimento científico, avaliação
                individualizada e acompanhamento de profissionais especialistas para oferecer um
                atendimento seguro, próximo e adaptado às necessidades reais de cada pessoa.
              </p>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#43534D] max-w-[60ch]">
                Quem pegava a estrada toda semana sabe bem o peso da rotina nas costas e nos
                ombros. Nosso espaço na Vila Industrial reúne movimento, reabilitação e autocuidado
                em salas pensadas para você se sentir bem desde a entrada.
              </p>

              <div className="mt-8 pt-6 border-t border-[#DCE5E1] grid grid-cols-2 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-editorial text-3xl font-semibold text-[#3D6B5E] tabular-nums">
                    {CLINIC_SERVICES.length}
                  </p>
                  <p className="mt-1 text-[13px] text-[#50615B] leading-snug">
                    Especialidades integradas no mesmo espaço
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-3xl font-semibold text-[#3D6B5E]">
                    1:1
                  </p>
                  <p className="mt-1 text-[13px] text-[#50615B] leading-snug">
                    Avaliação individualizada por especialistas
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-editorial text-3xl font-semibold text-[#3D6B5E]">
                    Campinas
                  </p>
                  <p className="mt-1 text-[13px] text-[#50615B] leading-snug">
                    Fácil acesso na Vila Industrial
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActivePhoto(CLINIC_PHOTOS[1])}
              className="lg:col-span-6 relative group overflow-hidden rounded-2xl border border-[#DCE5E1] bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
              aria-label="Ampliar foto real do estúdio de Pilates da Katu"
            >
              <ResilientImage
                src={VISUAL_ASSETS.pilatesStudio}
                alt="Sala real de Pilates da Katu equipada com aparelhos em madeira e estofamento verde"
                fallbackLabel="Estúdio de Pilates da Katu"
                className="w-full h-full min-h-[300px] aspect-[4/3] lg:aspect-auto object-cover object-center block transition-transform duration-200 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">Estúdio de Pilates</p>
                  <p className="text-xs text-white/85">Aparelhos completos em espaço amplo e iluminado</p>
                </div>
                <Expand className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
              </div>
            </button>
          </div>

          {/* Authentic Clinic Spaces Asymmetric Gallery */}
          <div className="mt-14 pt-12 border-t border-[#DCE5E1]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[13px] font-medium text-[#50615B]">
                  Fotos reais da clínica · Vila Industrial, Campinas
                </p>
                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-semibold text-[#17221F]">
                  Conheça cada ambiente da Katu
                </h3>
              </div>
              <p className="text-[13px] text-[#50615B]">
                Clique em qualquer ambiente para ampliar
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Wide Facade Photo */}
              <button
                type="button"
                onClick={() => setActivePhoto(CLINIC_PHOTOS[2])}
                className="md:col-span-6 relative group overflow-hidden rounded-2xl border border-[#DCE5E1] bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
              >
                <ResilientImage
                  src={CLINIC_PHOTOS[2].src}
                  alt={CLINIC_PHOTOS[2].alt}
                  fallbackLabel={CLINIC_PHOTOS[2].title}
                  className="w-full h-[280px] sm:h-[340px] object-cover object-center block transition-transform duration-200 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[15px] font-semibold text-white">{CLINIC_PHOTOS[2].title}</p>
                    <p className="text-xs text-white/85 mt-0.5">{CLINIC_PHOTOS[2].subtitle}</p>
                  </div>
                  <Expand className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                </div>
              </button>

              {/* Portrait Room 1: Cílios e Sobrancelhas */}
              <button
                type="button"
                onClick={() => setActivePhoto(CLINIC_PHOTOS[3])}
                className="md:col-span-3 relative group overflow-hidden rounded-2xl border border-[#DCE5E1] bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
              >
                <ResilientImage
                  src={CLINIC_PHOTOS[3].src}
                  alt={CLINIC_PHOTOS[3].alt}
                  fallbackLabel={CLINIC_PHOTOS[3].title}
                  className="w-full h-[280px] sm:h-[340px] object-cover object-center block transition-transform duration-200 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[15px] font-semibold text-white">{CLINIC_PHOTOS[3].title}</p>
                    <p className="text-xs text-white/85 mt-0.5">{CLINIC_PHOTOS[3].subtitle}</p>
                  </div>
                  <Expand className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                </div>
              </button>

              {/* Portrait Room 2: Nail Designer */}
              <button
                type="button"
                onClick={() => setActivePhoto(CLINIC_PHOTOS[4])}
                className="md:col-span-3 relative group overflow-hidden rounded-2xl border border-[#DCE5E1] bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
              >
                <ResilientImage
                  src={CLINIC_PHOTOS[4].src}
                  alt={CLINIC_PHOTOS[4].alt}
                  fallbackLabel={CLINIC_PHOTOS[4].title}
                  className="w-full h-[280px] sm:h-[340px] object-cover object-center block transition-transform duration-200 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[15px] font-semibold text-white">{CLINIC_PHOTOS[4].title}</p>
                    <p className="text-xs text-white/85 mt-0.5">{CLINIC_PHOTOS[4].subtitle}</p>
                  </div>
                  <Expand className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Section 4: Interactive Services Directory */}
        <section id="servicos" className="border-t border-[#DCE5E1] bg-white py-16 sm:py-24">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DCE5E1]">
              <div>
                <p className="text-[13px] font-medium text-[#50615B]">
                  Nossos serviços · Saúde e autocuidado
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-[40px] font-semibold text-[#17221F] leading-[1.12] [text-wrap:balance]">
                  O que espera por você na Katu
                </h2>
              </div>

              {/* Interactive Segmented Filter Controls */}
              <div
                role="tablist"
                aria-label="Filtrar serviços por área"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EDF3F0] self-start md:self-auto"
              >
                {SERVICE_FILTERS.map((filter) => {
                  const isActive = selectedCategory === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setSelectedCategory(filter.id);
                        const firstMatch =
                          filter.id === 'all'
                            ? CLINIC_SERVICES[0]
                            : CLINIC_SERVICES.find((item) => item.category === filter.id);
                        if (firstMatch) {
                          setExpandedServiceId(firstMatch.id);
                        }
                      }}
                      className={`px-3.5 py-2 min-h-[38px] text-[13px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E] ${
                        isActive
                          ? 'bg-white text-[#17221F] shadow-xs'
                          : 'text-[#50615B] hover:text-[#17221F]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-[#DCE5E1]">
              {visibleServices.map((service) => {
                const isExpanded = expandedServiceId === service.id;
                return (
                  <div key={service.id} className="py-6">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedServiceId(isExpanded ? '' : service.id)
                      }
                      aria-expanded={isExpanded}
                      className="w-full text-left flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3D6B5E] rounded-sm"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="text-sm font-medium text-[#6AA392] tabular-nums shrink-0">
                          {service.index}
                        </span>
                        <h3 className="font-editorial text-2xl sm:text-[28px] font-semibold text-[#17221F] group-hover:text-[#3D6B5E] transition-colors duration-150">
                          {service.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 pl-8 sm:pl-0">
                        <span className="text-[13px] text-[#50615B]">
                          {service.categoryLabel}
                        </span>
                        <span className="text-[13px] font-medium text-[#3D6B5E] whitespace-nowrap shrink-0">
                          {isExpanded ? 'Ocultar' : 'Saiba mais'}
                        </span>
                      </div>
                    </button>

                    <p className="mt-2 pl-8 sm:pl-10 text-[15px] leading-[1.6] text-[#43534D] max-w-[70ch]">
                      {service.summary}
                    </p>

                    {isExpanded && (
                      <div className="mt-4 pl-8 sm:pl-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#EDF3F0]">
                        <p className="text-[15px] leading-[1.65] text-[#2F3D38] max-w-[65ch]">
                          {service.details}
                        </p>
                        <a
                          href={KATU_LINKS.scheduling}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3D6B5E] hover:text-[#2E5248] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          <span>Agendar avaliação</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 5: Location, Direct Channels & Main Redirect Callout */}
        <section id="localizacao" className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="rounded-2xl border border-[#DCE5E1] bg-white p-7 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-medium text-[#50615B]">
                  Localização e contato · Campinas, SP
                </p>
                <h2 className="mt-3 font-editorial text-3xl sm:text-[42px] font-semibold text-[#17221F] leading-[1.1] [text-wrap:balance]">
                  Venha conhecer o nosso espaço de perto.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.68] text-[#43534D] max-w-[52ch]">
                  O site oficial da Katu reúne todos os detalhes sobre aulas, equipe, horários e
                  agendamento online. Esperamos sua visita na Vila Industrial!
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={KATU_LINKS.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#3D6B5E] text-white text-[15px] font-medium hover:bg-[#2E5248] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                  >
                    <span>Ir para katubemestar.seufisio.site</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6 lg:border-l lg:border-[#DCE5E1] lg:pl-10">
                <div>
                  <p className="text-[13px] font-medium text-[#50615B]">Endereço da clínica</p>
                  <p className="mt-1.5 text-[17px] font-semibold text-[#17221F]">
                    {KATU_LINKS.addressLine}
                  </p>
                  <p className="text-[15px] text-[#43534D]">{KATU_LINKS.neighborhoodCity}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={KATU_LINKS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-[#DCE5E1] bg-[#F6F8F7] text-[#17221F] text-sm font-medium hover:bg-[#EDF3F0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                    >
                      <MapPin className="w-4 h-4 text-[#3D6B5E] shrink-0" aria-hidden="true" />
                      <span>Abrir no Google Maps</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-[#DCE5E1] bg-white text-[#17221F] text-sm font-medium hover:bg-[#EDF3F0] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                    >
                      {addressCopied ? (
                        <>
                          <Check className="w-4 h-4 text-[#3D6B5E] shrink-0" aria-hidden="true" />
                          <span>Endereço copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#3D6B5E] shrink-0" aria-hidden="true" />
                          <span>Copiar endereço</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#DCE5E1] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={KATU_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-[#DCE5E1] bg-[#F6F8F7] hover:bg-[#EDF3F0] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                  >
                    <MessageCircle className="w-5 h-5 text-[#3D6B5E] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#50615B]">WhatsApp</p>
                      <p className="text-sm font-medium text-[#17221F] truncate tabular-nums">
                        {KATU_LINKS.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={KATU_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-[#DCE5E1] bg-[#F6F8F7] hover:bg-[#EDF3F0] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                  >
                    <Instagram className="w-5 h-5 text-[#3D6B5E] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#50615B]">Instagram</p>
                      <p className="text-sm font-medium text-[#17221F] truncate">
                        {KATU_LINKS.instagramHandle}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${KATU_LINKS.email}`}
                    className="sm:col-span-2 flex items-center gap-3 p-3.5 rounded-xl border border-[#DCE5E1] bg-[#F6F8F7] hover:bg-[#EDF3F0] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3D6B5E]"
                  >
                    <Mail className="w-5 h-5 text-[#3D6B5E] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#50615B]">E-mail</p>
                      <p className="text-sm font-medium text-[#17221F] truncate">
                        {KATU_LINKS.email}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#DCE5E1] bg-[#F6F8F7]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#50615B]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-editorial text-lg font-semibold text-[#17221F]">
              Vieira Rides
            </span>
            <span aria-hidden="true">→</span>
            <a
              href={KATU_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#3D6B5E] hover:underline underline-offset-4"
            >
              Katu Cuidado e Bem Estar
            </a>
          </div>

          <p className="text-[#50615B]">
            Obrigado pelas caronas entre Campinas e São Paulo. Que a Força esteja com todos vocês.
          </p>
        </div>
      </footer>

      {/* Lightbox Modal for Real Clinic Photos */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-[#17221F]/85 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl bg-white border border-[#DCE5E1] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#DCE5E1]">
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#17221F]">
                  {activePhoto.title}
                </p>
                <p className="text-xs text-[#50615B]">{activePhoto.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Fechar visualização ampliada"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE5E1] text-[#17221F] hover:bg-[#EDF3F0] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#17221F] flex items-center justify-center max-h-[75vh]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className="max-h-[75vh] w-auto max-w-full object-contain block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
