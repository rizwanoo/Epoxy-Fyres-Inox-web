/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageRoute } from './data/flooringData';
import { HomePage } from './pages/HomePage';
import { IndustrialPolishingPage } from './pages/IndustrialPolishingPage';
import { MetallicFlakePage } from './pages/MetallicFlakePage';
import { WorkContactPage } from './pages/WorkContactPage';

function resolveRoute(pathname: string): PageRoute {
  if (pathname === '/metallic-flake') return '/metallic-flake';
  if (pathname === '/industrial-polishing') return '/industrial-polishing';
  if (pathname === '/work-contact') return '/work-contact';
  return '/';
}

const PAGE_SEO: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Epoxy Fyres Inox — Architectural Epoxy Flooring & Concrete Polishing',
    description:
      'Epoxy Fyres Inox delivers bespoke metallic epoxy, decorative flake flooring, heavy-duty industrial epoxy systems, and precision concrete polishing.',
  },
  '/metallic-flake': {
    title: 'Metallic Epoxy & Flake Flooring | Epoxy Fyres Inox',
    description:
      'Explore seamless metallic epoxy mineral finishes and decorative vinyl flake flooring systems for residential and commercial spaces.',
  },
  '/industrial-polishing': {
    title: 'Industrial Epoxy & Concrete Polishing | Epoxy Fyres Inox',
    description:
      'Continuous industrial epoxy floor coatings and mechanically honed diamond concrete polishing by Epoxy Fyres Inox.',
  },
  '/work-contact': {
    title: 'Our Work, About & Project Enquiries | Epoxy Fyres Inox',
    description:
      'Browse Epoxy Fyres Inox surface references, learn about our four flooring services, and submit a project enquiry or connect via @epoxyfyresinox.',
  },
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname)
  );

  const navigate = useCallback((route: PageRoute, hash?: string) => {
    const targetUrl = hash ? `${route}#${hash}` : route;
    if (window.location.pathname !== route || window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(route);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[currentRoute];
    document.title = seo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [currentRoute]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#303B46]">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={navigate} />}
        {currentRoute === '/metallic-flake' && <MetallicFlakePage onNavigate={navigate} />}
        {currentRoute === '/industrial-polishing' && (
          <IndustrialPolishingPage onNavigate={navigate} />
        )}
        {currentRoute === '/work-contact' && <WorkContactPage />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
