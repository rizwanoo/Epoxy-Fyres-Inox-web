import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { BorderlessCta } from '../components/BorderlessCta';
import { FLOORING_IMAGES, PageRoute } from '../data/flooringData';

gsap.registerPlugin(ScrollTrigger);

interface MetallicFlakePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export const MetallicFlakePage: React.FC<MetallicFlakePageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.mf-enter', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      });

      gsap.utils.toArray<HTMLElement>('.mf-reveal').forEach((el) => {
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
    <div ref={pageRef} className="pt-20 sm:pt-24 bg-[#FAF8F2]">
      {/* Page Header Split — Untinted Photographic Presence */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="mf-enter text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6] mb-3">
                Surface Systems · 01 &amp; 02
              </p>
              <h1 className="mf-enter font-display font-extrabold text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.0] tracking-[-0.025em] text-[#1E2730]">
                METALLIC EPOXY &amp; FLAKE FLOORING.
              </h1>
              <p className="mf-enter mt-5 text-base sm:text-lg text-[#303B46] leading-relaxed">
                Seamless architectural resin systems contrasting fluid metallic pigment depth with crisp, tactile decorative flake broadcasts.
              </p>
            </div>
            <div className="mf-enter pt-8 flex flex-wrap gap-8">
              <BorderlessCta
                label="REQUEST A QUOTE"
                tone="cobalt"
                onClick={() => onNavigate('/work-contact', 'enquiry-form')}
              />
              <BorderlessCta
                label="VIEW FULL PORTFOLIO"
                tone="dark"
                onClick={() => onNavigate('/work-contact')}
              />
            </div>
          </div>

          <div className="lg:col-span-7 mf-enter">
            <ArchitecturalImage
              src={FLOORING_IMAGES.metallicCloseup.src}
              alt={FLOORING_IMAGES.metallicCloseup.alt}
              title={FLOORING_IMAGES.metallicCloseup.title}
              priority
              className="aspect-[4/3] lg:h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* Metallic Epoxy Showcase */}
      <section className="bg-[#EDF1F4] py-20 lg:py-28 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mf-reveal">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#77838F] mb-2">
                01. Metallic Epoxy
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.06] text-[#1E2730]">
                Light-reactive depth across seamless architectural planes.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
                Metallic epoxy disperses pearlescent and mineral pigments through clear resin, producing one-of-a-kind fluid veining, natural marble-like movement, and crisp daylight reflections across living spaces, galleries, and showrooms.
              </p>
            </div>
          </div>

          {/* Full-width untinted architectural composition + overlapping plate */}
          <div className="mf-reveal">
            <ArchitecturalImage
              src={FLOORING_IMAGES.heroShowroom.src}
              alt={FLOORING_IMAGES.heroShowroom.alt}
              title={FLOORING_IMAGES.heroShowroom.title}
              className="w-full h-[54vh] min-h-[340px] max-h-[640px]"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
              <div className="lg:col-span-4 pt-4 border-t border-[#B9C2CB]">
                <h3 className="font-display font-bold text-lg text-[#1E2730]">Custom Pigment Movement</h3>
                <p className="mt-2 text-sm text-[#303B46]">
                  Every pour develops organic tonal shifts across metallic silver, slate, and champagne gold hues with zero grout lines.
                </p>
              </div>
              <div className="lg:col-span-4 pt-4 border-t border-[#B9C2CB]">
                <h3 className="font-display font-bold text-lg text-[#1E2730]">Daylight &amp; Mirror Reflection</h3>
                <p className="mt-2 text-sm text-[#303B46]">
                  High-clarity resin amplifies natural window light, visually expanding open-plan interiors and reception studios.
                </p>
              </div>
              <div className="lg:col-span-4 pt-4 border-t border-[#D1B477]">
                <h3 className="font-display font-bold text-lg text-[#1E2730]">Bespoke Consultation</h3>
                <p className="mt-2 text-sm text-[#303B46]">
                  Pigment direction and sheen level are tailored per slab condition and lighting orientation during project scoping.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Surface Study Sequence */}
      <section className="bg-[#FAF8F2] py-16 lg:py-24 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-8 mf-reveal">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#77838F]">
            Surface Sequence · Architectural References
          </p>
        </div>
        <div className="editorial-scroll flex gap-6 lg:gap-8 overflow-x-auto px-5 sm:px-8 lg:px-12 pb-6">
          {[
            FLOORING_IMAGES.metallicCloseup,
            FLOORING_IMAGES.heroShowroom,
            FLOORING_IMAGES.flakeStudio,
            FLOORING_IMAGES.installationPrep,
          ].map((asset) => (
            <div key={asset.id} className="shrink-0 w-[82vw] sm:w-[56vw] lg:w-[44vw]">
              <ArchitecturalImage
                src={asset.src}
                alt={asset.alt}
                title={asset.title}
                className="aspect-[16/10] w-full"
              />
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <p className="font-display font-bold text-base text-[#1E2730]">{asset.title}</p>
                <p className="text-xs text-[#77838F] shrink-0">{asset.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Decorative Flake Flooring Showcase */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28 border-t border-[#B9C2CB]/50">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 mf-reveal">
            <ArchitecturalImage
              src={FLOORING_IMAGES.flakeStudio.src}
              alt={FLOORING_IMAGES.flakeStudio.alt}
              title={FLOORING_IMAGES.flakeStudio.title}
              className="aspect-[4/3] w-full"
            />
            <p className="mt-3 text-xs text-[#77838F]">{FLOORING_IMAGES.flakeStudio.sourceNote}</p>
          </div>

          <div className="lg:col-span-5 mf-reveal space-y-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#2459A6]">
              02. Flake Flooring
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.06] text-[#1E2730]">
              Tactile decorative flake finishes built for daily residential &amp; studio life.
            </h2>
            <p className="text-sm sm:text-base text-[#303B46] leading-relaxed">
              Polymer flake systems broadcast layered multi-tonal chips into a pigmented base coat before sealing. The resulting speckled architectural texture masks minor subfloor irregularities and delivers dependable underfoot grip in garages, workshops, and commercial back-of-house spaces.
            </p>

            <div className="pt-4 border-t border-[#B9C2CB]/60 space-y-2 text-sm text-[#303B46]">
              <p>· Seamless wall-to-wall coverage with subtle micro-texture</p>
              <p>· Clean satin appearance suited to sunlit garages and workspaces</p>
              <p>· Tailored flake density discussed directly per project brief</p>
            </div>

            <div className="pt-4 flex flex-wrap gap-8">
              <BorderlessCta
                label="DISCUSS A FLAKE PROJECT"
                tone="cobalt"
                onClick={() => onNavigate('/work-contact', 'enquiry-form')}
              />
              <BorderlessCta
                label="INDUSTRIAL & POLISHING"
                tone="dark"
                onClick={() => onNavigate('/industrial-polishing')}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
