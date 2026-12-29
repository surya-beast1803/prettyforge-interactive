export interface NavItem {
  label: string;
  href: string;
}

export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  problem: string;
  built: string;
  outcome: string;
  techDetail: string;
  tags: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

const EMAIL = 'hello@prettyforgeinteractive.com';

export const BRIEF_TEMPLATE = [
  'Company / team:',
  'Service (VR/AR/MR / EHS Safety / Archviz / IoT / Games / AI / 3D Web / 3D Print / NDA Sprint):',
  'Languages needed (Tamil / English / Hindi / Regional):',
  'Data hosting (Local on-prem dashboard / Offline / Hybrid):',
  'Available inputs (SOP / CAD / drawings / photos), trainee count & timeline:',
].join('\n');

export function buildMailto(subject: string, body = BRIEF_TEMPLATE): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${EMAIL}?${params.toString().replace(/\+/g, '%20')}`;
}

export const siteConfig = {
  studioName: 'PrettyForge Interactive',
  tagline: 'Beautiful worlds. Engineered to perform.',
  email: EMAIL,
  canonicalUrl: 'https://prettyforgeinteractive.com',
  ogImage: '/assets/hero-spatial-pearl.webp',
  seo: {
    title: 'PrettyForge Interactive — VR Safety Training Tamil Nadu, Archviz, IoT Digital Twins, AR, MR & AI',
    description:
      'Wide-range interactive studio in Tamil Nadu, India. VR safety training, archviz in Chennai & Coimbatore, IoT dashboards, digital twins, AR/MR, custom AI, camera tracking, games, 3D websites & 3D printing — with Tamil, English & Hindi support and local on-prem data.',
    keywords:
      'VR safety training Tamil Nadu, archviz Chennai Coimbatore, IoT dashboard India, digital twin Tamil Nadu, AR MR studio India, custom AI camera tracking, 3D websites WebXR, 3D printing prototyping, games interactive studio, PrettyForge Interactive, local offline dashboard, Tamil English Hindi VR',
  },
  nav: [
    { label: 'Services', href: '/#services' },
    { label: 'Safety', href: '/#ehs' },
    { label: 'Dashboard', href: '/#dashboard' },
    { label: 'Work', href: '/#cases' },
    { label: 'Pilots', href: '/#pilots' },
    { label: 'Contact', href: '/#contact' },
  ] as NavItem[],
  cta: {
    label: 'Book pilot scope call',
    href: buildMailto('PrettyForge Interactive — Pilot Scope Call'),
  },
  servicesOverview: [
    'VR / AR / MR',
    'EHS Safety Training',
    'Archviz & Galleries',
    'IoT & Live Dashboards',
    'Digital Twins',
    'Games & Interactive',
    'Custom AI',
    'Camera Tracking',
    '3D Websites',
    '3D Printing',
    'White-Label NDA',
  ],
  proofStrip: [
    { stat: '5 Years', label: 'Real-time 3D & XR production' },
    { stat: '72+ FPS', label: 'Meta Quest optimisation' },
    { stat: '60% Smaller', label: 'Package cut (461 → 182 MB)' },
    { stat: 'EN · தமிழ் · हिंदी', label: 'Workforce language support' },
    { stat: 'Local / Offline', label: 'No cloud dependency option' },
  ],
  safetyModules: [
    { code: '01', name: 'LOTO (Lockout / Tagout)', desc: 'Isolation order, padlocks, tags & zero-energy verification.' },
    { code: '02', name: 'Confined Space', desc: 'Gas check steps, entry permit, standby role & exit cues.' },
    { code: '03', name: 'Work at Height', desc: 'Harness check, anchor choice & scaffold hazard checks.' },
    { code: '04', name: 'Fire & Emergency', desc: 'Extinguisher selection, PASS steps & calm evacuation route.' },
    { code: '05', name: 'PPE Selection', desc: 'Task-matched gear check & damaged equipment spotting.' },
    { code: '06', name: 'Hazard Spotting', desc: 'Walk a floor and flag unsafe conditions before shifts begin.' },
    { code: '07', name: 'Machine Guarding', desc: 'Interlocks, pinch points, safe access & reset discipline.' },
    { code: '08', name: 'Electrical Safety', desc: 'Live panel risks, clearance rules & safe isolation habits.' },
  ],
  safetyJourney: [
    { step: '01', label: 'Learn', note: 'Guided steps in local language' },
    { step: '02', label: 'Practice', note: 'Safe repetition with cues' },
    { step: '03', label: 'Test', note: 'Unassisted timed scenario' },
    { step: '04', label: 'Score', note: 'Missed steps & response log' },
    { step: '05', label: 'Dashboard', note: 'Local review & Excel export' },
  ],
  cases: [
    {
      id: 'madurai-1658',
      category: 'Real-Time Environment · UE5.6',
      title: 'Madurai 1658 Environment',
      image: '/assets/hero-madurai-pbr.webp',
      imageWidth: 1600,
      imageHeight: 955,
      alt: 'Detailed historical sword hilt PBR asset rendered in Unreal Engine 5.6',
      problem: 'Needed a culturally grounded historical world capable of smooth real-time exploration rather than static renders.',
      built: 'Modular architectural kits, hero PBR assets, custom shaders and balanced lighting inside Unreal Engine 5.6.',
      outcome: 'A reusable, high-detail real-time environment suited for interactive walkthroughs, exhibitions and visual storytelling.',
      techDetail: 'Trim sheets, modular kit assembly, PBR material pipeline, balanced real-time lighting and Sequencer-ready framing.',
      tags: ['Unreal Engine 5.6', 'Modular World', 'PBR'],
    },
    {
      id: 'pedestrian-vr',
      category: 'Safety VR · Standalone Quest',
      title: 'Pedestrian Safety VR',
      image: '/assets/case-pedestrian-vr.webp',
      imageWidth: 1000,
      imageHeight: 833,
      alt: 'Room-scale VR pedestrian crosswalk with active countdown signal and traffic',
      problem: 'Learners needed repeatable street-crossing practice without exposure to live traffic hazards.',
      built: 'Eight room-scale crossing scenarios running directly on standalone Meta Quest headsets with no PC tether.',
      outcome: 'Safe, repeatable crossing rehearsal inside a 40-foot physical space with clear visual timing cues.',
      techDetail: 'Unity standalone Quest pipeline, timed traffic triggers, readable road signage and comfort-checked play boundaries.',
      tags: ['Meta Quest', 'Unity', 'Safety Drills'],
    },
    {
      id: 'metro-accessible-vr',
      category: 'Accessible Transit VR · Quest',
      title: 'Chennai Metro Accessible VR',
      image: '/assets/autism-vr-metro.webp',
      imageWidth: 1139,
      imageHeight: 622,
      alt: 'Chennai Central Metro station recreated for standalone VR rehearsal',
      problem: 'First-time transit users needed a calm, predictable way to rehearse station navigation before real travel.',
      built: 'Recreated station layout with crowd flow, clear wayfinding cues and multilingual prompts on standalone Quest.',
      outcome: 'Lowered anxiety through familiar, repeatable rehearsal inside a recognizable local environment.',
      techDetail: 'Optimised standalone shaders, controlled crowd pacing, clean spatial UI cues and session tracking hooks.',
      tags: ['Accessible VR', 'Multilingual', 'Quest'],
    },
    {
      id: 'driving-sim',
      category: 'Vehicle Simulation · PCVR & Desktop',
      title: 'Driving Simulation',
      image: '/assets/denso-vehicle-sim.webp',
      imageWidth: 666,
      imageHeight: 466,
      alt: 'First-person vehicle cockpit on a multi-lane urban highway simulation',
      problem: 'Road-safety evaluation required repeatable highway scenarios with live rider/driver controls.',
      built: 'Five-kilometre urban route with working mirrors, traffic flow, gauges and hardware controller support.',
      outcome: 'Consistent, repeatable testing across identical traffic conditions with structured session logs.',
      techDetail: 'Unity PCVR & desktop build, spline traffic system, real-time cockpit instrumentation and telemetry export.',
      tags: ['PCVR + Desktop', 'Telemetry', 'Unity'],
    },
    {
      id: 'facility-twin',
      category: 'Digital Twin & Archviz · Real-Time',
      title: 'Facility Digital Twin / Archviz',
      image: '/assets/facility-digital-twin.webp',
      imageWidth: 901,
      imageHeight: 414,
      alt: 'Isometric facility layout converted into a real-time digital twin walkthrough',
      problem: 'Flat floor-plan PDFs made layout reviews, clearances and operational sign-off slow for non-technical stakeholders.',
      built: 'Optimised real-time 3D facility walkthrough converted directly from client-provided architectural CAD drawings.',
      outcome: 'Faster stakeholder alignment on space planning, walkways and safety zones before physical changes.',
      techDetail: 'Client CAD cleanup & ingestion (no Revit authoring), real-time lighting, smooth navigation and twin-ready overlay hooks.',
      tags: ['Archviz', 'Digital Twin', 'CAD → 3D'],
    },
    {
      id: 'ue5-racing',
      category: 'Real-Time Lookdev · UE5',
      title: 'UE5 Racing Showcase',
      image: '/assets/ak-racing-ue5.webp',
      imageWidth: 1280,
      imageHeight: 633,
      alt: 'High-contrast real-time automotive lighting and PBR material showcase in Unreal Engine 5',
      problem: 'Interactive automotive/product showcases need crisp reflections and smooth frame pacing on live displays.',
      built: 'Real-time vehicle lookdev, custom PBR shaders and dramatic trackside lighting authored in Unreal Engine 5.',
      outcome: 'Broadcast-quality interactive presentation visuals suitable for configurators, launches and studio reels.',
      techDetail: 'Custom shader calibration, real-time lighting setup, material response tuning and camera sequence authoring.',
      tags: ['Unreal Engine 5', 'Lookdev', 'Interactive'],
    },
  ] as CaseStudy[],
  deliveryFormats: [
    { title: 'Meta Quest VR', desc: 'Standalone headsets with no gaming PC or cables.' },
    { title: 'Desktop Apps', desc: 'Smooth Windows builds for laptops and kiosks.' },
    { title: 'Mobile AR', desc: 'Phone & tablet overlays for spaces and products.' },
    { title: 'Browser / WebXR', desc: 'Open via one link — no app install needed.' },
    { title: 'Video & Animation', desc: 'Clean explainer clips and walkthrough renders.' },
    { title: 'Local Dashboard', desc: 'On-site tracking screen with Excel/CSV export.' },
  ],
  clientInputs: [
    { title: 'SOP / Drawings / CAD / Photos', desc: 'Share what you already have — no need to redraw.' },
    { title: 'Language Choice', desc: 'Tamil, English, Hindi or regional language pack.' },
    { title: 'Trainee / User Count', desc: 'Helps size headsets, dashboard views and rollout.' },
    { title: 'Site Rules & Constraints', desc: 'Offline needs, security policies and hardware limits.' },
  ],
  trustPoints: [
    { title: 'NDA & Confidentiality', desc: 'Mutual NDA before reviewing your drawings, SOPs or repo.' },
    { title: 'Client Data Stays Local', desc: 'Optional on-prem dashboard — zero cloud dependency.' },
    { title: 'No Third-Party AI Uploads', desc: 'Client material is never sent to external AI tools without written permission.' },
    { title: 'Pilot First', desc: 'Validate one focused slice before committing to a larger rollout.' },
    { title: 'Clear Pricing Factors', desc: 'Transparent cost drivers confirmed after reviewing your inputs.' },
  ],
  pricingFactors: [
    'Number of scenes, rooms or scenarios',
    'Custom interactions, scoring & alert rules',
    'Input readiness (clean CAD vs. photos only)',
    'Languages needed (Tamil / English / Hindi / regional)',
    'Target devices & local dashboard integration',
    'Urgency & turnaround window',
  ],
  pilots: [
    {
      index: '01 · Safety VR',
      title: 'EHS Safety Pilot',
      range: '₹1.5L – ₹3.5L',
      sub: 'Indicative · 2–4 weeks',
      desc: 'One custom drill tailored to your SOP with Tamil/English prompts and local scoring.',
      subject: 'Pilot Scope Call — EHS Safety VR',
      featured: true,
    },
    {
      index: '02 · Spaces',
      title: 'Archviz Walkthrough',
      range: '₹1.2L – ₹3.0L',
      sub: 'Indicative · 2–3 weeks',
      desc: 'Interactive tour or finish configurator built from your existing drawings.',
      subject: 'Pilot Scope Call — Archviz Walkthrough',
    },
    {
      index: '03 · Operations',
      title: 'IoT Dashboard Pilot',
      range: '₹2.0L – ₹4.5L',
      sub: 'Indicative · 3–4 weeks',
      desc: 'One line or zone linked to sample sensors, live alerts & local site dashboard.',
      subject: 'Pilot Scope Call — IoT Dashboard Pilot',
    },
    {
      index: '04 · Worldwide Freelance',
      title: 'Day / Hour Sprint Enquiry',
      range: 'Custom Rate',
      sub: 'Global NDA · 1–6 weeks',
      desc: 'Quest optimisation, Unity 6 / UE5.6 lookdev, WebXR, AI or camera tracking overflow.',
      subject: 'Worldwide Freelance / NDA Sprint Enquiry',
    },
  ],
  sectors: [
    { title: 'Factories & Plants', desc: 'EHS drills, LOTO, live sensor views & inductions.' },
    { title: 'Builders & Interiors', desc: 'Walkthroughs, finish swaps, sales galleries & VR tours.' },
    { title: 'Hospitals & Training', desc: 'Calm rehearsal VR, onboarding & visual guides.' },
    { title: 'Logistics & Yards', desc: 'Safety checks, route rehearsal & zone tracking.' },
    { title: 'Studios & Agencies', desc: 'White-label Unity/UE5 overflow & Quest rescue.' },
  ],
  languages: [
    { code: 'EN', label: 'English' },
    { code: 'TA', label: 'தமிழ் (Tamil)' },
    { code: 'HI', label: 'हिंदी (Hindi)' },
    { code: '+', label: 'Regional on request' },
  ],
  showreel: {
    poster: '/assets/showreel-poster.webp',
    posterAlt: 'Volumetric sky and real-time environment frame from PrettyForge Interactive',
    status: 'Showreel in production — updated cut coming soon.',
  },
  faq: [
    {
      question: 'Do you only build VR safety training?',
      answer:
        'No. Safety (EHS) is one strong vertical. PrettyForge Interactive builds VR, AR, MR, archviz walkthroughs, IoT live dashboards, digital twins, games, custom AI, camera tracking, 3D websites, 3D-printed prototypes and white-label NDA overflow.',
    },
    {
      question: 'How do GST and invoicing work?',
      answer:
        'Indian projects are billed with compliant invoices (applicable GST noted clearly in the formal quote). International clients are billed in USD/EUR/GBP with clean milestone documentation. Final tax treatment is confirmed on quotation.',
    },
    {
      question: 'What is a typical project timeline?',
      answer:
        'Performance audits take ~1 week. Archviz walkthroughs or browser 3D views typically take 2–3 weeks. Focused EHS VR drills, IoT dashboard slices or AI/camera prototypes typically take 2–4 weeks.',
    },
    {
      question: 'Which languages are supported?',
      answer:
        'Tamil, English and Hindi are supported out of the box, with additional regional languages added on request for voice prompts, signage, checklists and dashboard labels.',
    },
    {
      question: 'Where is our dashboard data stored?',
      answer:
        'With our local dashboard option, data stays strictly on your own office or factory network — no cloud dependency required. You can export clean Excel/CSV reports locally.',
    },
    {
      question: 'Do we need a VR headset?',
      answer:
        'Standalone Meta Quest (2 / 3 / 3S) is ideal for VR training — no gaming PC or cables needed. Most walkthroughs, dashboards and 3D websites also run on standard laptops, tablets, phones or web browsers.',
    },
    {
      question: 'How many revision rounds are included?',
      answer:
        'Standard quotes include two structured feedback rounds per milestone so reviews stay focused and timelines stay predictable. Extra changes are quoted transparently before work starts.',
    },
    {
      question: 'Who owns the finished IP?',
      answer:
        'Your inputs (drawings, SOPs, photos) always remain yours. Custom deliverables transfer to you upon full payment per the signed agreement, while reusable studio helper tools remain licensed for use inside your build.',
    },
  ] as FaqItem[],
  seoPages: [
    { href: '/vr-safety-training', title: 'VR Safety Training' },
    { href: '/archviz', title: 'Archviz & Walkthroughs' },
    { href: '/iot-digital-twin', title: 'IoT & Digital Twins' },
    { href: '/camera-ai', title: 'Camera Tracking & AI' },
    { href: '/3d-websites', title: '3D Websites & WebXR' },
    { href: '/white-label-overflow', title: 'White-Label Overflow' },
  ],
} as const;
