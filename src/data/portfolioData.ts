export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  highlight: string;
  coursework: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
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

export interface ServiceItem {
  id: string;
  index: string;
  contactService: string;
  title: string;
  description: string;
  completedCount: string;
  deliverables: string[];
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
  fullName: 'Himanshu Kori',
  greetingBadge: "Hi everyone 👋, I'm Himanshu",
  headlineLine1: 'Graphic Designer',
  headlineLine2: 'Crafting Bold Visuals',
  bio: 'I design high-converting commercial posters, photo manipulations, social media ad creatives, and clean UI layouts using Adobe Photoshop, Illustrator, Figma, and Canva.',
  email: 'himanshukori608@gmail.com',
  handleBadge: 'himanshukori608@gmail.com',
  phone: '+91 9286190776',
  availabilityBadge: 'Available for Freelance & Studio Roles',
  location: 'Hapur, Uttar Pradesh, India',
  resumeFile: '/Himanshu-Kori-Resume.pdf',
  socials: [
    { label: 'Projects', href: '#projects', type: 'globe' as const },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/himanshu_k0ri/',
      type: 'instagram' as const,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/himanshu-kori-076423312/',
      type: 'linkedin' as const,
    },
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
  'Trained in Computer Applications alongside hands-on Visual Communication & Graphic Design, I combine precision retouching in Photoshop, crisp vector craft in Illustrator, and structured layout systems in Figma & Canva to deliver print and digital visuals built for modern brands.';

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'bca',
    degree: 'BCA — Bachelor of Computer Applications',
    institution: 'JMS Group of Institutions (CCSU)',
    period: '2023 — 2026',
    location: 'Hapur, Uttar Pradesh',
    highlight:
      'Chaudhary Charan Singh University • Building strong technical and digital design foundations.',
    coursework: [
      'Web Technologies',
      'Data Structures',
      'Algorithms',
      'Database Management',
      'Software Engineering',
    ],
  },
  {
    id: 'class-12',
    degree: 'Intermediate (12th — PCM)',
    institution: 'SSV Inter College',
    period: '2021',
    location: 'Hapur, Prayagraj UP Board',
    highlight:
      'Completed senior secondary education (PCM) while building creative layout and visual composition skills.',
    coursework: ['Physics & Math', 'Visual Composition', 'Analytical Thinking'],
  },
  {
    id: 'class-10',
    degree: 'High School (10th)',
    institution: 'SSV Inter College',
    period: '2018',
    location: 'Hapur, Prayagraj UP Board',
    highlight:
      'Completed foundational schooling with active interest in art, sketching, and digital design.',
    coursework: ['High School Foundation', 'Fine Arts & Sketching', 'Computer Basics'],
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'deloitte',
    title: 'Technology Job Simulation',
    issuer: 'Deloitte',
  },
  {
    id: 'freecodecamp',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Design, Video & Ad Craft',
    items: [
      { name: 'Product Launch Key Visuals (Ps)', level: '96%' },
      { name: 'Photo Manipulation & Retouch', level: '95%' },
      { name: 'Canva & Vector Marks (Ai)', level: '94%' },
      { name: 'Video Editing (Premiere Pro)', level: '85%' },
    ],
  },
  {
    category: 'Technical & Web Foundations',
    items: [
      { name: 'HTML, CSS & JavaScript', level: '88%' },
      { name: 'Figma UI & Responsive Grids', level: '90%' },
      { name: 'C / C++ & Problem Solving', level: '82%' },
      { name: 'MySQL, MongoDB & Git / VS Code', level: '84%' },
    ],
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'commercial-posters',
    index: '01',
    contactService: 'Commercial Poster',
    title: 'Commercial Posters & Launch Key Visuals',
    description:
      'High-impact product launch visuals, tech spec breakdowns, and promotional banners crafted in Adobe Photoshop & Illustrator.',
    completedCount: '24 Projects Completed',
    deliverables: ['Product Key Visuals', 'Tech Spec Posters', 'Launch Banners'],
  },
  {
    id: 'photo-manipulation',
    index: '02',
    contactService: 'Photo Manipulation',
    title: 'Photo Manipulation & Brand Ads',
    description:
      'Studio lighting composites, ingredient storytelling, and vibrant food, automotive, and skincare creatives built to stand out.',
    completedCount: '18 Projects Completed',
    deliverables: ['Studio Composites', 'Food & QSR Ads', 'Color Grading'],
  },
  {
    id: 'flyers-editorial',
    index: '03',
    contactService: 'Travel / Print Flyer',
    title: 'Travel Flyers, Fashion & Editorial Print',
    description:
      'Multi-destination travel itineraries, apparel lookbook sale flyers, and crisp bilingual layouts ready for digital or print.',
    completedCount: '15 Projects Completed',
    deliverables: ['Travel Flyers', 'Fashion Lookbooks', 'Print-Ready CMYK'],
  },
  {
    id: 'figma-canva-kits',
    index: '04',
    contactService: 'Figma / Canva Kit',
    title: 'Figma UI & Canva Brand Template Kits',
    description:
      'Modular social carousel systems, reusable Canva Pro brand templates, and clean responsive interface layouts in Figma.',
    completedCount: '12 Projects Completed',
    deliverables: ['Figma Systems', 'Canva Brand Kits', 'Social Carousels'],
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  // 4 Featured Works for "Our Work" Top Spotlight (distinct from Hero!)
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

  // Remaining 9 Works (so all 13 projects from h:\Graphic\My Project are showcased cleanly!)
  {
    id: 'mahindra-ev-ad',
    title: 'Mahindra BE 6 & XEV 9e — Automotive Campaign',
    shortTitle: 'Mahindra EV Ad',
    category: 'Product & Tech',
    year: '2026',
    client: 'Automotive Offer Creative',
    summary:
      'Electric SUV anniversary benefit poster blending sleek twin-vehicle staging, translucent benefit cards, and clean call-to-action hierarchy.',
    fullDescription:
      'Designed an automotive social story and offer sheet highlighting five benefit cards, ex-showroom pricing tiers, and crisp horizon reflection lighting.',
    deliverables: ['Social Story Creative', 'Offer Card Grid', 'Vehicle Lighting Composite'],
    tools: ['Adobe Photoshop', 'Figma'],
    palette: ['#0B1E3B', '#E5E7EB', '#DC2626', '#FFFFFF'],
    image: '/projects/mahindra-ev-ad.jpg',
  },
  {
    id: 'alure-skincare-poster',
    title: 'Alure Skin Care — Organic Hand Cream Poster',
    shortTitle: 'Alure Skincare',
    category: 'Food & Lifestyle',
    year: '2026',
    client: 'Alure Botanicals',
    summary:
      'Botanical green organic skincare visual combining curved backdrop color-blocking, oversized watermark serif letterforms, and realistic leaf drop shadows.',
    fullDescription:
      'Balanced editorial serif typography with fresh botanical accents, depth shadows, and ingredient copy for clean D2C skincare storytelling.',
    deliverables: ['Product Social Poster', 'Typography Lockup', 'Shadow & Leaf Composite'],
    tools: ['Adobe Photoshop', 'Canva'],
    palette: ['#2F522B', '#A8C69F', '#D99B38', '#FAF9F5'],
    image: '/projects/alure-skincare-poster.jpg',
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
  {
    id: 'tuesday-torn-paper',
    title: 'Urban Split — Torn Paper Editorial Collage',
    shortTitle: 'Torn-Paper Collage',
    category: 'Travel & Fashion',
    year: '2026',
    client: 'Editorial Typography Study',
    summary:
      'Diagonal torn-paper composite contrasting warm golden cityscape lighting with monochrome shadow tones and curved date badge typography.',
    fullDescription:
      'Layered ripped paper edge masks over urban street photography, pairing hand-lettered brush headline work with monochrome-to-color contrast storytelling.',
    deliverables: ['Torn-Paper Composite', 'Monochrome Split Grade', 'Story Poster'],
    tools: ['Adobe Photoshop'],
    palette: ['#8C8C8C', '#D99E32', '#1F2937', '#F5F5F5'],
    image: '/projects/tuesday-torn-paper.jpg',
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
  },

  // 3 Hero Featured Works (also browseable in full gallery!)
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
];

export const HERO_SHOWCASE_PROJECTS: ProjectItem[] = PROJECTS_LIST.filter(
  (p) => p.featuredInHero
);

export const OUR_WORK_SPOTLIGHT: ProjectItem[] = PROJECTS_LIST.slice(0, 4);

export const FOOTER_SHOWCASE_STRIP: ProjectItem[] = [
  PROJECTS_LIST[7], // Study UK
  PROJECTS_LIST[8], // Torn paper editorial
  PROJECTS_LIST[9], // Oversized hoodie
  PROJECTS_LIST[1], // Deshyatri travel
];
