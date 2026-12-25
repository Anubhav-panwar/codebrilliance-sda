import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PROJECTS,
  type PagePath,
  type ProjectItem,
  type ServiceItem,
  type StaticPagePath,
} from './data/siteData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { ServiceModal } from './components/ServiceModal';
import { LegalModal } from './components/LegalModal';

import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { AboutPage } from './pages/AboutPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import { ProcessPage } from './pages/ProcessPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ContactPage } from './pages/ContactPage';

const STATIC_PATHS: StaticPagePath[] = [
  '/',
  '/services',
  '/work',
  '/about',
  '/why-us',
  '/process',
  '/industries',
  '/contact',
];

const STATIC_TITLES: Record<StaticPagePath, string> = {
  '/': 'CodeBrilliance — Engineering Ideas Into Digital Excellence',
  '/services': 'Services — CodeBrilliance Software Development Agency',
  '/work': 'Case Studies — CodeBrilliance',
  '/about': 'About Us — CodeBrilliance Studio',
  '/why-us': 'Why Choose Us — CodeBrilliance',
  '/process': 'Development Process — CodeBrilliance',
  '/industries': 'Industries & Technologies — CodeBrilliance',
  '/contact': 'Contact Us — CodeBrilliance',
};

function findProjectFromPath(path: string): ProjectItem | undefined {
  if (!path.startsWith('/work/')) return undefined;
  const slug = path.slice('/work/'.length);
  return PROJECTS.find((p) => p.id === slug);
}

function normalizePath(pathname: string): PagePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (STATIC_PATHS.includes(cleaned as StaticPagePath)) {
    return cleaned as PagePath;
  }
  if (findProjectFromPath(cleaned)) {
    return cleaned as PagePath;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<PagePath>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledNote, setPrefilledNote] = useState<string>('');
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);

  const activeCaseStudy = findProjectFromPath(currentPath);

  useEffect(() => {
    if (activeCaseStudy) {
      document.title = `${activeCaseStudy.title} — Case Study | CodeBrilliance`;
    } else if (currentPath in STATIC_TITLES) {
      document.title = STATIC_TITLES[currentPath as StaticPagePath];
    }
  }, [currentPath, activeCaseStudy]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: PagePath) => {
    const next = normalizePath(path);
    if (window.location.pathname !== next) {
      window.history.pushState({}, '', next);
    }
    setCurrentPath(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenProject = useCallback(
    (project: ProjectItem) => {
      navigate(`/work/${project.id}`);
    },
    [navigate]
  );

  const handleStartSimilar = useCallback(
    (projectTitle: string) => {
      setPrefilledNote(`I'm interested in building a platform similar to "${projectTitle}". `);
      navigate('/contact');
    },
    [navigate]
  );

  const handleServiceEnquiry = useCallback(
    (serviceTitle: string) => {
      setSelectedService(null);
      setPrefilledService(serviceTitle);
      navigate('/contact');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#111113]">
      <CustomCursor />
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {currentPath === '/' && (
              <HomePage
                onNavigate={navigate}
                onSelectService={setSelectedService}
                onSelectProject={handleOpenProject}
              />
            )}
            {currentPath === '/services' && (
              <ServicesPage
                onSelectService={setSelectedService}
                onEnquireService={handleServiceEnquiry}
                onNavigate={navigate}
              />
            )}
            {currentPath === '/work' && (
              <WorkPage
                onSelectProject={handleOpenProject}
                onNavigate={navigate}
              />
            )}
            {activeCaseStudy && (
              <CaseStudyPage
                project={activeCaseStudy}
                onNavigate={navigate}
                onStartSimilar={handleStartSimilar}
              />
            )}
            {currentPath === '/about' && <AboutPage onNavigate={navigate} />}
            {currentPath === '/why-us' && <WhyChooseUsPage onNavigate={navigate} />}
            {currentPath === '/process' && <ProcessPage onNavigate={navigate} />}
            {currentPath === '/industries' && <IndustriesPage onNavigate={navigate} />}
            {currentPath === '/contact' && (
              <ContactPage
                prefilledService={prefilledService}
                prefilledNote={prefilledNote}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onOpenLegal={(t) => setLegalType(t)} onNavigate={navigate} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onEnquire={handleServiceEnquiry}
      />
      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
