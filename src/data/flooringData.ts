export type PageRoute = '/' | '/metallic-flake' | '/industrial-polishing' | '/work-contact';

export interface FlooringImageAsset {
  id: string;
  src: string;
  alt: string;
  category: 'Metallic Epoxy' | 'Flake Flooring' | 'Industrial Epoxy' | 'Concrete Polishing' | 'Installation Process';
  title: string;
  caption: string;
  sourceNote: string;
  aspectClass: string;
}

export const BRAND_PROFILE = {
  name: 'EPOXY FYRES INOX',
  handle: '@epoxyfyresinox',
  instagramUrl: 'https://www.instagram.com/epoxyfyresinox/',
  category: 'Epoxy Flooring',
  instagramStats: {
    posts: '1 post',
    followers: 'Approx. 71 followers',
    following: 'Approx. 23 following',
  },
  suppliedServices: [
    'Flake Flooring',
    'Metallic Epoxy',
    'Industrial Epoxy',
    'Concrete Polishing',
  ] as const,
  disclosure:
    'Public access to @epoxyfyresinox on Instagram currently lists 1 post behind Instagram login walls; no phone number, email address, or physical service region has been publicly published. Architectural surface imagery shown across these showcases serves as material reference for the four supplied services.',
};

export const FLOORING_IMAGES: Record<string, FlooringImageAsset> = {
  heroShowroom: {
    id: 'hero-metallic-showroom',
    src: '/src/assets/images/hero_metallic_showroom_1796385139070.jpg',
    alt: 'Sunlit architectural gallery with seamless silver and champagne metallic epoxy flooring',
    category: 'Metallic Epoxy',
    title: 'Architectural Metallic Showroom Surface',
    caption: 'Seamless poured metallic resin flowing across a naturally daylit architectural gallery.',
    sourceNote: 'Architectural Surface Reference · Metallic Epoxy',
    aspectClass: 'aspect-video',
  },
  metallicCloseup: {
    id: 'metallic-epoxy-closeup',
    src: '/src/assets/images/metallic_epoxy_closeup_1796385139823.jpg',
    alt: 'Close-up of cured metallic epoxy floor with silver, slate, and champagne gold mineral veining',
    category: 'Metallic Epoxy',
    title: 'Mineral Pigment & Depth Study',
    caption: 'Fluid metallic pigment dispersion combining titanium silver, deep slate, and warm champagne gold.',
    sourceNote: 'Architectural Surface Reference · Metallic Epoxy',
    aspectClass: 'aspect-[4/3]',
  },
  flakeStudio: {
    id: 'flake-flooring-studio',
    src: '/src/assets/images/flake_flooring_studio_1796385140314.jpg',
    alt: 'Bright residential studio garage featuring seamless cool-grey and ivory decorative flake flooring',
    category: 'Flake Flooring',
    title: 'Decorative Flake Broadcast System',
    caption: 'Textured multi-tonal flake coverage engineered for clean residential garages and working studios.',
    sourceNote: 'Architectural Surface Reference · Flake Flooring',
    aspectClass: 'aspect-[4/3]',
  },
  industrialFacility: {
    id: 'industrial-epoxy-facility',
    src: '/src/assets/images/industrial_epoxy_facility_1796385140243.jpg',
    alt: 'Wide industrial production facility with continuous titanium grey high-build epoxy flooring',
    category: 'Industrial Epoxy',
    title: 'Continuous Industrial Bay Coating',
    caption: 'Seamless grey resin floor spanning an expansive commercial and industrial facility floorplate.',
    sourceNote: 'Architectural Surface Reference · Industrial Epoxy',
    aspectClass: 'aspect-video',
  },
  concreteGallery: {
    id: 'concrete-polishing-gallery',
    src: '/src/assets/images/concrete_polishing_gallery_1796385141551.jpg',
    alt: 'Sunlit loft interior with diamond-honed and mechanically polished aggregate concrete flooring',
    category: 'Concrete Polishing',
    title: 'Diamond-Honed Polished Concrete',
    caption: 'Mechanically ground and refined concrete slab revealing natural stone aggregate and satin sheen.',
    sourceNote: 'Architectural Surface Reference · Concrete Polishing',
    aspectClass: 'aspect-[4/3]',
  },
  installationPrep: {
    id: 'installation-process-prep',
    src: '/src/assets/images/installation_process_prep_1796385141233.jpg',
    alt: 'Mechanical concrete surface grinding and notched stainless steel trowel epoxy application',
    category: 'Installation Process',
    title: 'Substrate Preparation & Trowel Application',
    caption: 'Diamond planetary grinding paired with stainless steel notched trowel resin placement.',
    sourceNote: 'Architectural Surface Reference · Installation Craft',
    aspectClass: 'aspect-[3/4]',
  },
};

export const SERVICE_PILLARS = [
  {
    index: '01',
    name: 'Metallic Epoxy',
    route: '/metallic-flake' as PageRoute,
    cta: 'DISCOVER METALLIC EPOXY',
    summary:
      'Seamless architectural resin floors infused with mineral metallic pigments that capture ambient daylight and mirror-like depth.',
    highlights: 'Custom liquid veining · Seamless monolithic plane · Architectural reflection',
    image: FLOORING_IMAGES.metallicCloseup,
  },
  {
    index: '02',
    name: 'Flake Flooring',
    route: '/metallic-flake' as PageRoute,
    cta: 'VIEW FLAKE SYSTEMS',
    summary:
      'Multi-tonal decorative polymer flake surfaces delivering crisp architectural speckle texture and practical everyday grip.',
    highlights: 'Broadcast flake texture · Clean matte-satin sheen · Residential & commercial fit',
    image: FLOORING_IMAGES.flakeStudio,
  },
  {
    index: '03',
    name: 'Industrial Epoxy',
    route: '/industrial-polishing' as PageRoute,
    cta: 'INDUSTRIAL FLOORING',
    summary:
      'Continuous, joint-minimised epoxy floor coatings tailored for clean warehouses, workshops, and commercial work zones.',
    highlights: 'Unbroken slab coverage · Light-reflective finish · Clean operational bays',
    image: FLOORING_IMAGES.industrialFacility,
  },
  {
    index: '04',
    name: 'Concrete Polishing',
    route: '/industrial-polishing' as PageRoute,
    cta: 'CONCRETE POLISHING',
    summary:
      'Mechanical diamond grinding and progressive honing that refines raw concrete into a dense, natural stone-like floor without topical resin film.',
    highlights: 'Direct slab refinement · Exposed aggregate clarity · Natural satin lustre',
    image: FLOORING_IMAGES.concreteGallery,
  },
];
