/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/Layout';
import { PageId } from './data/siteContent';
import { HomePage } from './pages/HomePage';
import { NiveauxPage } from './pages/NiveauxPage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { AideContactPage } from './pages/AideContactPage';

const VALID_PAGES: PageId[] = [
  'accueil',
  'niveaux',
  'programmes',
  'aide',
];

function parseHash(): {
  page: PageId;
  levelSlug: string | null;
  moduleSlug: string | null;
} {
  const raw = decodeURIComponent(window.location.hash.replace(/^#\/?/, ''));
  if (raw.startsWith('niveaux/')) {
    const parts = raw.slice('niveaux/'.length).split('/').filter(Boolean);
    return {
      page: 'niveaux',
      levelSlug: parts[0] || null,
      moduleSlug: parts[1] || null,
    };
  }
  const page = raw as PageId;
  return {
    page: VALID_PAGES.includes(page) ? page : 'accueil',
    levelSlug: null,
    moduleSlug: null,
  };
}

export default function App() {
  const initial = parseHash();
  const [activePage, setActivePage] = useState<PageId>(initial.page);
  const [selectedLevelSlug, setSelectedLevelSlug] = useState<string | null>(initial.levelSlug);
  const [selectedModuleSlug, setSelectedModuleSlug] = useState<string | null>(initial.moduleSlug);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setActivePage(next.page);
      setSelectedLevelSlug(next.levelSlug);
      setSelectedModuleSlug(next.moduleSlug);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    setSelectedLevelSlug(null);
    setSelectedModuleSlug(null);
    const nextHash = `#${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  };

  const handleOpenLevel = (levelSlug: string | null, moduleSlug: string | null = null) => {
    setActivePage('niveaux');
    setSelectedLevelSlug(levelSlug);
    setSelectedModuleSlug(moduleSlug);
    const nextHash = levelSlug
      ? moduleSlug
        ? `#niveaux/${levelSlug}/${moduleSlug}`
        : `#niveaux/${levelSlug}`
      : '#niveaux';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <Layout activePage={activePage} onNavigate={handleNavigate}>
        {activePage === 'accueil' && (
          <HomePage onNavigate={handleNavigate} onOpenLevel={(slug) => handleOpenLevel(slug, null)} />
        )}
        {activePage === 'niveaux' && (
          <NiveauxPage
            selectedLevelSlug={selectedLevelSlug}
            selectedModuleSlug={selectedModuleSlug}
            onSelectLevel={handleOpenLevel}
          />
        )}
        {activePage === 'programmes' && (
          <ProgrammesPage onOpenLevel={(slug) => handleOpenLevel(slug, null)} />
        )}
        {activePage === 'aide' && <AideContactPage />}
      </Layout>
    </MotionConfig>
  );
}
