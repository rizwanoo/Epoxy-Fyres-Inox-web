import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BorderlessCta } from '../components/BorderlessCta';
import { FLOORING_IMAGES, PageRoute } from '../data/flooringData';

gsap.registerPlugin(ScrollTrigger);

interface IndustrialPolishingPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const IndustrialPolishingPage: React.FC<IndustrialPolishingPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ip-enter', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      });

      gsap.utils.toArray<HTMLElement>('.ip-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="pt-20 sm:pt-24 bg-[#EDF1F4]">
      {/* Page Hero Editorial Header + Full-Bleed Untinted Industrial Image */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 ip-enter">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6] mb-3">
              Surface Systems · 03 &amp; 04
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.0] tracking-[-0.025em] text-[#1E2730]">
              INDUSTRIAL EPOXY &amp; CONCRETE POLISHING.
            </h1>
          </div>
          <div className="lg:col-span-5 ip-enter space-y-5">
            <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
              High-clarity continuous epoxy coatings for working commercial bays alongside mechanically honed and diamond-polished architectural concrete slabs.
            </p>
            <BorderlessCta
              label="REQUEST INDUSTRIAL QUOTE"
              tone="cobalt"
              onClick={() => onNavigate('/work-contact', 'enquiry-form')}
            />
          </div>
        </div>
      </section>

      <section className="w-full ip-enter">
        <ArchitecturalImage
          src={FLOORING_IMAGES.industrialFacility.src}
          alt={FLOORING_IMAGES.industrialFacility.alt}
          title={FLOORING_IMAGES.industrialFacility.title}
          priority
          className="w-full h-[52vh] min-h-[340px] max-h-[640px]"
        />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-3">
          <p className="text-xs text-[#77838F]">{FLOORING_IMAGES.industrialFacility.sourceNote}</p>
        </div>
      </section>

      {/* Industrial Epoxy Section */}
      <section className="bg-[#FAF8F2] py-20 lg:py-28 mt-12 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 ip-reveal space-y-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6]">
              03. Industrial Epoxy
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] text-[#1E2730]">
              Clean, continuous floorplates for commercial &amp; workshop bays.
            </h2>
            <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
              Industrial epoxy creates a smooth, uniform resin plane across expansive concrete slabs—helping brighten interior work areas through overhead light reflection while simplifying day-to-day floor maintenance.
            </p>
            <div className="pt-4 border-t border-[#B9C2CB]/60 space-y-3 text-sm text-[#303B46]">
              <p>· Uniform titanium grey or custom solid-tone resin finish</p>
              <p>· Continuous seamless surface applied over mechanically profiled concrete</p>
              <p>· System thickness and build specified around your actual slab usage</p>
            </div>
          </div>

          <div className="lg:col-span-6 ip-reveal">
            <ArchitecturalImage
              src={FLOORING_IMAGES.installationPrep.src}
              alt={FLOORING_IMAGES.installationPrep.alt}
              title={FLOORING_IMAGES.installationPrep.title}
              className="aspect-[4/3] w-full"
            />
            <p className="mt-3 text-xs text-[#77838F]">
              {FLOORING_IMAGES.installationPrep.sourceNote}
            </p>
          </div>
        </div>
      </section>

      {/* Concrete Polishing Showcase */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 ip-reveal">
            <ArchitecturalImage
              src={FLOORING_IMAGES.concreteGallery.src}
              alt={FLOORING_IMAGES.concreteGallery.alt}
              title={FLOORING_IMAGES.concreteGallery.title}
              className="aspect-[4/3] w-full"
            />
            <p className="mt-3 text-xs text-[#77838F]">{FLOORING_IMAGES.concreteGallery.sourceNote}</p>
          </div>

          <div className="lg:col-span-5 ip-reveal space-y-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6]">
              04. Concrete Polishing
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] text-[#1E2730]">
              Mechanically refined concrete—authentic stone aggregate, zero topical film.
            </h2>
            <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
              Unlike an epoxy coating, concrete polishing refines the structural concrete slab itself through progressive diamond grinding and honing passes. The finished surface reveals natural mineral aggregate and an architectural satin-to-gloss sheen directly within the stone.
            </p>
            <div className="pt-2">
              <BorderlessCta
                label="BOOK A SLAB CONSULTATION"
                tone="dark"
                onClick={() => onNavigate('/work-contact', 'enquiry-form')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clear Distinction Band: Epoxy Coatings vs. Polished Concrete */}
      <section className="bg-[#EDF1F4] py-20 lg:py-24 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 ip-reveal">
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#77838F] mb-2">
              Choosing Your Surface System
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#1E2730]">
              Epoxy Coatings vs. Concrete Polishing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 pt-8 border-t border-[#B9C2CB]">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-2xl text-[#1E2730]">
                Epoxy Coatings (Metallic, Flake &amp; Industrial)
              </h3>
              <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
                Applies a liquid resin layer directly onto mechanically prepared concrete. Ideal when you want custom metallic pigment art, decorative multi-tonal flake texture, or a uniform solid industrial colour plane.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-bold text-2xl text-[#1E2730]">
                Mechanically Polished Concrete
              </h3>
              <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
                Grinds, hones, and polishes the existing concrete slab itself without laying a topical epoxy skin on top. Ideal for architectural lofts, galleries, and commercial spaces showcasing natural aggregate character.
              </p>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#B9C2CB] flex flex-wrap items-center justify-between gap-6">
            <p className="text-sm text-[#303B46]">
              Unsure which system suits your existing concrete slab? Share slab photos in our project enquiry form.
            </p>
            <BorderlessCta
              label="SEND SLAB DETAILS"
              tone="cobalt"
              onClick={() => onNavigate('/work-contact', 'enquiry-form')}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
