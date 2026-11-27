export interface ProjectImage {
  sm: string;
  lg: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface PortfolioProject {
  id: string;
  name: string;
  category: 'Patios & Pools' | 'Front Entrances' | 'Walls & Steps' | 'Turf & Recreation';
  categoryLabel: string;
  summary: string;
  visibleElements: string[];
  featured?: boolean;
  aspectClass: string;
  images: ProjectImage[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  projectOptionValue: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  imageSm: string;
  imageLg: string;
  imageAlt: string;
  secondaryImageSm?: string;
  secondaryImageLg?: string;
  secondaryImageAlt?: string;
}

export const BUSINESS_INFO = {
  name: 'Lakes Landscapes',
  contactPerson: 'Olly',
  phoneDisplay: '416-209-9491',
  phoneHref: 'tel:+14162099491',
  email: 'lakes.landscapes@outlook.com',
  emailHref: 'mailto:lakes.landscapes@outlook.com',
  location: 'Ajax, Ontario, Canada',
  established: '2021',
  websiteUrl: 'https://www.lakeslandscapes.ca/',
  instagramUrl: 'https://www.instagram.com/lakeslandscapes_/',
  instagramHandle: '@lakeslandscapes_',
  positioningLine: 'Complete outdoor transformations, from the first idea to the finished space.',
  serviceAreas: [
    {
      name: 'Durham Region',
      detail: 'Home base in Ajax with full residential hardscape and landscaping coverage across the region.',
    },
    {
      name: 'Toronto GTA',
      detail: 'Front yard entrances, interlock driveways, patios, and backyard stonework throughout the GTA.',
    },
    {
      name: 'York',
      detail: 'Retaining walls, natural stone staircases, walkways, and full property improvements.',
    },
    {
      name: 'Peel',
      detail: 'Interlocking patios, front walkway upgrades, stone steps, and outdoor living spaces.',
    },
    {
      name: 'Northumberland',
      detail: 'Large-format patios, armour stone features, grading, and complete outdoor builds.',
    },
    {
      name: 'Peterborough',
      detail: 'Natural stone construction, retaining walls, lot preparation, and residential hardscaping.',
    },
  ],
} as const;

export const PROJECT_TYPE_OPTIONS = [
  'Interlocking patio or walkway',
  'Retaining wall or natural stone',
  'Driveway or entrance',
  'Fence or deck',
  'Excavation or grading',
  'Planting or sod installation',
  'Other landscaping project',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'interlock-patios',
    number: '01',
    title: 'Interlock Patios & Walkways',
    projectOptionValue: 'Interlocking patio or walkway',
    summary:
      'Durable interlocking stone built for everyday outdoor living—from spacious backyard entertainment patios to front walkways, bordered pathways, patio extensions, and integrated driveway-to-patio layouts.',
    highlights: [
      'Outdoor patios & extensions',
      'Front walkways & curved pathways',
      'Contrasting border detailing & steps',
      'Driveway and patio combinations',
    ],
    ctaLabel: 'Discuss Your Patio Project',
    imageSm: '/src/assets/images/walkway_wide_sm.webp',
    imageLg: '/src/assets/images/walkway_wide_lg.webp',
    imageAlt: 'Grey interlocking paver walkway with contrasting charcoal black border detailing by Lakes Landscapes',
    secondaryImageSm: '/src/assets/images/esther_1_sm.webp',
    secondaryImageLg: '/src/assets/images/esther_1_lg.webp',
    secondaryImageAlt: 'Large grey interlock slab patio with black border and deck',
  },
  {
    id: 'retaining-walls',
    number: '02',
    title: 'Retaining Walls & Natural Stone',
    projectOptionValue: 'Retaining wall or natural stone',
    summary:
      'Structural stonework that manages elevation changes while framing your property with clean architectural lines. Built with retaining wall block, heavy armour stone, natural stone treads, and raised garden beds.',
    highlights: [
      'Structural retaining walls',
      'Armour stone walls & natural stone features',
      'Black stone steps & full staircases',
      'Raised stone garden beds & porch overlays',
    ],
    ctaLabel: 'Explore Stonework Options',
    imageSm: '/src/assets/images/stone_staircase_sm.webp',
    imageLg: '/src/assets/images/stone_staircase_lg.webp',
    imageAlt: 'Armour stone retaining wall paired with custom black stone staircase by Lakes Landscapes',
  },
  {
    id: 'driveways-entrances',
    number: '03',
    title: 'Driveways & Front Entrances',
    projectOptionValue: 'Driveway or entrance',
    summary:
      'Create a lasting first impression with a cohesive front entrance. We coordinate interlocking driveways, front porch natural stone overlays, staircases, walkways, and integrated feature beds.',
    highlights: [
      'Interlocking paver driveways',
      'Natural stone front porch overlays',
      'Walkway and front stair combinations',
      'Driveway and patio transitions',
    ],
    ctaLabel: 'Plan Your Entrance',
    imageSm: '/src/assets/images/driveway_1_sm.webp',
    imageLg: '/src/assets/images/driveway_1_lg.webp',
    imageAlt: 'Grey interlocking paver driveway and patio combination with clean border edge',
  },
  {
    id: 'fences-decks',
    number: '04',
    title: 'Fences & Decks',
    projectOptionValue: 'Fence or deck',
    summary:
      'Practical outdoor wood structures that define privacy boundaries and extend usable backyard space directly alongside your patio and stone features.',
    highlights: [
      'Residential fencing installations',
      'Backyard decks paired with stone patios',
      'Coordinated grading and hardscape tie-ins',
    ],
    ctaLabel: 'Discuss Your Outdoor Structure',
    imageSm: '/src/assets/images/esther_2_sm.webp',
    imageLg: '/src/assets/images/esther_2_lg.webp',
    imageAlt: 'Grey interlocking stone patio paired with a newly built backyard deck',
  },
  {
    id: 'excavation-grading',
    number: '05',
    title: 'Excavation, Grading & Lot Clearing',
    projectOptionValue: 'Excavation or grading',
    summary:
      'Reliable hardscape and landscape projects start below the surface. Site preparation, excavation, proper grading, and lot clearing form an essential part of our full-service construction workflow.',
    highlights: [
      'Site excavation & base preparation',
      'Property grading & elevation shaping',
      'Lot clearing for residential improvements',
    ],
    ctaLabel: 'Discuss Your Site Requirements',
    imageSm: '/src/assets/images/claremont_3_sm.webp',
    imageLg: '/src/assets/images/claremont_3_lg.webp',
    imageAlt: 'Graded poolside interlock patio with multi-level retaining walls',
  },
  {
    id: 'planting-sod',
    number: '06',
    title: 'Planting & Sod Installation',
    projectOptionValue: 'Planting or sod installation',
    summary:
      'Complete the transition from stonework to greenery with fresh sod installation, structured evergreen planting beds, and refined lawn improvements tailored to your yard.',
    highlights: [
      'Fresh sod installation & lawn renewal',
      'Evergreen & ornamental garden beds',
      'Softscape finishes around patios and walkways',
    ],
    ctaLabel: 'Improve Your Outdoor Space',
    imageSm: '/src/assets/images/turf_2_sm.webp',
    imageLg: '/src/assets/images/turf_2_lg.webp',
    imageAlt: 'Finished evergreen garden bed and fresh green turf landscaping by Lakes Landscapes',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'project-divine',
    name: 'Project Divine',
    category: 'Front Entrances',
    categoryLabel: 'Front Entrance & Stonework',
    featured: true,
    aspectClass: 'aspect-[4/3]',
    summary:
      'An updated front entrance featuring a raised feature garden bed, a custom backlit home sign, a new walkway and stairs, and a natural stone porch overlay with dusk exterior lighting.',
    visibleElements: [
      'Raised feature garden bed',
      'Custom backlit home sign',
      'New interlocking walkway & stairs',
      'Natural stone porch overlay',
    ],
    images: [
      {
        sm: '/src/assets/images/divine_dusk_sm.webp',
        lg: '/src/assets/images/divine_dusk_lg.webp',
        alt: 'Project Divine dusk exterior view showing illuminated front entrance, garden bed, and natural stone porch overlay',
        caption: 'Completed front entrance illuminated at dusk with architectural accent lighting.',
        width: 1440,
        height: 1080,
      },
      {
        sm: '/src/assets/images/divine_1_sm.webp',
        lg: '/src/assets/images/divine_1_lg.webp',
        alt: 'Project Divine landscaped front entrance with walkway, stairs, and porch stone overlay',
        caption: 'Daytime view of the new walkway, stairs, and natural stone porch overlay.',
        width: 1200,
        height: 1600,
      },
      {
        sm: '/src/assets/images/divine_2_sm.webp',
        lg: '/src/assets/images/divine_2_lg.webp',
        alt: 'Project Divine custom backlit home sign mounted on raised stone feature garden bed',
        caption: 'Detail of the raised feature garden bed with custom backlit address sign.',
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    id: 'project-claremont',
    name: 'Project Claremont',
    category: 'Patios & Pools',
    categoryLabel: 'Poolside Patio & Retaining Walls',
    aspectClass: 'aspect-[3/4]',
    summary:
      'A multi-level backyard surrounding a swimming pool, pairing bold black stone steps with structured grey retaining walls and expansive interlocking patio surfaces.',
    visibleElements: [
      'Black stone steps',
      'Grey retaining walls',
      'Interlock patio around swimming pool',
    ],
    images: [
      {
        sm: '/src/assets/images/claremont_1_sm.webp',
        lg: '/src/assets/images/claremont_1_lg.webp',
        alt: 'Project Claremont black stone steps paired with grey retaining walls and autumn foliage',
        caption: 'Wide black stone steps framed by tiered grey retaining walls.',
        width: 1200,
        height: 1600,
      },
      {
        sm: '/src/assets/images/claremont_3_sm.webp',
        lg: '/src/assets/images/claremont_3_lg.webp',
        alt: 'Project Claremont interlock patio around swimming pool with retaining walls',
        caption: 'Interlocking pool surround integrated with perimeter retaining walls.',
        width: 1200,
        height: 1600,
      },
      {
        sm: '/src/assets/images/claremont_2_sm.webp',
        lg: '/src/assets/images/claremont_2_lg.webp',
        alt: 'Project Claremont black stone steps meeting grey interlock patio surface',
        caption: 'Clean transition between dark stone treads and grey patio slabs.',
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    id: 'project-esther',
    name: 'Project Esther',
    category: 'Patios & Pools',
    categoryLabel: 'Interlock Patio & Deck',
    aspectClass: 'aspect-[3/4]',
    summary:
      'A spacious backyard build centred on a large grey interlocking slab patio framed with crisp black border detailing, paired with a newly built deck and connecting walkway.',
    visibleElements: [
      'Large grey interlock slab patio',
      'Contrasting black border detailing',
      'New backyard deck',
      'Connecting walkway & retaining wall',
    ],
    images: [
      {
        sm: '/src/assets/images/esther_1_sm.webp',
        lg: '/src/assets/images/esther_1_lg.webp',
        alt: 'Project Esther large grey interlock slab patio with black border detailing and backyard deck',
        caption: 'Large-format grey interlocking slabs bordered in contrasting charcoal stone.',
        width: 1200,
        height: 1600,
      },
      {
        sm: '/src/assets/images/esther_2_sm.webp',
        lg: '/src/assets/images/esther_2_lg.webp',
        alt: 'Project Esther grey interlock patio adjoining newly constructed backyard deck',
        caption: 'Seamless connection between the raised wood deck and patio floor.',
        width: 1200,
        height: 1600,
      },
      {
        sm: '/src/assets/images/esther_3_sm.webp',
        lg: '/src/assets/images/esther_3_lg.webp',
        alt: 'Project Esther side walkway and retaining wall with Lakes Landscapes sign',
        caption: 'Coordinated side walkway and low retaining wall tying the yard together.',
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    id: 'stone-staircase',
    name: 'Stone Staircase',
    category: 'Walls & Steps',
    categoryLabel: 'Natural Stone & Armour Stone',
    aspectClass: 'aspect-[16/9]',
    summary:
      'A bold grade-change solution combining massive natural armour stone retaining wall blocks with crisp black stone steps cut cleanly into the slope.',
    visibleElements: [
      'Armour stone retaining wall',
      'Black stone steps',
      'Graded slope transition',
    ],
    images: [
      {
        sm: '/src/assets/images/stone_staircase_sm.webp',
        lg: '/src/assets/images/stone_staircase_lg.webp',
        alt: 'Armour stone retaining wall with custom black stone staircase by Lakes Landscapes',
        caption: 'Heavy natural armour stone retaining wall framing wide black stone steps.',
        width: 1600,
        height: 760,
      },
      {
        sm: '/src/assets/images/front_stairs_sm.webp',
        lg: '/src/assets/images/front_stairs_lg.webp',
        alt: 'Black stone staircase and structural retaining wall detail',
        caption: 'Companion black stone stair and wall craftsmanship.',
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    id: 'front-yard-transformation',
    name: 'Front Yard Transformation',
    category: 'Front Entrances',
    categoryLabel: 'Walkway, Patio & Garden Bed',
    aspectClass: 'aspect-[3/4]',
    summary:
      'A complete front-yard upgrade pairing a grey cobble walkway with a raised interlocking patio, integrated grey steps, and a structured stone garden bed.',
    visibleElements: [
      'Grey cobble walkway',
      'Raised interlocking patio',
      'Structured stone garden bed',
      'Integrated grey stone steps',
    ],
    images: [
      {
        sm: '/src/assets/images/frontyard_1_sm.webp',
        lg: '/src/assets/images/frontyard_1_lg.webp',
        alt: 'Front Yard Transformation grey cobble walkway leading to raised interlock patio',
        caption: 'Grey cobble walkway guiding visitors cleanly toward the raised front patio.',
        width: 1200,
        height: 1600,
      },
      {
        sm: '/src/assets/images/frontyard_2_sm.webp',
        lg: '/src/assets/images/frontyard_2_lg.webp',
        alt: 'Raised interlock patio with structured stone garden bed in front yard',
        caption: 'Raised interlock seating landing bordered by a stone planter bed.',
        width: 1200,
        height: 1600,
      },
      {
        sm: '/src/assets/images/frontyard_3_sm.webp',
        lg: '/src/assets/images/frontyard_3_lg.webp',
        alt: 'Raised cobble patio with wide grey entrance steps',
        caption: 'Finished entrance steps and textured cobble field.',
        width: 1200,
        height: 1600,
      },
    ],
  },
  {
    id: 'driveway-patio-combo',
    name: 'Driveway and Patio Combo',
    category: 'Front Entrances',
    categoryLabel: 'Driveway, Patio & Steps',
    aspectClass: 'aspect-[4/5]',
    summary:
      'A continuous grey paver driveway transitioning directly into a bordered patio area and steps, uniting parking durability with outdoor gathering space.',
    visibleElements: [
      'Grey paver driveway',
      'Integrated patio & BBQ pad',
      'Contrasting black border & step',
    ],
    images: [
      {
        sm: '/src/assets/images/driveway_1_sm.webp',
        lg: '/src/assets/images/driveway_1_lg.webp',
        alt: 'Grey interlocking paver driveway combined with residential patio',
        caption: 'Unified grey interlocking paver driveway and patio flow.',
        width: 1200,
        height: 1500,
      },
      {
        sm: '/src/assets/images/driveway_2_sm.webp',
        lg: '/src/assets/images/driveway_2_lg.webp',
        alt: 'Grey interlocking paver patio with finished entrance step',
        caption: 'Clean grade step linking the driveway apron and side patio.',
        width: 1200,
        height: 1500,
      },
      {
        sm: '/src/assets/images/driveway_3_sm.webp',
        lg: '/src/assets/images/driveway_3_lg.webp',
        alt: 'Grey paver patio with black border BBQ pad and step',
        caption: 'Dedicated BBQ pad framed with contrasting black border pavers.',
        width: 1200,
        height: 1500,
      },
    ],
  },
  {
    id: 'turf-basketball-court',
    name: 'New Turf and Basketball Court',
    category: 'Turf & Recreation',
    categoryLabel: 'Turf, Recreation & Planting',
    aspectClass: 'aspect-[3/4]',
    summary:
      'A multi-use family backyard featuring low-maintenance artificial grass alongside a newly built basketball court and a structured evergreen garden bed.',
    visibleElements: [
      'Artificial grass turf installation',
      'Dedicated backyard basketball court',
      'Evergreen planting garden bed',
    ],
    images: [
      {
        sm: '/src/assets/images/turf_1_sm.webp',
        lg: '/src/assets/images/turf_1_lg.webp',
        alt: 'Backyard artificial grass installation next to newly constructed basketball court',
        caption: 'Fresh artificial turf paired with a clean backyard basketball court.',
        width: 1200,
        height: 1600,
      },
      {
        sm: '/src/assets/images/turf_2_sm.webp',
        lg: '/src/assets/images/turf_2_lg.webp',
        alt: 'Structured evergreen garden bed bordering backyard turf and recreation area',
        caption: 'Layered evergreen planting bed softening the backyard perimeter.',
        width: 1200,
        height: 1600,
      },
    ],
  },
];

export const STRENGTHS = [
  {
    number: '01',
    title: 'Hardscape Specialisation',
    description:
      'Focused craftsmanship in interlocking stone, retaining walls, armour stone, steps, and natural stone construction—built to handle Ontario seasons and daily use.',
  },
  {
    number: '02',
    title: 'Full-Service Approach',
    description:
      'From initial site excavation and grading through structural walls, pavers, woodwork, and finishing greenery, Lakes Landscapes carries your project from start to finish.',
  },
  {
    number: '03',
    title: 'Multiple Outdoor Project Types',
    description:
      'One cohesive contractor across patios, walkways, driveways, front entrances, retaining walls, fences, decks, planting, and sod installation.',
  },
  {
    number: '04',
    title: 'Local Service Coverage',
    description:
      'Based in Ajax, Ontario since 2021 and serving homeowners across Durham Region, the Toronto GTA, York, Peel, Northumberland, and Peterborough.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Conversation',
    description:
      'Reach out by phone, email, or our consultation form to share your outdoor space, priorities, and initial ideas directly with Olly.',
  },
  {
    step: '02',
    title: 'Free Consultation',
    description:
      'Book a free consultation to walk through your property, discuss practical possibilities, and explore stone, layout, and landscaping options.',
  },
  {
    step: '03',
    title: 'Project Planning',
    description:
      'Review the proposed scope, material choices, and site preparation requirements so you have clear expectations before work begins.',
  },
  {
    step: '04',
    title: 'Construction',
    description:
      'From ground preparation and grading through stonework, structures, and finishing details, we bring your completed outdoor space to life.',
  },
] as const;
