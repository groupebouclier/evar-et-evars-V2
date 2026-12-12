import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  FileText,
  Music2,
  Play,
  Presentation,
} from 'lucide-react';
import { EVARS_LEVELS, EvarsLevel, EXTERNAL_LINKS } from '../data/siteContent';

interface NiveauxPageProps {
  selectedLevelSlug: string | null;
  selectedModuleSlug: string | null;
  onSelectLevel: (levelSlug: string | null, moduleSlug?: string | null) => void;
}

const CYCLE_GROUPS: { cycle: EvarsLevel['cycle']; subtitle: string }[] = [
  { cycle: 'Maternelle', subtitle: 'EVAR · Petite section, Moyenne section, Grande section' },
  { cycle: 'Élémentaire', subtitle: 'EVAR · CP, CE1, CE2, CM1, CM2' },
  { cycle: 'Collège', subtitle: 'EVARS · 6ème, 5ème, 4ème, 3ème' },
];

export function NiveauxPage({
  selectedLevelSlug,
  selectedModuleSlug,
  onSelectLevel,
}: NiveauxPageProps) {
  const activeLevel = selectedLevelSlug
    ? EVARS_LEVELS.find((lvl) => lvl.slug === selectedLevelSlug) ?? null
    : null;

  const activeModule =
    activeLevel && selectedModuleSlug
      ? activeLevel.modules.find((m) => m.slug === selectedModuleSlug) ?? null
      : null;

  // =========================================================================
  // VUE 3 : PAGE INTERNE DE LA CHANSON (YouTube intégré + paroles complètes)
  // =========================================================================
  if (activeLevel && activeModule) {
    const otherModules = activeLevel.modules.filter((m) => m.slug !== activeModule.slug);

    return (
      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
          <button
            type="button"
            onClick={() => onSelectLevel(null)}
            className="hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            Niveaux
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onSelectLevel(activeLevel.slug, null)}
            className="hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            {activeLevel.label}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#F8FAFC]">{activeModule.title}</span>
        </nav>

        {/* Header */}
        <header className="space-y-4">
          <p className="text-xs font-medium text-[#E5B97C]">
            {activeLevel.label} · {activeLevel.program} · Thème 0{activeModule.order}
          </p>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-[#F8FAFC] leading-tight">
            {activeModule.title}
          </h1>

          {/* Quick links to the two Google Slides decks */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={activeModule.gmailSlideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#121721] border border-white/12 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8]/60 transition-colors"
            >
              <Presentation className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              Slides · Compte Gmail
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={activeModule.ndtramontaneSlideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#121721] border border-white/12 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8]/60 transition-colors"
            >
              <Presentation className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              Slides · @ndtramontane
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            {activeModule.sunoUrl && (
              <a
                href={activeModule.sunoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#E5B97C] text-[#0B0E14] text-xs font-semibold hover:bg-[#F1C98F] transition-colors"
              >
                <Music2 className="w-3.5 h-3.5" aria-hidden="true" />
                La chanson (Suno)
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={activeModule.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/10 text-xs text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/25 transition-colors"
            >
              Ouvrir sur YouTube
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Suno Audio Player */}
        {activeModule.sunoId && (
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#121721] border border-white/10 rounded-2xl p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Music2 className="w-4 h-4 text-[#E5B97C]" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
                  Lecteur audio Suno
                </h2>
              </div>
              {activeModule.sunoUrl && (
                <a
                  href={activeModule.sunoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5B97C] hover:underline"
                >
                  Ouvrir sur Suno
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="rounded-xl overflow-hidden bg-[#0B0E14] border border-white/8">
              <iframe
                src={`https://suno.com/embed/${activeModule.sunoId}`}
                title={`Lecteur Suno — ${activeModule.title}`}
                allow="autoplay; encrypted-media"
                className="w-full h-[180px] border-0"
              />
            </div>
          </motion.section>
        )}

        {/* Embedded YouTube Video Player */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#121721] border border-white/10 shadow-2xl shadow-black/40">
            <iframe
              src={`https://www.youtube.com/embed/${activeModule.youtubeId}?rel=0`}
              title={`Chanson ${activeModule.title} — ${activeLevel.label}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
          <div className="flex items-center justify-between text-xs text-[#94A3B8] px-1">
            <span>La chanson — {activeLevel.label}</span>
            <a
              href={activeModule.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F8FAFC] transition-colors inline-flex items-center gap-1"
            >
              Page Google Sites d’origine
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </motion.section>

        {/* Formatted Lyrics */}
        {activeModule.lyrics.length > 0 && (
          <section className="bg-[#121721] border border-white/8 rounded-2xl p-8 lg:p-12 space-y-6">
            <div className="flex items-center gap-2.5 border-b border-white/8 pb-4">
              <Music2 className="w-4 h-4 text-[#E5B97C]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                Paroles de la chanson
              </h2>
            </div>

            <div className="space-y-4 max-w-3xl">
              {activeModule.lyrics.map((line, i) => {
                const isSectionHeader =
                  (line.startsWith('[') && line.endsWith(']')) ||
                  /^(Couplet|Refrain|Pont|Final|Outro|Intro)\b/i.test(line);

                if (isSectionHeader) {
                  return (
                    <h3
                      key={`${i}-${line}`}
                      className="font-display text-sm font-semibold text-[#E5B97C] pt-4 first:pt-0 tracking-wide"
                    >
                      {line}
                    </h3>
                  );
                }

                return (
                  <p
                    key={`${i}-${line.slice(0, 24)}`}
                    className="text-base leading-relaxed text-[#E2E8F0]"
                  >
                    {line}
                  </p>
                );
              })}
            </div>
          </section>
        )}

        {/* Other songs of the same level */}
        {otherModules.length > 0 && (
          <section className="pt-4 border-t border-white/8 space-y-5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Autres séances de {activeLevel.label}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherModules.map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onSelectLevel(activeLevel.slug, mod.slug)}
                  className="group bg-[#121721] border border-white/8 rounded-xl p-5 text-left hover:border-[#38BDF8]/50 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1">
                    <p className="text-xs text-[#94A3B8]">Thème 0{mod.order}</p>
                    <p className="font-display text-lg font-medium text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                      {mod.title}
                    </p>
                  </div>
                  <Play className="w-4 h-4 text-[#E5B97C] shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // VUE 2 : PAGE D'UN NIVEAU (3 thèmes : Gmail Slide | La chanson | @ndtramontane)
  // =========================================================================
  if (activeLevel) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-14">
        <div className="space-y-6">
          <button
            type="button"
            onClick={() => onSelectLevel(null)}
            className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Tous les niveaux (PS → 3ème)
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/8 pb-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-medium text-[#38BDF8]">
                {activeLevel.cycle} · {activeLevel.program} · {activeLevel.ageRange}
              </p>
              <h1 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-[#F8FAFC]">
                {activeLevel.label}
              </h1>
              <p className="text-sm lg:text-base text-[#94A3B8]">
                {activeLevel.modules.length} séances complètes avec leurs diaporamas Google Slides
                (Compte Gmail de base et @ndtramontane) et leurs chansons intégrées.
              </p>
            </div>

            <a
              href={activeLevel.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-white/15 text-xs font-medium text-[#F8FAFC] hover:bg-white/6 transition-colors whitespace-nowrap shrink-0 w-fit"
            >
              Page Google Sites d’origine
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* The 3 themes: Compte Gmail de base | La chanson | @ndtramontane */}
        <div className="space-y-6">
          {activeLevel.modules.map((mod, idx) => (
            <motion.section
              key={mod.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#121721] border border-white/8 rounded-2xl p-6 lg:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs text-[#E5B97C]">Thème 0{mod.order}</p>
                  <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                    {mod.title}
                  </h2>
                </div>
                <span className="text-xs text-[#64748B]">Slides &amp; chanson</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Col 1: Compte Gmail de base */}
                <a
                  href={mod.gmailSlideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#0B0E14] border border-white/10 rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#38BDF8]/60 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Presentation className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                      <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] transition-colors" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      Compte Gmail de base
                    </h3>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">
                      Ouvrir le diaporama Google Slides avec un compte Google standard.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#38BDF8]">Lancer le diaporama</span>
                </a>

                {/* Col 2: La chanson (opens internal song + YouTube + lyrics view!) */}
                <button
                  type="button"
                  onClick={() => onSelectLevel(activeLevel.slug, mod.slug)}
                  className="group bg-[#171D2A] border border-[#E5B97C]/30 rounded-xl p-5 flex flex-col justify-between space-y-4 text-left hover:border-[#E5B97C] hover:bg-[#1C2333] transition-colors cursor-pointer"
                >
                  <div className="space-y-2 w-full">
                    <div className="flex items-center justify-between">
                      <Music2 className="w-4 h-4 text-[#E5B97C]" aria-hidden="true" />
                      <Play className="w-4 h-4 text-[#E5B97C]" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      La chanson
                    </h3>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">
                      Regarder la vidéo YouTube intégrée et lire les paroles complètes.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#E5B97C]">
                    Ouvrir la vidéo &amp; les paroles
                  </span>
                </button>

                {/* Col 3: @ndtramontane */}
                <a
                  href={mod.ndtramontaneSlideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#0B0E14] border border-white/10 rounded-xl p-5 flex flex-col justify-between space-y-4 hover:border-[#38BDF8]/60 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Presentation className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                      <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] transition-colors" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                      @ndtramontane
                    </h3>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">
                      Ouvrir le diaporama Google Slides avec le compte établissement.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#38BDF8]">Lancer le diaporama</span>
                </a>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Quiz & Traces écrites if available for this class */}
        {activeLevel.extras.length > 0 && (
          <section className="space-y-5 pt-4 border-t border-white/8">
            <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
              Quiz &amp; traces écrites ({activeLevel.label})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeLevel.extras.map((ex) => (
                <a
                  key={ex.siteUrl}
                  href={ex.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#121721] border border-white/8 rounded-xl p-5 hover:border-white/25 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    {ex.kind === 'Quiz' ? (
                      <BookOpen className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <FileText className="w-4 h-4 text-[#E5B97C] shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div className="space-y-0.5">
                      <p className="text-xs text-[#94A3B8]">{ex.kind}</p>
                      <p className="text-sm font-medium text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                        {ex.title}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Quick switcher to jump between levels */}
        <section className="pt-6 border-t border-white/8 space-y-4">
          <h2 className="text-sm font-semibold text-[#CBD5E1]">Changer de niveau</h2>
          <div className="flex flex-wrap gap-2">
            {EVARS_LEVELS.map((lvl) => {
              const isCurrent = lvl.slug === activeLevel.slug;
              return (
                <button
                  key={lvl.slug}
                  type="button"
                  onClick={() => onSelectLevel(lvl.slug, null)}
                  className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'bg-[#F1F5F9] text-[#0B0E14]'
                      : 'bg-[#121721] border border-white/8 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-white/20'
                  }`}
                >
                  {lvl.label}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // VUE 1 : GRILLE DES 12 NIVEAUX (PS -> 3ème)
  // =========================================================================
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-16">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-4 max-w-3xl">
          <p className="text-xs font-medium text-[#38BDF8]">12 niveaux · 36 séances · 72 diaporamas</p>
          <h1 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-[#F8FAFC] leading-tight">
            Choisir un niveau
          </h1>
          <p className="text-base lg:text-lg leading-relaxed text-[#94A3B8]">
            Chaque niveau ouvre ses 3 thèmes complets : diaporamas Google Slides (compte Gmail de
            base &amp; <span className="text-[#E2E8F0]">@ndtramontane</span>), chanson YouTube
            intégrée et paroles.
          </p>
        </div>

        <a
          href={EXTERNAL_LINKS.originalSite}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-white/15 text-sm text-[#F8FAFC] hover:bg-white/6 transition-colors whitespace-nowrap shrink-0 w-fit"
        >
          Google Sites d’origine
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </header>

      <div className="space-y-12">
        {CYCLE_GROUPS.map(({ cycle, subtitle }) => {
          const levels = EVARS_LEVELS.filter((l) => l.cycle === cycle);
          return (
            <section key={cycle} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-white/8 pb-3">
                <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">{cycle}</h2>
                <p className="text-xs text-[#94A3B8]">{subtitle}</p>
              </div>

              <div
                className={`grid gap-4 ${
                  cycle === 'Maternelle'
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : cycle === 'Élémentaire'
                    ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
                    : 'grid-cols-2 sm:grid-cols-4'
                }`}
              >
                {levels.map((lvl, idx) => (
                  <motion.button
                    key={lvl.slug}
                    type="button"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => onSelectLevel(lvl.slug, null)}
                    className="group bg-[#121721] border border-white/8 rounded-xl p-6 text-left hover:border-[#38BDF8]/55 hover:bg-[#171D2A] transition-colors flex flex-col justify-between space-y-5 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-[#94A3B8] tabular-nums">
                        {lvl.ageRange} · {lvl.modules.length} thèmes
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                        {lvl.label}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#CBD5E1] group-hover:text-[#38BDF8] transition-colors">
                      Ouvrir la classe
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </motion.button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
