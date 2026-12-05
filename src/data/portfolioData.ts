export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  highlight: string;
  coursework: string[];
}

export interface CreativeTool {
  code: string;
  name: string;
  role: string;
  proficiency: string;
  accent: string;
  textColor: string;
  highlights: string[];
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
  shortTitle: string;
  category: 'Product & Tech' | 'Food & Lifestyle' | 'Travel & Fashion';
  year: string;
  client: string;
  summary: string;
  fullDescription: string;
  deliverables: string[];
  tools: string[];
  palette: string[];
  image: string;
  featuredInHero?: boolean;
}

export const PROFILE = {
  brandName: 'Himanshu',
  fullName: 'Himanshu',
  greetingBadge: "Hi everyone 👋, I'm Himanshu",
  headlineLine1: 'Graphic Designer',
  headlineLine2: 'Crafting Visuals',
  bio: 'I design high-converting commercial posters, photo manipulations, social media ad creatives, and clean UI layouts using Adobe Photoshop, Illustrator, Figma, and Canva.',
  email: 'himanshu.design@gmail.com',
  handleBadge: 'himanshu.design@gmail.com',
  availabilityBadge: 'Available for Freelance & Studio Roles',
  location: 'India',
  cvFile: '/Himanshu-Graphic-Designer-CV.pdf',
  socials: [
    { label: 'Projects', href: '#projects', type: 'globe' as const },
    { label: 'Instagram', href: 'https://instagram.com', type: 'instagram' as const },
    { label: 'LinkedIn', href: 'https://linkedin.com', type: 'linkedin' as const },
  ],
};

export const CREATIVE_TOOLS: CreativeTool[] = [
  {
    code: 'Ps',
    name: 'Adobe Photoshop',
    role: 'Photo Manipulation & Key Visuals',
    proficiency: '96%',
    accent: '#001E36',
    textColor: '#31A8FF',
    highlights: ['Product Composites', 'Lighting & Glow', 'Color Grading'],
  },
  {
    code: 'Ai',
    name: 'Adobe Illustrator',
    role: 'Vector Marks & Custom Type',
    proficiency: '92%',
    accent: '#330000',
    textColor: '#FF9A00',
    highlights: ['Brand Logos', 'Vector Doodles', 'Print Layouts'],
  },
  {
    code: 'Fg',
    name: 'Figma',
    role: 'UI Systems & Social Kits',
    proficiency: '90%',
    accent: '#111111',
    textColor: '#00E08A',
    highlights: ['Component Grids', 'Social Carousels', 'Web Interfaces'],
  },
  {
    code: 'Cv',
    name: 'Canva Pro',
    role: 'Rapid Brand Kits & Decks',
    proficiency: '95%',
    accent: '#0B2A30',
    textColor: '#00C4CC',
    highlights: ['Campaign Templates', 'Client Kits', 'Pitch Decks'],
  },
];

export const MARQUEE_ITEMS = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Figma Design',
  'Canva Pro',
  'Commercial Posters',
  'Photo Manipulation',
  'Social Ad Creatives',
];

export const ABOUT_STATEMENT =
  'Design scroll-stopping posters, commercial product visuals, and modern brand experiences that turn attention into action!';

export const ABOUT_BIO =
  'Trained in Visual Communication & Graphic Design, I combine precision retouching in Photoshop, crisp vector craft in Illustrator, and structured layout systems in Figma & Canva to deliver print and digital visuals built for modern brands.';

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'bdes',
    degree: 'Bachelor of Design in Visual Communication',
    institution: 'Institute of Design & Digital Media',
    period: '2021 — 2025',
    location: 'India',
    highlight: 'Focused on Commercial Advertising, Print Design, and Digital Visual Systems',
    coursework: ['Typography', 'Commercial Posters', 'Brand Identity', 'Print Production'],
  },
  {
    id: 'adobe-cert',
    degree: 'Advanced Specialization in Adobe Creative Suite & Photo Manipulation',
    institution: 'Creative Studio Workshop & Certification',
    period: '2024',
    location: 'Studio Intensive',
    highlight: 'Mastered multi-layer PSD compositing, product lighting, and vector illustration',
    coursework: ['Adobe Photoshop', 'Adobe Illustrator', 'Color Grading', 'Key Visuals'],
  },
  {
    id: 'ui-figma',
    degree: 'Certificate in UI Systems, Figma & Canva Brand Kits',
    institution: 'Modern Design Collective',
    period: '2023',
    location: 'Online Cohort',
    highlight: 'Built modular social campaign templates, web hero systems, and interactive prototypes',
    coursework: ['Figma Auto-Layout', 'Canva Brand Kits', 'Visual Hierarchy', 'Social Ads'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Commercial & Ad Design',
    items: [
      { name: 'Product Launch Key Visuals', level: '96%' },
      { name: 'Photo Manipulation & Retouch', level: '95%' },
      { name: 'Food & Beverage Posters', level: '94%' },
      { name: 'Social Media Ad Creatives', level: '96%' },
    ],
  },
  {
    category: 'Brand & Print Craft',
    items: [
      { name: 'Logo & Vector Marks (Ai)', level: '92%' },
      { name: 'Travel & Event Flyers', level: '94%' },
      { name: 'Editorial & Fashion Layouts', level: '90%' },
      { name: 'Print-Ready CMYK Prepress', level: '88%' },
    ],
  },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Freelance Graphic & Visual Designer',
    company: 'Independent Portfolio Practice',
    period: '2024 — Present',
    summary:
      'Delivering end-to-end commercial product posters, restaurant promos, travel flyers, and apparel social creatives using PSD, Ai, Figma, and Canva.',
    impact: '25+ commercial posters, product campaigns & brand visuals shipped.',
  },
  {
    id: 'exp-2',
    role: 'Social & Campaign Visual Designer',
    company: 'Digital Marketing & Creative Projects',
    period: '2023 — 2024',
    summary:
      'Crafted high-engagement launch announcements, educational campaign banners, and multi-format Instagram/WhatsApp promotional assets.',
    impact: 'Built reusable Figma & Canva template kits accelerating client turnarounds.',
  },
  {
    id: 'exp-3',
    role: 'Graphic Design Trainee',
    company: 'Print & Brand Studio',
    period: '2022 — 2023',
    summary:
      'Worked on multilingual typography (English & Devanagari), travel itineraries, logo redraws, and print layout preparation.',
    impact: 'Honed fast, pixel-accurate composite workflows in Photoshop & Illustrator.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'commercial-posters',
    title: 'Commercial Posters & Launch Key Visuals',
    description:
      'High-impact product launch posters, feature breakdowns, and promotional banners built in Adobe Photoshop & Illustrator.',
    completedCount: '24 Projects Completed',
    runningCount: '2 Active Projects',
    previewImage: '/projects/xiaomi-17-ultra.jpg',
    previewCaption: 'Xiaomi 17 Ultra — Launch Key Visual',
  },
  {
    id: 'photo-manipulation',
    title: 'Photo Manipulation & Food / Brand Ads',
    description:
      'Studio lighting composites, floating beverage/food artwork, and vibrant social media creatives that command immediate attention.',
    completedCount: '18 Projects Completed',
    runningCount: '2 Active Projects',
    previewImage: '/projects/nescafe-gold-blend.jpg',
    previewCaption: 'Nescafé Gold Blend — Composite Ad',
  },
  {
    id: 'flyers-ui-kits',
    title: 'Brand Flyers, Editorial & Figma/Canva Kits',
    description:
      'Travel brochures, apparel campaign visuals, custom logos, and scalable Figma or Canva template systems for modern teams.',
    completedCount: '15 Projects Completed',
    runningCount: '1 Active Project',
    previewImage: '/projects/deshyatri-travel-flyer.jpg',
    previewCaption: 'Deshyatri — Travel Campaign Flyer',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'xiaomi-17-ultra',
    title: 'Xiaomi 17 Ultra — Launch Key Visual',
    shortTitle: 'Xiaomi 17',
    category: 'Product & Tech',
    year: '2026',
    client: 'Tech Concept Campaign',
    summary:
      'Dark emerald-lit flagship smartphone launch poster pairing quad-device arrangement, Leica co-engineering lockup, and custom brush typography.',
    fullDescription:
      'Designed in Adobe Photoshop using layered ambient glow, particle atmosphere, custom "Ultra" brush script underlay, and crisp technical badge hierarchy (HyperAI, HDR10+, Dolby Vision, Snapdragon 8 Elite Gen 5).',
    deliverables: ['Launch Key Visual', 'Color-Graded Device Render', 'Spec Badge Grid', 'Social Crop'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    palette: ['#050C0A', '#1E5242', '#FFFFFF', '#FF6900'],
    image: '/projects/xiaomi-17-ultra.jpg',
    featuredInHero: true,
  },
  {
    id: 'nescafe-gold-blend',
    title: 'Nescafé Gold Blend — Product Manipulation',
    shortTitle: 'Nescafé Ad',
    category: 'Product & Tech',
    year: '2025',
    client: 'Commercial Beverage Study',
    summary:
      'Warm golden product composite with dynamic flying roasted coffee beans, luminous aroma trails, and realistic glass floor reflection.',
    fullDescription:
      'Built from scratch in Photoshop combining jar highlight sculpting, motion-blurred roasted coffee beans for depth, golden dust light waves, and foreground espresso cup compositing.',
    deliverables: ['PSD Photo Manipulation', 'Lighting & Reflections', 'Print Poster'],
    tools: ['Adobe Photoshop'],
    palette: ['#4A2208', '#D49A3A', '#F6D379', '#FFFFFF'],
    image: '/projects/nescafe-gold-blend.jpg',
    featuredInHero: true,
  },
  {
    id: 'marathi-thali-campaign',
    title: "Mumma's Food — Marathi Thali Poster",
    shortTitle: 'Thali Poster',
    category: 'Food & Lifestyle',
    year: '2026',
    client: "Mumma's Food",
    summary:
      'Rich crimson textured food poster uniting distressed vertical display typography, rising steam realism, and expressive Devanagari calligraphy.',
    fullDescription:
      'Created for a regional culinary campaign featuring balanced Devanagari headline typography, subtle steam overlays over the traditional brass thali, foreground herb depth-of-field, and distressed stone texture.',
    deliverables: ['Bilingual Food Poster', 'Steam & Lighting Composite', 'Instagram Creative'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    palette: ['#5D1216', '#F4ECEB', '#D9A72A', '#3B8A2E'],
    image: '/projects/marathi-thali-campaign.jpg',
    featuredInHero: true,
  },
  {
    id: 'oversized-hoodie-ad',
    title: 'Oversized Hoodie — Streetwear Apparel Ad',
    shortTitle: 'Hoodie Ad',
    category: 'Food & Lifestyle',
    year: '2026',
    client: 'Apparel Collection',
    summary:
      'Monochromatic emerald-green streetwear showcase featuring layered grunge canvas texture, bold vertical serif lockup, and elevated product framing.',
    fullDescription:
      'Designed as an apparel social promotion blending high-contrast vertical typography ("HOODIE"), inset gradient container shadows, and clean product isolation for D2C fashion feeds.',
    deliverables: ['Apparel Promo Poster', 'Background Texture System', 'Social Feed Ad'],
    tools: ['Adobe Photoshop', 'Figma'],
    palette: ['#0E3F1C', '#34C718', '#0D5E26', '#FFFFFF'],
    image: '/projects/oversized-hoodie-ad.jpg',
    featuredInHero: true,
  },
  {
    id: 'gourmet-burger-ad',
    title: 'Hot & Delicious Burger — Restaurant Promo',
    shortTitle: 'Burger Promo Ad',
    category: 'Food & Lifestyle',
    year: '2025',
    client: 'QSR Social Campaign',
    summary:
      'Bold diagonal split food promotion mixing vibrant green contrast, custom hand-drawn food doodles, distressed headline type, and contact CTA footer.',
    fullDescription:
      'Engineered to grab fast attention on Instagram and WhatsApp statuses with crisp burger shadow grounding, 50% off directional callout, line-art doodle backdrop in Illustrator, and clear booking bar.',
    deliverables: ['Social Promo Poster', 'Custom Doodle Pattern', 'Discount Callout Graphic'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
    palette: ['#121212', '#19B819', '#F5A623', '#FFFFFF'],
    image: '/projects/gourmet-burger-ad.jpg',
  },
  {
    id: 'iphone-17-pro',
    title: 'iPhone 17 Pro — Feature Breakdown Poster',
    shortTitle: 'iPhone 17 Pro Spec',
    category: 'Product & Tech',
    year: '2026',
    client: 'Tech Visual Exploration',
    summary:
      'Clean metallic studio infographic showcasing triple 48MP camera callouts, gradient PRO display headline, and balanced specification pins.',
    fullDescription:
      'Minimalist hardware presentation combining sleek metallic surface reflections, leader-line technical callouts, gradient orange-gold display typography, and structured spec readability.',
    deliverables: ['Hardware Infographic', 'Callout Line System', 'Spec Poster'],
    tools: ['Adobe Photoshop', 'Figma'],
    palette: ['#D8D8D8', '#FF5500', '#111111', '#FFFFFF'],
    image: '/projects/iphone-17-pro.jpg',
  },
  {
    id: 'deshyatri-travel-flyer',
    title: 'Deshyatri — Golden Triangle Travel Flyer',
    shortTitle: 'Deshyatri Travel Flyer',
    category: 'Travel & Fashion',
    year: '2026',
    client: 'Deshyatri Tours',
    summary:
      'Full commercial tour package flyer featuring custom brand monogram, torn-edge horizon blend, landmark Polaroids, and itinerary icon grid.',
    fullDescription:
      'Crafted a complete travel promotional sheet for Delhi-Agra-Jaipur tours including vector Deshyatri plane emblem, Polaroid monument collage, pricing burst badge, and scannable amenity icons.',
    deliverables: ['Travel Package Flyer', 'Custom Vector Logo', 'Iconography & CTA Bar'],
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
    palette: ['#1B2D45', '#F3A83B', '#FAF8F5', '#25D366'],
    image: '/projects/deshyatri-travel-flyer.jpg',
  },
  {
    id: 'winter-fashion-sale',
    title: 'Winter Collection — Fashion Editorial Poster',
    shortTitle: 'Winter Fashion Sale',
    category: 'Travel & Fashion',
    year: '2026',
    client: 'Apparel Retail Concept',
    summary:
      'Split-tone concrete texture editorial poster combining dual studio poses, subtle diagonal repeat watermark type, and crisp retail typography.',
    fullDescription:
      'Editorial lookbook flyer using asymmetrical angled split backgrounds, subtle repeated "SALE" texture typography, structured badge pills, and crisp editorial copy balance.',
    deliverables: ['Editorial Sale Poster', 'Split-Tone Texture Grid', 'Print Flyer'],
    tools: ['Adobe Photoshop', 'Canva'],
    palette: ['#C8C8C8', '#8F8F8F', '#0A0A0A', '#FFFFFF'],
    image: '/projects/winter-fashion-sale.jpg',
  },
  {
    id: 'new-york-poster',
    title: 'New York — Travel Destination Collage',
    shortTitle: 'New York Collage',
    category: 'Travel & Fashion',
    year: '2026',
    client: 'Destination Poster Series',
    summary:
      'Split twilight skyline poster layering slanted "NEW YORK" typography behind the Empire State Building with angled Statue of Liberty and Brooklyn Bridge frames.',
    fullDescription:
      'Composed in Photoshop using depth-masked typography passing behind architectural spires, diagonal color grading overlay, composite aircraft silhouette, and Polaroid photo framing.',
    deliverables: ['Destination Poster', 'Depth-Masked Typography', 'Polaroid Frame Layout'],
    tools: ['Adobe Photoshop'],
    palette: ['#2B4C7E', '#4F6DF5', '#EAEAEA', '#0D131A'],
    image: '/projects/new-york-poster.jpg',
  },
  {
    id: 'study-uk-campaign',
    title: 'Study in The UK — Education Campaign Flyer',
    shortTitle: 'Study in UK Campaign',
    category: 'Travel & Fashion',
    year: '2026',
    client: 'Overseas Education Promo',
    summary:
      'Clean pastel-sky composite blending Big Ben, Westminster Bridge, UK flag cutout, and bold gradient campaign headline for student outreach.',
    fullDescription:
      'Designed an eye-catching education consultancy creative combining multi-subject masking, atmospheric skyline blending, gradient display typography, and concise value hook.',
    deliverables: ['Consultancy Ad Creative', 'Skyline Composite', 'Gradient Typography'],
    tools: ['Adobe Photoshop', 'Canva'],
    palette: ['#C7E2F7', '#5E4B9C', '#E44D63', '#0A0A0A'],
    image: '/projects/study-uk-campaign.jpg',
  },
];

export const HERO_SHOWCASE_PROJECTS: ProjectItem[] = PROJECTS_LIST.filter(
  (p) => p.featuredInHero
);
