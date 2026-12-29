import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import PublicationsSection from './components/PublicationsSection';
import CoursesSection from './components/CoursesSection';
import BiographySection from './components/BiographySection';

import profileData from './data/profile.json';
import publicationsData from './data/publications.json';
import coursesData from './data/courses.json';

const VALID_SECTIONS = ['inicio', 'publicaciones', 'cursos', 'biografia'];

function getInitialSection() {
  const hash = window.location.hash.replace('#', '');
  return VALID_SECTIONS.includes(hash) ? hash : 'inicio';
}

export default function App() {
  const [activeSection, setActiveSection] = useState(getInitialSection);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (VALID_SECTIONS.includes(hash)) {
        setActiveSection(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (sectionId) => {
    if (!VALID_SECTIONS.includes(sectionId)) return;
    setActiveSection(sectionId);
    window.history.replaceState(null, '', `#${sectionId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-slate-800">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        shortName={profileData.shortName}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {activeSection === 'inicio' && (
          <HomeSection profile={profileData} onNavigate={handleNavigate} />
        )}
        {activeSection === 'publicaciones' && (
          <PublicationsSection data={publicationsData} />
        )}
        {activeSection === 'cursos' && <CoursesSection data={coursesData} />}
        {activeSection === 'biografia' && (
          <BiographySection profile={profileData} />
        )}
      </main>

      <Footer profile={profileData} />
    </div>
  );
}
