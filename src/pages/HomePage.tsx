import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BorderlessCta } from '../components/BorderlessCta';
import { BRAND_PROFILE, FLOORING_IMAGES, PageRoute, SERVICE_PILLARS } from '../data/flooringData';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.to('.hero-parallax-img', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* SECTION 1: FULL-BLEED UNTINTED HERO — ZERO TINT, ZERO DARK OVERLAY, ZERO GRADIENT */}
      <section className="hero-section relative w-full h-[94vh] min-h-[680px] max-h-[1040px] overflow-hidden bg-[#FAF8F2]">
        <img
          src={FLOORING_IMAGES.heroShowroom.src}
          alt={FLOORING_IMAGES.heroShowroom.alt}
          referrerPolicy="no-referrer"
          className="hero-parallax-img absolute inset-0 w-full h-full object-cover object-bottom scale-[1.04]"
        />

        {/* Editorial Headline placed directly over the naturally bright upper architectural space without ANY tint or overlay box */}
        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 lg:pt-32 flex flex-col justify-start">
          <div className="max-w-2xl">
            <p className="hero-stagger text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6] mb-3 [text-shadow:0_1px_12px_rgba(255,255,255,0.85)]">
              EPOXY FYRES INOX · ARCHITECTURAL FLOORING
            </p>
            <h1 className="hero-stagger font-display font-extrabold text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.98] tracking-[-0.025em] text-[#1E2730] [text-shadow:0_2px_20px_rgba(255,255,255,0.82)]">
              CONCRETE TRANSFORMED.
              <br />
              SURFACES REDEFINED.
            </h1>
            <p className="hero-stagger mt-4 sm:mt-5 text-sm sm:text-base lg:text-[17px] font-medium text-[#303B46] max-w-xl leading-relaxed [text-shadow:0_1px_14px_rgba(255,255,255,0.9)]">
              Premium flake, metallic and industrial epoxy flooring with professional concrete polishing solutions.
            </p>
            <div className="hero-stagger mt-6 sm:mt-8 flex flex-wrap items-center gap-8 sm:gap-10">
              <BorderlessCta
                label="EXPLORE OUR FLOORING"
                tone="dark"
                onClick={() => onNavigate('/metallic-flake')}
              />
              <BorderlessCta
                label="REQUEST A QUOTE"
                tone="cobalt"
                onClick={() => onNavigate('/work-contact', 'enquiry-form')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BRAND INTRODUCTION (WARM IVORY) */}
      <section className="bg-[#FAF8F2] py-20 lg:py-28 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 reveal-block">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#77838F] mb-3">
              01. The Surface Studio
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] tracking-[-0.02em] text-[#1E2730]">
              Architectural floors poured and honed to elevate raw concrete.
            </h2>
          </div>
          <div className="lg:col-span-7 reveal-block space-y-6">
            <p className="text-base sm:text-lg text-[#303B46] leading-relaxed max-w-2xl">
              Epoxy Fyres Inox approaches every residential, commercial, and industrial slab as a continuous architectural plane. Rather than hiding concrete beneath seams or tiles, our four specialist disciplines transform the structural slab itself.
            </p>
            <div className="pt-4 border-t border-[#B9C2CB]/50 flex flex-wrap gap-x-8 gap-y-2 text-xs sm:text-sm font-medium text-[#77838F]">
              <span>Metallic Epoxy</span>
              <span aria-hidden="true">·</span>
              <span>Flake Flooring</span>
              <span aria-hidden="true">·</span>
              <span>Industrial Epoxy</span>
              <span aria-hidden="true">·</span>
              <span>Concrete Polishing</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: METALLIC EPOXY & FLAKE SHOWCASE (ICE GREY — ASYMMETRIC SPLIT WITHOUT CARDS) */}
      <section className="bg-[#EDF1F4] py-20 lg:py-28 border-t border-[#B9C2CB]/45">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-24 lg:space-y-32">
          {/* Pillar 01: Metallic Epoxy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 reveal-block">
              <ArchitecturalImage
                src={SERVICE_PILLARS[0].image.src}
                alt={SERVICE_PILLARS[0].image.alt}
                title={SERVICE_PILLARS[0].image.title}
                className="aspect-[4/3] w-full"
              />
              <p className="mt-3 text-xs text-[#77838F]">
                {SERVICE_PILLARS[0].image.sourceNote}
              </p>
            </div>
            <div className="lg:col-span-5 reveal-block space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6]">
                01. {SERVICE_PILLARS[0].name}
              </p>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] text-[#1E2730]">
                Fluid metallic depth with natural mineral reflection.
              </h3>
              <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
                {SERVICE_PILLARS[0].summary}
              </p>
              <p className="text-xs text-[#77838F]">{SERVICE_PILLARS[0].highlights}</p>
              <div className="pt-2">
                <BorderlessCta
                  label={SERVICE_PILLARS[0].cta}
                  tone="dark"
                  onClick={() => onNavigate('/metallic-flake')}
                />
              </div>
            </div>
          </div>

          {/* Pillar 02: Flake Flooring */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 lg:order-1 order-2 reveal-block space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6]">
                02. {SERVICE_PILLARS[1].name}
              </p>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] text-[#1E2730]">
                Crisp decorative flake broadcast for residential &amp; commercial spaces.
              </h3>
              <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
                {SERVICE_PILLARS[1].summary}
              </p>
              <p className="text-xs text-[#77838F]">{SERVICE_PILLARS[1].highlights}</p>
              <div className="pt-2">
                <BorderlessCta
                  label={SERVICE_PILLARS[1].cta}
                  tone="dark"
                  onClick={() => onNavigate('/metallic-flake')}
                />
              </div>
            </div>
            <div className="lg:col-span-7 lg:order-2 order-1 reveal-block">
              <ArchitecturalImage
                src={SERVICE_PILLARS[1].image.src}
                alt={SERVICE_PILLARS[1].image.alt}
                title={SERVICE_PILLARS[1].image.title}
                className="aspect-[4/3] w-full"
              />
              <p className="mt-3 text-xs text-[#77838F]">
                {SERVICE_PILLARS[1].image.sourceNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FULL-BLEED INDUSTRIAL EPOXY PANORAMA */}
      <section className="bg-[#FAF8F2] py-20 lg:py-28 border-t border-[#B9C2CB]/45">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 reveal-block">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6] mb-3">
                03. Industrial Epoxy
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.05] text-[#1E2730]">
                Continuous epoxy floorplates engineered for clean working environments.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-end gap-4">
              <p className="text-sm sm:text-base text-[#303B46] lg:text-right max-w-md">
                {SERVICE_PILLARS[2].summary}
              </p>
              <BorderlessCta
                label="INDUSTRIAL FLOORING"
                tone="cobalt"
                onClick={() => onNavigate('/industrial-polishing')}
              />
            </div>
          </div>
        </div>

        <div className="w-full reveal-block">
          <ArchitecturalImage
            src={FLOORING_IMAGES.industrialFacility.src}
            alt={FLOORING_IMAGES.industrialFacility.alt}
            title={FLOORING_IMAGES.industrialFacility.title}
            className="w-full h-[52vh] min-h-[360px] max-h-[680px]"
          />
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-3">
            <p className="text-xs text-[#77838F]">{FLOORING_IMAGES.industrialFacility.sourceNote}</p>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONCRETE POLISHING & INSTALLATION CRAFT (PURE WHITE + SUBTLE SILVER) */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28 border-t border-[#B9C2CB]/45">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-7 reveal-block flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6] mb-3">
                04. Concrete Polishing &amp; Surface Preparation
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] text-[#1E2730] max-w-xl">
                Mechanical diamond honing meets disciplined resin installation.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#303B46] leading-relaxed max-w-xl">
                {SERVICE_PILLARS[3].summary} Every finish—whether topical resin or bare diamond-honed concrete—begins with thorough mechanical preparation of the existing slab.
              </p>
              <div className="mt-6">
                <BorderlessCta
                  label="CONCRETE POLISHING"
                  tone="dark"
                  onClick={() => onNavigate('/industrial-polishing')}
                />
              </div>
            </div>

            <div className="mt-10">
              <ArchitecturalImage
                src={FLOORING_IMAGES.concreteGallery.src}
                alt={FLOORING_IMAGES.concreteGallery.alt}
                title={FLOORING_IMAGES.concreteGallery.title}
                className="aspect-[4/3] w-full"
              />
              <p className="mt-3 text-xs text-[#77838F]">{FLOORING_IMAGES.concreteGallery.sourceNote}</p>
            </div>
          </div>

          <div className="lg:col-span-5 reveal-block flex flex-col justify-between">
            <ArchitecturalImage
              src={FLOORING_IMAGES.installationPrep.src}
              alt={FLOORING_IMAGES.installationPrep.alt}
              title={FLOORING_IMAGES.installationPrep.title}
              className="aspect-[3/4] w-full h-full min-h-[420px]"
            />
            <div className="mt-4 space-y-2">
              <p className="font-display font-bold text-lg text-[#1E2730]">
                Prepared Slab Integrity
              </p>
              <p className="text-sm text-[#303B46] leading-relaxed">
                Diamond planetary grinding opens the concrete pore structure prior to notched-trowel resin placement or multi-step concrete polishing.
              </p>
              <p className="text-xs text-[#77838F]">{FLOORING_IMAGES.installationPrep.sourceNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY EPOXY FYRES INOX + QUOTATION CTA (WARM IVORY) */}
      <section className="bg-[#FAF8F2] py-20 lg:py-28 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 reveal-block">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-14 border-b border-[#B9C2CB]/55">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#77838F] mb-3">
                Studio Approach
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] text-[#1E2730]">
                Focused on four core flooring systems—nothing diluted.
              </h2>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              <div className="pt-4 border-t border-[#D1B477]">
                <h3 className="font-display font-bold text-lg text-[#1E2730]">
                  Dedicated Epoxy &amp; Polishing Scope
                </h3>
                <p className="mt-2 text-sm text-[#303B46] leading-relaxed">
                  Exclusively focused on Metallic Epoxy, Flake Flooring, Industrial Epoxy, and Concrete Polishing.
                </p>
              </div>
              <div className="pt-4 border-t border-[#D1B477]">
                <h3 className="font-display font-bold text-lg text-[#1E2730]">
                  Architectural Light &amp; Finish Clarity
                </h3>
                <p className="mt-2 text-sm text-[#303B46] leading-relaxed">
                  Clean, continuous surfaces curated to complement modern interiors, residential garages, and commercial bays.
                </p>
              </div>
              <div className="pt-4 border-t border-[#B9C2CB]">
                <h3 className="font-display font-bold text-lg text-[#1E2730]">
                  Direct Project Consultation
                </h3>
                <p className="mt-2 text-sm text-[#303B46] leading-relaxed">
                  Share your slab size, environment, and reference photos directly via our project enquiry form or {BRAND_PROFILE.handle}.
                </p>
              </div>
              <div className="pt-4 border-t border-[#B9C2CB]">
                <h3 className="font-display font-bold text-lg text-[#1E2730]">
                  Transparent Visual Reference
                </h3>
                <p className="mt-2 text-sm text-[#303B46] leading-relaxed">
                  Honest architectural surface examples presented cleanly without fabricated claims or unverified metrics.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#1E2730]">
                Planning a residential, commercial, or industrial floor?
              </h3>
              <p className="text-sm sm:text-base text-[#303B46] mt-1">
                Submit your area dimensions and preferred system for a tailored project consultation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-8">
              <BorderlessCta
                label="REQUEST A QUOTE"
                tone="cobalt"
                onClick={() => onNavigate('/work-contact', 'enquiry-form')}
              />
              <BorderlessCta
                label="FOLLOW @EPOXYFYRESINOX"
                href={BRAND_PROFILE.instagramUrl}
                external
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
