import React from 'react';
import { Instagram } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BorderlessCta } from './BorderlessCta';
import { BRAND_PROFILE, PageRoute } from '../data/flooringData';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#303B46] text-[#FAF8F2] border-t border-[#77838F]/35">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-[#77838F]/35">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block w-fit"
              aria-label="Epoxy Fyres Inox Home"
            >
              <BrandLogo variant="light" size="footer" />
            </a>
            <p className="text-[#B9C2CB] text-sm sm:text-base max-w-md leading-relaxed">
              Architectural surface specialists delivering metallic epoxy, decorative flake flooring, industrial epoxy coatings, and mechanically honed concrete polishing.
            </p>
            <div className="pt-1">
              <a
                href={BRAND_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#D1B477] hover:text-[#FAF8F2] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{BRAND_PROFILE.handle}</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B9C2CB] mb-1">
              Pages
            </p>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-sm text-[#EDF1F4] hover:text-[#D1B477] transition-colors w-fit"
            >
              Home
            </a>
            <a
              href="/metallic-flake"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/metallic-flake');
              }}
              className="text-sm text-[#EDF1F4] hover:text-[#D1B477] transition-colors w-fit"
            >
              Metallic &amp; Flake Flooring
            </a>
            <a
              href="/industrial-polishing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/industrial-polishing');
              }}
              className="text-sm text-[#EDF1F4] hover:text-[#D1B477] transition-colors w-fit"
            >
              Industrial Epoxy &amp; Concrete Polishing
            </a>
            <a
              href="/work-contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/work-contact');
              }}
              className="text-sm text-[#EDF1F4] hover:text-[#D1B477] transition-colors w-fit"
            >
              Our Work, About &amp; Contact
            </a>
          </div>

          {/* Services & Project Enquiry */}
          <div className="lg:col-span-4 flex flex-col gap-3.5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B9C2CB] mb-1">
              Supplied Flooring Services
            </p>
            <p className="text-sm text-[#EDF1F4]">
              Metallic Epoxy · Flake Flooring · Industrial Epoxy · Concrete Polishing
            </p>
            <p className="text-xs text-[#B9C2CB] leading-relaxed mt-1">
              Direct phone, email, and regional address are intentionally omitted until verified on official channels. Enquiries are handled via the project form or Instagram.
            </p>
            <div className="pt-2">
              <BorderlessCta
                label="START PROJECT ENQUIRY"
                tone="gold"
                onClick={() => onNavigate('/work-contact', 'enquiry-form')}
              />
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[#B9C2CB]">
          <p>© {new Date().getFullYear()} Epoxy Fyres Inox. All rights reserved.</p>
          <p>Instagram: @epoxyfyresinox · Category: Epoxy Flooring</p>
        </div>
      </div>
    </footer>
  );
};
