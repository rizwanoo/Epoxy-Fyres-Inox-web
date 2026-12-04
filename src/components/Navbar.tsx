import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BorderlessCta } from './BorderlessCta';
import { PageRoute } from '../data/flooringData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Metallic & Flake', route: '/metallic-flake' },
  { label: 'Industrial & Concrete', route: '/industrial-polishing' },
  { label: 'Work & Contact', route: '/work-contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#FAF8F2]/95 backdrop-blur-md border-b border-[#B9C2CB]/45'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 lg:h-22 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Noticeably Large Original Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          aria-label="Epoxy Fyres Inox Home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2459A6]"
        >
          <BrandLogo variant="dark" size="navbar" />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2459A6] ${
                  isActive ? 'text-[#2459A6]' : 'text-[#1E2730] hover:text-[#2459A6]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#2459A6] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Borderless Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:block">
            <BorderlessCta
              label="REQUEST A QUOTE"
              tone="dark"
              onClick={() => handleLinkClick('/work-contact', 'enquiry-form')}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1E2730] hover:text-[#2459A6] transition-colors focus-visible:outline-2 focus-visible:outline-[#2459A6]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#FAF8F2] border-t border-[#B9C2CB]/45 px-6 py-6 flex flex-col gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`text-lg font-display font-bold tracking-tight py-1 ${
                  isActive ? 'text-[#2459A6]' : 'text-[#303B46]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 border-t border-[#B9C2CB]/40">
            <BorderlessCta
              label="REQUEST A QUOTE"
              tone="cobalt"
              onClick={() => handleLinkClick('/work-contact', 'enquiry-form')}
            />
          </div>
        </nav>
      )}
    </header>
  );
};
