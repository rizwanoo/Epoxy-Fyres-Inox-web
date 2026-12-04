import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, X } from 'lucide-react';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BorderlessCta } from '../components/BorderlessCta';
import { EnquiryForm } from '../components/EnquiryForm';
import { BRAND_PROFILE, FLOORING_IMAGES, FlooringImageAsset } from '../data/flooringData';

gsap.registerPlugin(ScrollTrigger);

type FilterCategory =
  | 'All'
  | 'Metallic Epoxy'
  | 'Flake Flooring'
  | 'Industrial Epoxy'
  | 'Concrete Polishing'
  | 'Installation Process';

const FILTER_OPTIONS: FilterCategory[] = [
  'All',
  'Metallic Epoxy',
  'Flake Flooring',
  'Industrial Epoxy',
  'Concrete Polishing',
  'Installation Process',
];

export const WorkContactPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [lightboxAsset, setLightboxAsset] = useState<FlooringImageAsset | null>(null);

  const galleryAssets = useMemo(() => {
    const all = Object.values(FLOORING_IMAGES);
    if (activeFilter === 'All') return all;
    return all.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.wc-enter', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxAsset(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div ref={pageRef} className="pt-20 sm:pt-24 bg-[#FAF8F2]">
      {/* Page Intro & Open Architectural Gallery */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#B9C2CB]/55">
          <div className="lg:col-span-7 wc-enter">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6] mb-3">
              Surface Reference Gallery &amp; Studio Contact
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.0] tracking-[-0.025em] text-[#1E2730]">
              OUR WORK, ABOUT &amp; PROJECT ENQUIRIES.
            </h1>
          </div>
          <div className="lg:col-span-5 wc-enter">
            <p className="text-sm text-[#303B46] leading-relaxed">
              {BRAND_PROFILE.disclosure}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs (Clean functional buttons, zero pill clutter) */}
        <div
          role="tablist"
          aria-label="Filter surface references by system"
          className="wc-enter flex flex-wrap items-center gap-x-6 gap-y-2 py-6 border-b border-[#B9C2CB]/45"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`py-1.5 text-xs sm:text-sm font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-[#2459A6] border-[#2459A6]'
                    : 'text-[#77838F] border-transparent hover:text-[#1E2730]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Open Asymmetric Architectural Gallery (No round or square cards) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-16 items-start">
          {galleryAssets.map((asset, index) => {
            const isWide = index % 3 === 0;
            return (
              <figure
                key={asset.id}
                className={isWide ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <ArchitecturalImage
                  src={asset.src}
                  alt={asset.alt}
                  title={asset.title}
                  onClick={() => setLightboxAsset(asset)}
                  className={`${isWide ? 'aspect-[16/10]' : 'aspect-[4/3]'} w-full transition-transform duration-300 hover:scale-[1.01]`}
                />
                <figcaption className="mt-4 pt-3 border-t border-[#B9C2CB]/55 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-display font-bold text-lg sm:text-xl text-[#1E2730]">
                      {asset.title}
                    </h2>
                    <span className="text-xs font-medium text-[#2459A6] shrink-0">
                      {asset.category}
                    </span>
                  </div>
                  <p className="text-sm text-[#303B46]">{asset.caption}</p>
                  <p className="text-xs text-[#77838F] mt-0.5">{asset.sourceNote}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      {/* About Epoxy Fyres Inox (Verified Facts Only) */}
      <section className="bg-[#EDF1F4] py-20 lg:py-24 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#77838F] mb-3">
              About The Brand
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] text-[#1E2730]">
              EPOXY FYRES INOX
            </h2>
            <p className="mt-4 text-sm text-[#303B46] leading-relaxed">
              Verified official profile: {BRAND_PROFILE.handle} · Category: {BRAND_PROFILE.category} ·{' '}
              {BRAND_PROFILE.instagramStats.posts} · {BRAND_PROFILE.instagramStats.followers}.
            </p>
            <div className="mt-6">
              <BorderlessCta
                label="CONNECT ON INSTAGRAM"
                href={BRAND_PROFILE.instagramUrl}
                external
                tone="cobalt"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-base sm:text-lg text-[#303B46] leading-relaxed">
              Epoxy Fyres Inox specialises in architectural and heavy-duty concrete surface transformations across four supplied service lines: Flake Flooring, Metallic Epoxy, Industrial Epoxy, and Concrete Polishing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#B9C2CB]">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#77838F] mb-2">
                  Supplied Services
                </p>
                <p className="text-sm text-[#1E2730] font-medium">
                  Flake Flooring · Metallic Epoxy · Industrial Epoxy · Concrete Polishing
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#77838F] mb-2">
                  Official Direct Channel
                </p>
                <a
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2459A6] hover:text-[#1E2730] transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>instagram.com/epoxyfyresinox</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Enquiry Form */}
      <section id="enquiry-form" className="bg-[#FFFFFF] py-20 lg:py-28 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6]">
              Project Enquiry
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] text-[#1E2730]">
              Request a flooring quote or slab consultation.
            </h2>
            <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
              Provide your project location, approximate floor area, and flooring system preference. You may also attach up to three photographs of your existing concrete slab.
            </p>
            <div className="pt-4 border-t border-[#B9C2CB]/55 space-y-2 text-xs text-[#77838F]">
              <p>No phone number or email address has been publicly supplied yet.</p>
              <p>
                For immediate direct messaging, reach{' '}
                <a
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2459A6] font-semibold underline"
                >
                  @epoxyfyresinox
                </a>{' '}
                on Instagram.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* Unobstructed High-Resolution Lightbox Viewer */}
      {lightboxAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAsset.title}
          onClick={() => setLightboxAsset(null)}
          className="fixed inset-0 z-50 bg-[#1E2730]/92 flex flex-col justify-center items-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col gap-4"
          >
            <div className="flex items-center justify-between text-[#FAF8F2]">
              <div>
                <p className="font-display font-bold text-xl">{lightboxAsset.title}</p>
                <p className="text-xs text-[#B9C2CB]">{lightboxAsset.sourceNote}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxAsset(null)}
                aria-label="Close image preview"
                className="inline-flex items-center justify-center w-11 h-11 text-[#FAF8F2] hover:text-[#D1B477] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <img
              src={lightboxAsset.src}
              alt={lightboxAsset.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[78vh] object-contain bg-[#303B46]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
