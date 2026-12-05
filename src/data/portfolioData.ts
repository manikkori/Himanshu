export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  highlight: string;
  coursework: string[];
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  impact: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  completedCount: string;
  runningCount: string;
  previewImage: string;
  previewCaption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  client: string;
  summary: string;
  fullDescription: string;
  deliverables: string[];
  tools: string[];
  palette: string[];
  image: string;
}

export const PROFILE = {
  brandName: 'Himanshu',
  fullName: 'Himanshu',
  greetingBadge: "Hi everyone 👋, I'm Himanshu",
  headlineLine1: 'Graphic Designer',
  headlineLine2: 'Based in India',
  bio: "I'm a graphic designer passionate about creating brand identities, editorial systems, and packaging visuals that not only look unforgettable but also communicate clearly and evoke genuine emotion.",
  email: 'himanshu.design@gmail.com',
  handleBadge: 'himanshu.design@gmail.com',
  availabilityBadge: 'Available for Projects',
  location: 'New Delhi, India',
  cvFile: '/Himanshu-Graphic-Designer-CV.pdf',
  portraitImage: '/images/himanshu-portrait.jpg',
  socials: [
    { label: 'Portfolio', href: '#projects', type: 'globe' as const },
    { label: 'Instagram', href: 'https://instagram.com', type: 'instagram' as const },
    { label: 'LinkedIn', href: 'https://linkedin.com', type: 'linkedin' as const },
  ],
};

export const MARQUEE_ITEMS = [
  'Brand Identity',
  'Graphic Design',
  'Packaging & Print',
  'Editorial Layout',
  'Typography Systems',
  'Visual Direction',
];

export const ABOUT_STATEMENT =
  'Design a visually striking and purposeful brand experience that communicates clearly and leaves a lasting impression!';

export const ABOUT_BIO =
  'I am a graduate of Visual Communication & Graphic Design, equipping me with strong foundations in typography, color theory, print craft, and modern brand systems to help ambitious businesses stand out effortlessly.';

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'bdes',
    degree: 'B.Des in Visual Communication & Graphic Design',
    institution: 'National Institute of Design & Visual Arts',
    period: '2020 — 2024',
    location: 'New Delhi, India',
    highlight: 'Graduated with First Class Distinction • Specialization in Brand Systems & Print',
    coursework: ['Typography', 'Brand Identity', 'Packaging Engineering', 'Editorial Design'],
  },
  {
    id: 'cert-brand',
    degree: 'Advanced Certification in Brand Identity & Grid Systems',
    institution: 'Type & Grid Academy',
    period: '2023',
    location: 'Remote Studio',
    highlight: 'Top Cohort Portfolio • Built 3 end-to-end visual identity systems under mentorship',
    coursework: ['Swiss Grid Systems', 'Logo Geometry', 'Art Direction', 'Print Prepress'],
  },
  {
    id: 'diploma',
    degree: 'Foundation Diploma in Fine Arts & Digital Illustration',
    institution: 'Delhi School of Creative Arts',
    period: '2019 — 2020',
    location: 'New Delhi, India',
    highlight: 'Winner of Annual Poster & Printmaking Exhibition',
    coursework: ['Composition', 'Color Theory', 'Vector Craft', 'Screen Printing'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Brand & Print Craft',
    items: [
      { name: 'Brand Identity Systems', level: 'Expert' },
      { name: 'Logo & Mark Geometry', level: 'Expert' },
      { name: 'Packaging & Dielines', level: 'Advanced' },
      { name: 'Editorial & Book Layout', level: 'Advanced' },
    ],
  },
  {
    category: 'Design Software',
    items: [
      { name: 'Adobe Illustrator', level: '98%' },
      { name: 'Adobe Photoshop', level: '95%' },
      { name: 'Adobe InDesign', level: '92%' },
      { name: 'Figma & Motion', level: '90%' },
    ],
  },
  {
    category: 'Digital & 3D Direction',
    items: [
      { name: 'Social Campaign Kits', level: 'Expert' },
      { name: '3D Packaging Mockups', level: 'Intermediate' },
      { name: 'UI Visual Design', level: 'Advanced' },
      { name: 'Print Prepress & Foil', level: 'Advanced' },
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Brand & Graphic Designer',
    company: 'Independent Studio — Himanshu Visuals',
    period: '2024 — Present',
    summary:
      'Partnering with D2C startups, coffee roasters, and creative agencies on complete visual identities, packaging lines, and campaign assets.',
    impact: '28+ commercial brand & packaging launches delivered across India, EU, and US.',
  },
  {
    id: 'exp-2',
    role: 'Junior Visual Designer',
    company: 'Kinetix Creative Agency',
    period: '2023 — 2024',
    summary:
      'Designed editorial decks, festival key visuals, social campaign templates, and multi-channel brand guidelines for lifestyle clients.',
    impact: 'Reduced design system handoff turnaround by 35% using modular Figma & Illustrator libraries.',
  },
  {
    id: 'exp-3',
    role: 'Graphic Design Intern',
    company: 'Studio Ink & Paper',
    period: '2022',
    summary:
      'Assisted senior art directors with typography pairing, print mechanicals, box dielines, and studio photography direction.',
    impact: 'Contributed to 2 award-shortlisted artisanal packaging collections.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'brand-identity',
    title: 'Brand Identity',
    description:
      'Crafting memorable visual identities from custom logotypes and typography pairings to full brand guidelines.',
    completedCount: '24 Projects Completed',
    runningCount: '2 Active Projects',
    previewImage: '/images/project-verve.jpg',
    previewCaption: 'Verve — Brand System',
  },
  {
    id: 'packaging-print',
    title: 'Packaging & Print Design',
    description:
      'Tactile packaging systems, print collateral, and editorial layouts engineered to command shelf presence.',
    completedCount: '17 Projects Completed',
    runningCount: '1 Active Project',
    previewImage: '/images/project-kova.jpg',
    previewCaption: 'Kova — Coffee Packaging',
  },
  {
    id: 'digital-visuals',
    title: 'Visual & UI Direction',
    description:
      'High-impact digital visuals, campaign key art, and sleek interface layouts built with clarity and personality.',
    completedCount: '12 Projects Completed',
    runningCount: '1 Active Project',
    previewImage: '/images/project-pulse.jpg',
    previewCaption: 'Pulse — Festival Visuals',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'kova-coffee',
    title: 'Kova — Artisanal Coffee Packaging',
    category: 'Packaging Design',
    year: '2025',
    client: 'Kova Roasters',
    summary:
      'A bold, tactile packaging and typography system designed for small-batch specialty coffee bags and tin canisters.',
    fullDescription:
      'Kova needed packaging that stood apart in specialty grocery aisles while communicating roast notes clearly. I developed a custom geometric stencil wordmark, color-coded flavor bands, and matte embossed box labels.',
    deliverables: ['Packaging Dielines', 'Custom Wordmark', 'Foil Label System', 'Merch Tote'],
    tools: ['Illustrator', 'Photoshop', 'Blender Mockups'],
    palette: ['#0A0A0A', '#00E08A', '#F4F1EA', '#D96B27'],
    image: '/images/project-kova.jpg',
  },
  {
    id: 'verve-agency',
    title: 'Verve — Creative Digital Studio Identity',
    category: 'Brand Identity',
    year: '2025',
    client: 'Verve Digital',
    summary:
      'Complete brand identity, modular grid system, business cards, and digital guidelines for a modern design studio.',
    fullDescription:
      'Built around precision Swiss grids and high-contrast monochrome paired with vibrant emerald accents. The identity spans stationery, presentation decks, social templates, and motion guidelines.',
    deliverables: ['Logo Suite', 'Brand Book (48pp)', 'Stationery Kit', 'Social Templates'],
    tools: ['Illustrator', 'InDesign', 'Figma'],
    palette: ['#0A0A0A', '#00E08A', '#FFFFFF', '#E5E7EB'],
    image: '/images/project-verve.jpg',
  },
  {
    id: 'monolith-editorial',
    title: 'Monolith — Architecture Print Magazine',
    category: 'Editorial Print',
    year: '2024',
    client: 'Monolith Press',
    summary:
      'Biannual 120-page architectural journal featuring expressive typographic spreads and structured Swiss column grids.',
    fullDescription:
      'Directed the visual rhythm, custom headline treatments, pull-quote hierarchy, and photo essay pacing across 120 print pages prepared for uncoated heavyweight paper stock.',
    deliverables: ['120pp Print Layout', 'Cover Series', 'Typographic Grid', 'Prepress Specs'],
    tools: ['InDesign', 'Photoshop', 'Illustrator'],
    palette: ['#111111', '#F7F7F5', '#8C8C88', '#00E08A'],
    image: '/images/project-monolith.jpg',
  },
  {
    id: 'pulse-festival',
    title: 'Pulse — Sound & Culture Poster Series',
    category: 'Visual Identity',
    year: '2024',
    client: 'Pulse Live',
    summary:
      'High-energy typographic poster collection, stage wristbands, and social motion assets for an electronic arts festival.',
    fullDescription:
      'Created kinetic grid-distorted typography posters, stage signage, merchandise tees, and Instagram announcement carousels unified by fluorescent mint and stark black contrast.',
    deliverables: ['Poster Series (6x)', 'Stage Banners', 'Apparel Graphics', 'Social Kit'],
    tools: ['Illustrator', 'Photoshop', 'After Effects'],
    palette: ['#050505', '#00E08A', '#FFFFFF', '#27272A'],
    image: '/images/project-pulse.jpg',
  },
  {
    id: 'natura-botanicals',
    title: 'Natura — Botanical Skincare Visuals',
    category: 'Packaging Design',
    year: '2024',
    client: 'Natura Lab',
    summary:
      'Minimalist glass dropper bottles, embossed carton boxes, and clean clinical typography for a sustainable skincare line.',
    fullDescription:
      'Designed an apothecary-inspired visual system emphasizing ingredient transparency through crisp micro-typography, embossed botanical seals, and recyclable kraft outer cartons.',
    deliverables: ['Bottle Labels', 'Outer Cartons', 'Brand Guidelines', 'Retail Display'],
    tools: ['Illustrator', 'InDesign', 'Photoshop'],
    palette: ['#141414', '#E6F7EF', '#00C474', '#FAF9F6'],
    image: '/images/project-natura.jpg',
  },
];
