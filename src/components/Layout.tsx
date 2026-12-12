import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { EXTERNAL_LINKS, PageId } from '../data/siteContent';

interface LayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'niveaux', label: 'Niveaux' },
  { id: 'programmes', label: 'Programmes' },
];

export function Layout({ activePage, onNavigate, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E14] text-[#F1F5F9]">
      {/* Strict 3-zone Top Bar Contract */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#0B0E14]/92 backdrop-blur-md border-b border-white/10'
            : 'bg-[#0B0E14]/75 backdrop-blur-sm border-b border-white/6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => handleNav('accueil')}
            className="font-display text-lg font-semibold tracking-tight text-[#F8FAFC] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]"
          >
            EVAR &amp; EVARS
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm text-[#94A3B8]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8] ${
                    isActive ? 'text-[#F8FAFC] font-medium' : 'hover:text-[#F1F5F9]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#38BDF8]"
                    />
                  )}
                </button>
              );
            })}
            <a
              href={EXTERNAL_LINKS.dysSite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 hover:text-[#F1F5F9] transition-colors"
            >
              Les DYS
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('aide')}
              className={`hidden md:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] ${
                activePage === 'aide'
                  ? 'bg-[#38BDF8] text-[#0B0E14]'
                  : 'bg-[#F1F5F9] text-[#0B0E14] hover:bg-[#38BDF8]'
              }`}
            >
              Numéros d’aide
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#F1F5F9] hover:bg-white/8 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-b border-white/10 bg-[#0F131B]"
            >
              <nav aria-label="Navigation mobile" className="px-6 py-4 flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => handleNav('accueil')}
                  className={`w-full text-left py-3 px-2 text-base border-b border-white/6 transition-colors ${
                    activePage === 'accueil' ? 'text-[#38BDF8] font-medium' : 'text-[#E2E8F0]'
                  }`}
                >
                  Accueil
                </button>
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left py-3 px-2 text-base border-b border-white/6 transition-colors ${
                      activePage === item.id ? 'text-[#38BDF8] font-medium' : 'text-[#E2E8F0]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href={EXTERNAL_LINKS.dysSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="w-full py-3 px-2 text-base border-b border-white/6 text-[#E2E8F0] inline-flex items-center justify-between"
                >
                  <span>Les DYS</span>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => handleNav('aide')}
                  className="mt-3 w-full py-3 px-4 rounded-md bg-[#F1F5F9] text-[#0B0E14] text-sm font-semibold text-center"
                >
                  Numéros d’aide &amp; Contact
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content with smooth page transition */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Editorial Footer */}
      <footer className="mt-24 border-t border-white/8 bg-[#090B10]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => handleNav('accueil')}
              className="font-display text-xl font-semibold tracking-tight text-[#F8FAFC] cursor-pointer"
            >
              EVAR &amp; EVARS
            </button>
            <p className="text-sm leading-relaxed text-[#94A3B8] max-w-md">
              Plateforme éditoriale consacrée à l’éducation à la vie affective, relationnelle et à
              la sexualité, aux séances par niveau (slides, Suno, YouTube et paroles) et aux
              programmes officiels.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-[#94A3B8] tabular-nums">
              <span>Urgences jeunes</span>
              <span aria-hidden="true">·</span>
              <a href="tel:3018" className="text-[#F1F5F9] hover:text-[#38BDF8] transition-colors">
                3018 Harcèlement
              </a>
              <span aria-hidden="true">·</span>
              <a href="tel:119" className="text-[#F1F5F9] hover:text-[#38BDF8] transition-colors">
                119 Enfance en danger
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Pages du site</h3>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li>
                <button onClick={() => handleNav('accueil')} className="hover:text-[#F8FAFC] transition-colors cursor-pointer">
                  Accueil
                </button>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNav(item.id)}
                    className="hover:text-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button onClick={() => handleNav('aide')} className="hover:text-[#F8FAFC] transition-colors cursor-pointer">
                  Aide &amp; Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">Liens externes</h3>
            <ul className="space-y-2 text-sm text-[#94A3B8]">
              <li>
                <a
                  href={EXTERNAL_LINKS.dysSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  Le site des DYS
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  Chaîne YouTube @EVAREVARS
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.originalSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  Site Google Sites d’origine
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/6">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#64748B]">
            <span>© {new Date().getFullYear()} EVAR &amp; EVARS — Refonte éditoriale.</span>
            <span>Ressources pédagogiques pour élèves, enseignants et familles.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
