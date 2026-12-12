import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, FileText } from 'lucide-react';
import {
  PROGRAMME_PDFS,
  PROGRAMMES,
  SchoolCycle,
} from '../data/siteContent';

const CYCLE_FILTERS: SchoolCycle[] = ['Tous', 'Maternelle', 'Élémentaire', 'Collège', 'Lycée'];

interface ProgrammesPageProps {
  onOpenLevel: (slug: string | null) => void;
}

const PDF_CARDS: {
  id: string;
  cycle: string;
  program: string;
  title: string;
  meta: string;
  url: string | null;
}[] = [
  {
    id: 'maternelle',
    cycle: 'Maternelle',
    program: 'EVAR',
    title: 'Programme à l’école maternelle',
    meta: 'Février 2025 · 16 pages · PDF',
    url: PROGRAMME_PDFS.maternelle,
  },
  {
    id: 'elementaire',
    cycle: 'Élémentaire',
    program: 'EVAR',
    title: 'Programme à l’école élémentaire',
    meta: 'Février 2025 · 18 pages · PDF',
    url: PROGRAMME_PDFS.elementaire,
  },
  {
    id: 'college',
    cycle: 'Collège',
    program: 'EVARS',
    title: 'Programme au collège',
    meta: 'Février 2025 · 19 pages · PDF',
    url: PROGRAMME_PDFS.college,
  },
  {
    id: 'lycee',
    cycle: 'Lycée & CAP',
    program: 'EVARS',
    title: 'Objectifs au lycée & en CAP',
    meta: 'Seconde · Première · Terminale · CAP',
    url: null,
  },
];

const LYCEE_LEVELS = [
  {
    level: 'Seconde',
    axe1: 'Prendre soin de son corps et développer une image positive de soi.',
    axe2: 'Reconnaître et comprendre ses émotions, ses sentiments et ceux des autres.',
    axe3: 'Se protéger et protéger les autres : l’intimité à l’ère des réseaux sociaux.',
  },
  {
    level: 'Première',
    axe1: 'Faire des choix en restant maître de soi et attentif à sa santé.',
    axe2: 'Désirer et vouloir, donner ou refuser son consentement, savoir être libre et respecter les autres.',
    axe3: 'Être soi, entre acceptation et déni.',
  },
  {
    level: 'Terminale',
    axe1: 'Reconnaître ses émotions et ses désirs pour mieux se connaître.',
    axe2: 'S’épanouir dans une relation équilibrée à l’autre.',
    axe3: 'Être libre d’être soi parmi les autres et réfléchir aux conditions sociales garantissant cette liberté.',
  },
  {
    level: '1re année de CAP',
    axe1: 'Prendre soin de son corps et développer une image positive de soi.',
    axe2: 'Reconnaître et comprendre ses émotions, ses sentiments et ceux des autres ; donner ou refuser son consentement.',
    axe3: 'Se protéger et protéger les autres : l’intimité à l’ère des réseaux sociaux.',
  },
  {
    level: '2e année de CAP',
    axe1: 'Se connaître, rester maître de soi.',
    axe2: 'S’épanouir dans une relation équilibrée à l’autre.',
    axe3: 'Être libre d’être soi parmi les autres et réfléchir aux conditions sociales garantissant cette liberté.',
  },
];

export function ProgrammesPage({ onOpenLevel }: ProgrammesPageProps) {
  const [selectedCycle, setSelectedCycle] = useState<SchoolCycle>('Tous');

  const visibleProgrammes =
    selectedCycle === 'Tous'
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.cycle === selectedCycle);

  const getPdfForCycle = (id: string) => {
    if (id === 'maternelle') return PROGRAMME_PDFS.maternelle;
    if (id === 'elementaire') return PROGRAMME_PDFS.elementaire;
    if (id === 'college') return PROGRAMME_PDFS.college;
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20 space-y-16">
      <header className="space-y-5 max-w-3xl">
        <p className="text-xs font-medium text-[#38BDF8]">Programmes officiels · Février 2025</p>
        <h1 className="font-display text-4xl lg:text-5xl font-semibold tracking-tight text-[#F8FAFC] leading-tight">
          Programmes EVAR &amp; EVARS
        </h1>
        <p className="text-base lg:text-lg leading-relaxed text-[#94A3B8]">
          Consultez et téléchargez directement les livrets PDF officiels de février 2025 pour
          l’école maternelle, l’école élémentaire et le collège, ainsi que le tableau complet des
          objectifs du lycée et des classes de CAP.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => onOpenLevel(null)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F1F5F9] text-[#0B0E14] text-sm font-semibold hover:bg-[#38BDF8] transition-colors cursor-pointer"
          >
            Accéder aux slides &amp; chansons (PS → 3ème)
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Direct PDF Access Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PDF_CARDS.map((card) => {
          if (card.url) {
            return (
              <a
                key={card.id}
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#121721] border border-white/10 rounded-xl p-6 flex flex-col justify-between space-y-5 hover:border-[#38BDF8]/60 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <FileText className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                    <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] transition-colors" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-[#E5B97C]">
                    {card.program} · {card.cycle}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-xs text-[#94A3B8] tabular-nums">{card.meta}</p>
                </div>
                <span className="text-xs font-medium text-[#38BDF8]">Ouvrir le PDF</span>
              </a>
            );
          }

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedCycle('Lycée')}
              className="group bg-[#121721] border border-white/10 rounded-xl p-6 flex flex-col justify-between space-y-5 text-left hover:border-[#E5B97C]/60 transition-colors cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <FileText className="w-4 h-4 text-[#E5B97C]" aria-hidden="true" />
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#E5B97C] transition-colors" aria-hidden="true" />
                </div>
                <p className="text-xs text-[#E5B97C]">
                  {card.program} · {card.cycle}
                </p>
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#E5B97C] transition-colors">
                  {card.title}
                </h2>
                <p className="text-xs text-[#94A3B8]">{card.meta}</p>
              </div>
              <span className="text-xs font-medium text-[#E5B97C]">Voir le tableau lycée</span>
            </button>
          );
        })}
      </section>

      {/* Interactive Segmented Cycle Filter */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#121721] border border-white/8 rounded-lg w-fit">
        {CYCLE_FILTERS.map((cycle) => {
          const active = selectedCycle === cycle;
          return (
            <button
              key={cycle}
              type="button"
              onClick={() => setSelectedCycle(cycle)}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#F1F5F9] text-[#0B0E14]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              {cycle}
            </button>
          );
        })}
      </div>

      {/* Filtered Programmes List */}
      <div className="space-y-8">
        {visibleProgrammes.map((item, idx) => {
          const pdfUrl = getPdfForCycle(item.id);
          return (
            <motion.section
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#121721] border border-white/8 rounded-2xl p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
            >
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs text-[#E5B97C] font-medium">
                  {item.programName} · {item.levelRange}
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#F8FAFC]">
                  {item.cycle}
                </h2>
                <p className="text-base font-medium text-[#E2E8F0]">{item.focus}</p>
                <p className="text-sm leading-relaxed text-[#94A3B8]">{item.summary}</p>
                <p className="text-xs text-[#64748B] pt-1">
                  {item.themes.join(' · ')}
                </p>
                {pdfUrl && (
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#0B0E14] border border-white/12 text-xs font-medium text-[#F8FAFC] hover:border-[#38BDF8]/60 transition-colors mt-2"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    Ouvrir le livret PDF ({item.cycle})
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>

              <div className="lg:col-span-7 space-y-4 lg:border-l lg:border-white/8 lg:pl-10">
                <h3 className="text-sm font-semibold text-[#F8FAFC]">
                  Objectifs essentiels du cycle
                </h3>
                <ul className="space-y-3.5">
                  {item.objectives.map((objective) => (
                    <li key={objective} className="flex items-start gap-3 text-sm text-[#CBD5E1] leading-relaxed">
                      <Check
                        className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.section>
          );
        })}
      </div>

      {/* Official Lycée & CAP objectives table (extracted from the attached PDFs) */}
      {(selectedCycle === 'Tous' || selectedCycle === 'Lycée') && (
        <section className="space-y-6 pt-4 border-t border-white/8">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-[#E5B97C]">
              Extrait du tableau officiel · Février 2025
            </p>
            <h2 className="font-display text-2xl lg:text-3xl font-semibold text-[#F8FAFC]">
              Objectifs d’apprentissage — Lycée &amp; CAP
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Le livret PDF officiel pour le lycée n’a pas été joint en pièce attachée, mais
              l’intégralité de ses objectifs par axe figure dans les documents officiels de février
              2025 :
            </p>
          </div>

          <div className="overflow-x-auto bg-[#121721] border border-white/8 rounded-2xl">
            <table className="w-full text-left text-sm min-w-[720px]">
              <thead className="border-b border-white/8 text-xs text-[#94A3B8]">
                <tr>
                  <th className="py-4 px-5 font-medium">Niveau</th>
                  <th className="py-4 px-5 font-medium">Se connaître, vivre et grandir avec son corps</th>
                  <th className="py-4 px-5 font-medium">Rencontrer les autres et s’épanouir</th>
                  <th className="py-4 px-5 font-medium">Trouver sa place, être libre et responsable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6 text-[#CBD5E1]">
                {LYCEE_LEVELS.map((row) => (
                  <tr key={row.level} className="align-top hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-5 font-medium text-[#F8FAFC] whitespace-nowrap">
                      {row.level}
                    </td>
                    <td className="py-4 px-5 leading-relaxed">{row.axe1}</td>
                    <td className="py-4 px-5 leading-relaxed">{row.axe2}</td>
                    <td className="py-4 px-5 leading-relaxed">{row.axe3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
