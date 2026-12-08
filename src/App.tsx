import { useCallback, useEffect, useState } from 'react';
import type { SectionRoute } from './data/siteData';
import { SiteLayout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { MembersPage } from './pages/MembersPage';
import { ProfessorsPage } from './pages/ProfessorsPage';
import { MineralogyPage, PaleontologyPage } from './pages/SpecialtiesPages';
import { ResourcesPage } from './pages/ResourcesPage';
import { MediaPage, NewsPage, TripsPage } from './pages/NewsTripsMediaPages';
import { ContactPage } from './pages/ContactPage';
import { TestSimpleBanner } from './components/TestSimpleBanner';

const VALID_ROUTES: SectionRoute[] = [
  'home',
  'professors',
  'members',
  'mineralogy',
  'paleontology',
  'resources',
  'news',
  'trips',
  'media',
  'contact',
];

function getInitialRoute(): SectionRoute {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return VALID_ROUTES.includes(hash as SectionRoute) ? (hash as SectionRoute) : 'home';
}

export default function App() {
  const [route, setRoute] = useState<SectionRoute>(getInitialRoute);

  const navigate = useCallback((next: SectionRoute) => {
    setRoute(next);
    const targetHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHash = () => setRoute(getInitialRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'professors':
        return <ProfessorsPage onNavigate={navigate} />;
      case 'members':
        return <MembersPage onNavigate={navigate} />;
      case 'mineralogy':
        return <MineralogyPage onNavigate={navigate} />;
      case 'paleontology':
        return <PaleontologyPage onNavigate={navigate} />;
      case 'resources':
        return <ResourcesPage onNavigate={navigate} />;
      case 'news':
        return <NewsPage onNavigate={navigate} />;
      case 'trips':
        return <TripsPage onNavigate={navigate} />;
      case 'media':
        return <MediaPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <SiteLayout currentRoute={route} onNavigate={navigate}>
      <TestSimpleBanner />
      {renderPage()}
    </SiteLayout>
  );
}
