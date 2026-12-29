export interface NavItem {
  label: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface WorkItem {
  title: string;
  line: string;
  tag: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
}

const EMAIL = 'hello@prettyforgeinteractive.com';

export function buildMailto(subject: string): string {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export const siteConfig = {
  studioName: 'PrettyForge Interactive',
  tagline: 'Beautiful worlds. Engineered to perform.',
  email: EMAIL,
  canonicalUrl: 'https://prettyforgeinteractive.com',
  ogImage: '/assets/hero-spatial-pearl.webp',
  seo: {
    title: 'PrettyForge Interactive — VR Safety, Archviz, IoT Digital Twins, AR, MR & AI',
    description:
      'Wide-range interactive studio in Tamil Nadu, India. VR safety training, archviz in Chennai & Coimbatore, IoT digital twins, AR/MR, custom AI, camera tracking, games, 3D websites & 3D printing.',
    keywords:
      'VR safety training Tamil Nadu, archviz Chennai Coimbatore, IoT dashboard India, digital twin Tamil Nadu, AR MR studio India, custom AI camera tracking, 3D websites WebXR, 3D printing prototyping, PrettyForge Interactive, Tamil English Hindi VR',
  },
  nav: [
    { label: 'Services', href: '/#services' },
    { label: 'Demo', href: '/#demo' },
    { label: 'Concept', href: '/#dashboard' },
    { label: 'Work', href: '/#cases' },
    { label: 'Contact', href: '/#contact' },
  ] as NavItem[],
  cta: {
    label: 'Start pilot',
    href: buildMailto('PrettyForge Interactive — Start Pilot'),
  },
  servicesOverview: [
    'VR Safety',
    'Archviz',
    'IoT & Digital Twins',
    'AI Camera',
    'Games & 3D Web',
    '3D Printing',
    'AR & MR',
    'White-Label NDA',
  ],
  proofIntro: 'Built on 5 years enterprise XR production, now PrettyForge Interactive for direct pilots.',
  proofStrip: [
    { stat: '5 Years XR Production', label: 'Enterprise XR, simulations, real-time 3D' },
    { stat: '72+ FPS Quest Smooth', label: 'Standalone, no PC needed' },
    { stat: 'Local AI Assistance', label: 'On site, private data' },
    { stat: 'English & Local Indian Languages', label: 'Workforce learns own language' },
    { stat: 'Local Dashboard', label: 'Scores, alerts & Excel export' },
  ],
  demoVideo: {
    youtubeId: 'e4xEDTiw4Qc',
    url: 'https://youtu.be/e4xEDTiw4Qc',
    poster: '/assets/showreel-thumb.webp',
    alt: 'PrettyForge Interactive showreel preview thumbnail',
  },
  showreel: {
    youtubeId: 'qtHk8_H44FA',
    url: 'https://youtu.be/qtHk8_H44FA',
    poster: '/assets/showreel-poster.webp',
    alt: 'ISRO volumetric cloud and rocket launch real-time showreel frame',
  },
  workCases: [
    {
      title: 'Industrial Facility Safety Sim',
      line: 'Interactive plant safety rehearsal built from facility CAD.',
      tag: 'Safety VR',
      image: '/assets/industrial-facility-safety.webp',
      imageWidth: 1000,
      imageHeight: 562,
      alt: 'Bright modern manufacturing bay with yellow safety markings and an engineer in a white VR headset',
    },
    {
      title: 'Chennai Metro Accessible VR',
      line: 'Calm, repeatable station rehearsal on standalone Quest.',
      tag: 'Accessible VR',
      image: '/assets/autism-vr-metro.webp',
      imageWidth: 1139,
      imageHeight: 622,
      alt: 'Chennai Central Metro station recreated for standalone VR rehearsal',
    },
    {
      title: 'Indian Supermarket VR',
      line: 'Interactive retail layout and real-world aisle training scene.',
      tag: 'Retail VR',
      image: '/assets/spatial-glass-bright.webp',
      imageWidth: 1344,
      imageHeight: 756,
      alt: 'Bright interactive spatial retail preview scene',
    },
    {
      title: 'Pedestrian Safety VR',
      line: 'Eight room-scale crossing drills on standalone headsets.',
      tag: 'Meta Quest',
      image: '/assets/case-pedestrian-vr.webp',
      imageWidth: 1000,
      imageHeight: 833,
      alt: 'Room-scale VR pedestrian crosswalk with active countdown signal and traffic',
    },
    {
      title: 'Madurai 1658',
      line: 'Modular historical world built for real-time exploration.',
      tag: 'UE5.6',
      image: '/assets/hero-madurai-pbr.webp',
      imageWidth: 1600,
      imageHeight: 955,
      alt: 'Historical sword hilt PBR asset rendered in Unreal Engine 5.6',
    },
    {
      title: 'Industrial AI Project',
      line: 'Private on-site AI & spatial workflow — details coming soon.',
      tag: 'Local AI',
      image: '/assets/ehs-spatial-bright.webp',
      imageWidth: 1344,
      imageHeight: 756,
      alt: 'Engineer testing an interactive standalone headset workflow in a bright lab',
    },
  ] as WorkItem[],
  trustPoints: [
    { title: 'Mutual NDA', desc: 'Confidentiality signed before reviewing drawings or SOPs.' },
    { title: 'Local Site Data', desc: 'No cloud dependency option — data stays on premises.' },
    { title: 'No Third-Party AI Uploads', desc: 'Your files never go to external AI without written consent.' },
    { title: 'Pilot Scope First', desc: 'Validate one focused slice after a short call.' },
  ],
  sectors: [
    { title: 'Factories & Plants', desc: 'VR safety drills, LOTO, live sensor views & inductions.' },
    { title: 'Builders & Interiors', desc: 'Interactive walkthroughs, finish swaps & sales galleries.' },
    { title: 'Hospitals & Training', desc: 'Calm rehearsal VR, onboarding & visual guides.' },
    { title: 'Logistics & Yards', desc: 'Safety checks, route rehearsal & zone tracking.' },
    { title: 'Studios & Agencies', desc: 'White-label Unity 6 / UE5.6 overflow & Quest tuning.' },
  ],
  faq: [
    {
      question: 'Do you only build VR safety training?',
      answer: 'No. PrettyForge Interactive is a wide-range studio covering VR safety, archviz, IoT digital twins, AI camera tracking, games, 3D websites, 3D printing and white-label NDA overflow.',
    },
    {
      question: 'How does pricing work?',
      answer: 'We do not publish fixed homepage prices or offer unpaid pilots. After a short call and review of your drawings or SOP, we share a clear fixed pilot scope and quote.',
    },
    {
      question: 'Which languages are supported?',
      answer: 'Tamil, English and Hindi out of the box, with additional regional languages added on request for prompts, signage and dashboards.',
    },
    {
      question: 'Where is our data stored?',
      answer: 'With our local dashboard option, scores, alerts and camera logs stay on your own office or factory computer with Excel/CSV export and no cloud dependency.',
    },
    {
      question: 'Do we need a VR headset?',
      answer: 'Standalone Meta Quest is ideal for VR training with no PC or cables. Walkthroughs, 3D websites and dashboards also run on laptops, tablets and browsers.',
    },
    {
      question: 'How do invoicing and taxes work?',
      answer: 'Invoicing details and applicable taxes are confirmed on the formal quotation once project scope and entity documentation are finalized.',
    },
    {
      question: 'How many revision rounds are included?',
      answer: 'Standard scopes include two structured feedback rounds per milestone. Additional changes are quoted transparently before work begins.',
    },
    {
      question: 'Who owns the finished IP?',
      answer: 'Your drawings and SOPs remain yours. Custom project deliverables transfer on full payment per the signed agreement, while reusable studio helper tools remain licensed for use in the build.',
    },
  ] as FaqItem[],
  seoPages: [
    { href: '/vr-safety-training', title: 'VR Safety Training' },
    { href: '/archviz', title: 'Archviz & Walkthroughs' },
    { href: '/iot-digital-twin', title: 'IoT & Digital Twins' },
    { href: '/camera-ai', title: 'AI Camera Tracking' },
    { href: '/3d-websites', title: '3D Websites & Print' },
    { href: '/white-label-overflow', title: 'White-Label Overflow' },
  ],
} as const;
