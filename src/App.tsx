import React, { useEffect } from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { StudioPage } from './pages/StudioPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { LegalPage } from './pages/LegalPage';
import { FloatingActions } from './components/FloatingActions';
import { PROJECTS } from './data/projects';
import { SERVICES } from './data/services';
import { SITE } from './data/site';

const LEGACY_REDIRECTS: Record<string, string> = {
  '/portfolio': '/projects',
  '/index': '/projects',
  '/about': '/studio',
  '/about-us': '/studio',
  '/process': '/services',
  '/blogs': '/projects',
  '/blog': '/projects',
  '/insights': '/projects',
  '/advice': '/services/planning-and-permissions',
  '/faqs': '/faq',
};

const LEGACY_SERVICE_REDIRECTS: Record<string, string> = {
  'all-architectural-services': '/services/architecture-and-design',
  'creative-design': '/services/architecture-and-design',
  'planning-advice': '/services/planning-and-permissions',
  'planning-permissions': '/services/planning-and-permissions',
  'building-regulations': '/services/technical-design',
};

function updateDocumentMeta(title: string, description: string) {
  document.title = title;
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
}

function Router() {
  const { currentPath, navigate } = useNavigation();
  const pathname = (currentPath.split('?')[0].split('#')[0] || '/').replace(/\/+$/, '') || '/';

  // Handle client-side redirects for legacy routes
  useEffect(() => {
    if (LEGACY_REDIRECTS[pathname]) {
      navigate(LEGACY_REDIRECTS[pathname], true);
      return;
    }

    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '');
      const isValidService = SERVICES.some((service) => service.slug === slug);
      if (!isValidService) {
        const target = LEGACY_SERVICE_REDIRECTS[slug] || '/services';
        navigate(target, true);
      }
      return;
    }

    if (pathname.startsWith('/insights/')) {
      navigate('/projects', true);
      return;
    }

    if (pathname.startsWith('/project/')) {
      const slug = pathname.replace('/project/', '');
      navigate(slug ? `/projects/${slug}` : '/projects', true);
    }
  }, [pathname, navigate]);

  // Synchronise document title and meta description per route
  useEffect(() => {
    if (pathname === '/') {
      updateDocumentMeta(`${SITE.brandName} — Residential Architectural Services`, SITE.intro);
    } else if (pathname === '/projects') {
      updateDocumentMeta(
        `Projects — ${SITE.brandName}`,
        'Selected architectural drawings, concept studies and commission work from ARCHITEX.'
      );
    } else if (pathname.startsWith('/projects/')) {
      const slug = pathname.replace('/projects/', '');
      const project = PROJECTS.find((p) => p.slug === slug);
      updateDocumentMeta(
        project ? `${project.title} — ${SITE.brandName}` : `Projects — ${SITE.brandName}`,
        project ? project.description : SITE.intro
      );
    } else if (pathname === '/studio') {
      updateDocumentMeta(
        `Studio — ${SITE.brandName}`,
        'An introduction to ARCHITEX and its approach to residential architecture across the UK.'
      );
    } else if (pathname === '/services') {
      updateDocumentMeta(
        `Services — ${SITE.brandName}`,
        'Architecture & Design, Planning & Permissions, and Technical Design services for UK homeowners.'
      );
    } else if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '');
      const service = SERVICES.find((s) => s.slug === slug);
      updateDocumentMeta(
        service ? `${service.title} — ${SITE.brandName}` : `Services — ${SITE.brandName}`,
        service ? service.intro : 'Residential architectural services from ARCHITEX.'
      );
    } else if (pathname === '/contact') {
      updateDocumentMeta(
        `Contact — ${SITE.brandName}`,
        'Contact ARCHITEX to discuss your residential architectural project.'
      );
    } else if (pathname === '/faq') {
      updateDocumentMeta(
        `FAQ — ${SITE.brandName}`,
        'Answers to common questions about working with ARCHITEX.'
      );
    } else if (pathname === '/privacy') {
      updateDocumentMeta(`Privacy Policy — ${SITE.brandName}`, `Privacy policy for ${SITE.brandName}.`);
    } else if (pathname === '/cookies') {
      updateDocumentMeta(`Cookie Policy — ${SITE.brandName}`, `Cookie policy for ${SITE.brandName}.`);
    } else if (pathname === '/terms') {
      updateDocumentMeta(`Terms — ${SITE.brandName}`, `Website terms for ${SITE.brandName}.`);
    } else {
      updateDocumentMeta(`${SITE.brandName} — Residential Architectural Services`, SITE.intro);
    }
  }, [pathname]);

  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '');
    if (slug) return <ProjectDetailPage slug={slug} />;
  }

  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '');
    if (SERVICES.some((service) => service.slug === slug)) {
      return <ServiceDetailPage slug={slug} />;
    }
  }

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/projects':
      return <ProjectsPage />;
    case '/studio':
      return <StudioPage />;
    case '/services':
      return <ServicesPage />;
    case '/contact':
      return <ContactPage />;
    case '/faq':
      return <FAQPage />;
    case '/privacy':
      return <LegalPage type="privacy" />;
    case '/cookies':
      return <LegalPage type="cookies" />;
    case '/terms':
      return <LegalPage type="terms" />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <NavigationProvider>
      <Router />
      <FloatingActions />
    </NavigationProvider>
  );
}
