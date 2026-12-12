import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CLASS_LEVELS,
  EXTERNAL_LINKS,
  IMAGES,
  PageId,
  PILLARS,
  PROGRAMME_PDFS,
  PROGRAMMES,
} from '../data/siteContent';
import { EditorialImage } from '../components/EditorialImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenLevel: (slug: string | null) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function HomePage({ onNavigate, onOpenLevel }: HomePageProps) {
  return (
    <div className="space-y-24 lg:space-y-32">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <p className="text-xs font-medium tracking-wide text-[#38BDF8]">
                Éducation à la vie affective, relationnelle et à la sexualité
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#F8FAFC] max-w-xl">
                Grandir ensemble dans le respect et l’écoute.
              </h1>

              <p className="text-base lg:text-lg leading-relaxed text-[#94A3B8] max-w-xl">
                Ressources pédagogiques, diaporamas Google Slides, chansons Suno &amp; YouTube et
                programmes officiels pensés pour les élèves, les enseignants et les familles.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenLevel(null)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#F1F5F9] text-[#0B0E14] text-sm font-semibold hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                >
                  Accéder aux niveaux (PS → 3ème)
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={EXTERNAL_LINKS.dysSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/15 text-[#F1F5F9] text-sm font-medium hover:bg-white/6 hover:border-white/30 transition-colors whitespace-nowrap shrink-0"
                >
                  Le site des DYS
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: EASE_OUT, delay: 0.08 }}
              className="lg:col-span-6 relative rounded-xl overflow-hidden border border-white/10 bg-[#000000] flex items-center justify-center min-h-[320px] lg:min-h-[440px] p-6 sm:p-8 pb-14"
            >
              <img
                src={IMAGES.hero}
                alt="Blason du Groupe Bouclier — Laudare, Benedicere, Praedicare"
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[380px] object-contain"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#000000] via-[#000000]/70 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-[#E2E8F0]">
                <span>Petite section à la 3ème</span>
                <span className="text-[#CBD5E1] tabular-nums">Programmes officiels 2025</span>
              </div>
            </motion.div>
          </div>

          {/* Full-width 4-column quiet indicator row below the hero split */}
          <div className="mt-12 pt-8 border-t border-white/8 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <button
              type="button"
              onClick={() => onOpenLevel(null)}
              className="text-left group cursor-pointer"
            >
              <p className="font-display text-2xl font-semibold text-[#F8FAFC] tabular-nums group-hover:text-[#38BDF8] transition-colors">
                12 niveaux
              </p>
              <p className="text-xs text-[#94A3B8] mt-1">De la Petite section à la 3ème</p>
            </button>
            <button
              type="button"
              onClick={() => onOpenLevel(null)}
              className="text-left group cursor-pointer"
            >
              <p className="font-display text-2xl font-semibold text-[#F8FAFC] tabular-nums group-hover:text-[#38BDF8] transition-colors">
                36 chansons
              </p>
              <p className="text-xs text-[#94A3B8] mt-1">Suno, YouTube &amp; paroles complètes</p>
            </button>
            <button
              type="button"
              onClick={() => onOpenLevel(null)}
              className="text-left group cursor-pointer"
            >
              <p className="font-display text-2xl font-semibold text-[#F8FAFC] tabular-nums group-hover:text-[#38BDF8] transition-colors">
                72 diaporamas
              </p>
              <p className="text-xs text-[#94A3B8] mt-1">Compte Gmail de base &amp; @ndtramontane</p>
            </button>
            <a
              href={EXTERNAL_LINKS.dysSite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-left group"
            >
              <p className="font-display text-2xl font-semibold text-[#F8FAFC] tabular-nums group-hover:text-[#38BDF8] transition-colors">
                Les DYS
              </p>
              <p className="text-xs text-[#94A3B8] mt-1">Accéder au site dédié aux troubles DYS</p>
            </a>
          </div>
        </div>
      </section>

      {/* Direct Class Level Access */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="bg-[#121721] border border-white/8 rounded-2xl p-8 lg:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#38BDF8]">Chansons &amp; Google Slides par classe</p>
              <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#F8FAFC]">
                Accès direct aux 12 niveaux
              </h2>
              <p className="text-sm text-[#94A3B8]">
                Retrouvez pour chaque niveau les diaporamas (Compte Gmail de base et @ndtramontane)
                ainsi que les chansons Suno, YouTube et leurs paroles.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLevel(null)}
              className="inline-flex items-center gap-1.5 text-sm text-[#F1F5F9] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ouvrir la vue niveaux
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-5">
            {(['Maternelle', 'Élémentaire', 'Collège'] as const).map((cycle) => {
              const items = CLASS_LEVELS.filter((lvl) => lvl.cycle === cycle);
              return (
                <div key={cycle} className="space-y-2.5">
                  <p className="text-xs text-[#64748B] font-medium">{cycle}</p>
                  <div
                    className={`grid gap-3 ${
                      cycle === 'Maternelle'
                        ? 'grid-cols-1 sm:grid-cols-3'
                        : cycle === 'Élémentaire'
                        ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                        : 'grid-cols-2 sm:grid-cols-4'
                    }`}
                  >
                    {items.map((lvl) => (
                      <button
                        key={lvl.slug}
                        type="button"
                        onClick={() => onOpenLevel(lvl.slug)}
                        className="group px-4 py-3.5 rounded-lg bg-[#0B0E14] border border-white/10 hover:border-[#38BDF8]/55 hover:bg-[#171D2A] text-left transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="font-display text-base font-medium text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors whitespace-nowrap">
                          {lvl.label}
                        </span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Chapter Index */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-[#38BDF8]">Parcours thématique</p>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#F8FAFC]">
              Tout l’essentiel en un coup d’œil
            </h2>
          </div>
        </div>

        <div className="divide-y divide-white/8 border-t border-b border-white/8">
          {PILLARS.map((pillar, index) => {
            const inner = (
              <>
                <span className="md:col-span-1 font-display text-sm text-[#64748B] tabular-nums group-hover:text-[#38BDF8] transition-colors">
                  {pillar.number}.
                </span>
                <div className="md:col-span-4 space-y-1">
                  <h3 className="font-display text-xl lg:text-2xl font-medium text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8]">{pillar.subtitle}</p>
                </div>
                <p className="md:col-span-6 text-sm leading-relaxed text-[#94A3B8]">
                  {pillar.description}
                </p>
                <div className="md:col-span-1 flex md:justify-end">
                  {pillar.externalUrl ? (
                    <ArrowUpRight
                      className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] transition-all"
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight
                      className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] group-hover:translate-x-1 transition-all"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </>
            );

            if (pillar.externalUrl) {
              return (
                <motion.a
                  key={pillar.number}
                  href={pillar.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.04, ease: EASE_OUT }}
                  className="group w-full py-7 lg:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center text-left hover:bg-white/[0.02] transition-colors px-2 -mx-2 rounded-lg"
                >
                  {inner}
                </motion.a>
              );
            }

            return (
              <motion.button
                key={pillar.number}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.04, ease: EASE_OUT }}
                onClick={() => pillar.pageId && onNavigate(pillar.pageId)}
                className="group w-full py-7 lg:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center text-left hover:bg-white/[0.02] transition-colors cursor-pointer px-2 -mx-2 rounded-lg"
              >
                {inner}
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Featured Visual Spotlight: Les DYS & Programmes PDF */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="bg-[#121721] border border-white/8 rounded-xl p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <p className="text-xs text-[#E5B97C]">Documents officiels · Février 2025</p>
              <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                Télécharger les programmes PDF
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                Accès direct aux livrets officiels pour l’école maternelle, l’école élémentaire et le
                collège, plus le tableau des objectifs du lycée et des classes de CAP.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={PROGRAMME_PDFS.maternelle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0B0E14] border border-white/12 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8]/60 transition-colors"
              >
                Maternelle (PDF)
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROGRAMME_PDFS.elementaire}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0B0E14] border border-white/12 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8]/60 transition-colors"
              >
                Élémentaire (PDF)
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROGRAMME_PDFS.college}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0B0E14] border border-white/12 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8]/60 transition-colors"
              >
                Collège (PDF)
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.a
            href={EXTERNAL_LINKS.dysSite}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
            className="group flex flex-col space-y-5"
          >
            <EditorialImage
              src={IMAGES.neurodiversite}
              alt="Pièces de bois géométriques, boussole et carnet sur ardoise symbolisant les troubles DYS"
              className="rounded-xl border border-white/8 group-hover:[&_img]:scale-[1.03]"
            />
            <div className="space-y-2">
              <p className="text-xs text-[#94A3B8]">Inclusion · Ressources dédiées</p>
              <h3 className="font-display text-2xl font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                Le site des DYS
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8] max-w-xl">
                Mieux comprendre la dyslexie, la dyspraxie, la dysphasie et les troubles des
                apprentissages pour accompagner chaque élève avec bienveillance.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#38BDF8]">
              Ouvrir le site des DYS
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </motion.a>
        </div>
      </section>

      {/* School Cycles Quiet Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="bg-[#121721] border border-white/8 rounded-2xl p-8 lg:p-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#38BDF8]">Progression par âge</p>
              <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#F8FAFC]">
                Des repères adaptés à chaque cycle scolaire
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('programmes')}
              className="text-sm text-[#F1F5F9] hover:text-[#38BDF8] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Comparer les programmes
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:gap-8">
            {PROGRAMMES.map((item) => (
              <div key={item.id} className="pt-6 sm:pt-0 space-y-2">
                <p className="text-xs text-[#E5B97C] font-medium">
                  {item.programName} · {item.levelRange.split('(')[0].trim()}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  {item.cycle}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{item.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Urgent Help Strip */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="border-t border-white/8 pt-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
              Besoin d’écoute ou face à une situation urgente ?
            </h2>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Les services d’écoute nationaux sont gratuits, anonymes et disponibles pour les
              élèves, les familles et les professionnels de l’éducation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:3018"
              className="px-4 py-2.5 rounded-md bg-[#121721] border border-white/12 text-sm text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors tabular-nums"
            >
              3018 · Harcèlement &amp; cyber
            </a>
            <a
              href="tel:119"
              className="px-4 py-2.5 rounded-md bg-[#121721] border border-white/12 text-sm text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-colors tabular-nums"
            >
              119 · Enfance en danger
            </a>
            <button
              type="button"
              onClick={() => onNavigate('aide')}
              className="px-5 py-2.5 rounded-md bg-[#F1F5F9] text-[#0B0E14] text-sm font-semibold hover:bg-[#38BDF8] transition-colors cursor-pointer"
            >
              Tous les contacts
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
