export interface NavItem {
  label: string;
  href: string;
}

export interface AudienceItem {
  label: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverable: string;
  image: string;
  alt: string;
  tags: string[];
}

export interface CaseStudyItem {
  id: string;
  sector: string;
  title: string;
  challenge: string;
  contribution: string;
  result: string;
  image: string;
  alt: string;
  tags: string[];
  url: string;
  youtubeId?: string;
}

export interface PilotItem {
  id: string;
  index: string;
  title: string;
  audience: string;
  bullets: string[];
  subject: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  detail: string;
}

export interface WhyItem {
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const EMAIL = 'hello@prettyforge.shop';

export const BRIEF_TEMPLATE = [
  'Company / team:',
  'Project & engine/platform:',
  'Current bottleneck:',
  'Target deadline:',
  'Reference links / build notes:',
].join('\n');

export function buildMailto(subject: string, body = BRIEF_TEMPLATE): string {
  const params = new URLSearchParams({ subject, body });
  return `mailto:${EMAIL}?${params.toString().replace(/\+/g, '%20')}`;
}

export const siteConfig = {
  studioName: 'PrettyForge Interactive',
  tagline: 'Beautiful worlds. Engineered to perform.',
  email: EMAIL,
  canonicalUrl: 'https://prettyforge.shop',
  ogImage: '/assets/hero-madurai-pbr.webp',
  seo: {
    title: 'PrettyForge Interactive — Real-Time 3D Production Partner',
    description:
      'Founder-led Unity, XR, environment and technical-art production support for game, simulation and archviz teams. Scoped as small paid pilots inside your pipeline.',
  },
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Proof', href: '#proof' },
    { label: 'Product', href: '#product' },
    { label: 'Pilots', href: '#pilots' },
    { label: 'Contact', href: '#contact' },
  ] as NavItem[],
  cta: {
    label: 'Send a brief',
    pilotLabel: 'Discuss a pilot',
    href: buildMailto('PrettyForge — Project Brief'),
  },
  hero: {
    eyebrow: 'PrettyForge Interactive — Real-time 3D production partner',
    headline: 'Your extra production seat for real-time 3D.',
    subline:
      'Founder-led Unity, XR, environment and technical-art support for game, simulation and archviz teams — scoped as small paid pilots, delivered inside your pipeline.',
    proofStrip: [
      '5 years production',
      '72+ FPS standalone Quest',
      '461 MB → 182 MB package',
      'Unity 6 + Unreal Engine 5.6',
    ],
    image: '/assets/hero-madurai-pbr.webp',
    imageAlt: 'Madurai 1658 real-time PBR sword hilt asset rendered in Unreal Engine 5.6',
    caption: 'Madurai 1658 — UE5.6 historical world, modular assets, shaders & character integration',
    videoUrl: 'https://youtu.be/kIIVA94g4rM',
  },
  showreel: {
    youtubeId: 'l_hPLftcF4k',
    url: 'https://youtu.be/l_hPLftcF4k',
    poster: '/assets/showreel-poster.webp',
    posterAlt: 'Volumetric cloud and rocket launch sequence rendered in Unreal Engine',
  },
  audiences: [
    {
      label: '01',
      title: 'Game & XR studios',
      detail: 'Clear environment backlog, blocked Unity features and standalone Quest frame-rate issues without adding a full-time hire.',
    },
    {
      label: '02',
      title: 'Simulation & digital-twin teams',
      detail: 'Turn CAD and facility data into clear, interactive 3D/VR training and inspection builds that run on target hardware.',
    },
    {
      label: '03',
      title: 'Archviz & real-estate teams',
      detail: 'Give buyers and stakeholders an explorable walkthrough pilot to evaluate layout and finishes before building.',
    },
  ] as AudienceItem[],
  services: [
    {
      id: 'quest-rescue',
      title: 'Quest Performance Rescue',
      summary: 'For Unity XR teams missing frame-rate, memory or package-size targets on standalone Quest.',
      deliverable: 'Profiling report, prioritised fixes, optional implementation sprint.',
      image: '/assets/service-quest-rain.webp',
      alt: 'Wet-road motorcycle cockpit simulation scene running inside Unity',
      tags: ['Standalone Quest', '72+ FPS', 'Profiling'],
    },
    {
      id: 'environment-sprint',
      title: 'Environment Production Sprint',
      summary: 'For teams with environment backlog slowing down a milestone.',
      deliverable: 'Modular kits, trim sheets, PBR materials, lighting and in-engine assembly delivered inside the project.',
      image: '/assets/service-env-interior.webp',
      alt: 'Clean minimalist interior desk environment built for real-time VR walkthrough',
      tags: ['Modular Kits', 'PBR', 'In-Engine'],
    },
    {
      id: 'xr-feature-sprint',
      title: 'Unity XR Feature Sprint',
      summary: 'For blocked interactions, spatial UI, telemetry, inspection tools or simulation features.',
      deliverable: 'Tested Unity feature ready for team review.',
      image: '/assets/service-xr-street.webp',
      alt: 'Interactive street crossing and vehicle traffic VR training scene',
      tags: ['Unity C#', 'Spatial UI', 'Telemetry'],
    },
    {
      id: 'digital-twin-pilot',
      title: 'Digital Twin & Walkthrough Pilot',
      summary: 'For facility, archviz and real-estate teams that need people to understand a space before visiting or building it.',
      deliverable: 'One explorable real-time scene from client CAD/reference inputs. No BIM/Revit authoring; PrettyForge integrates and optimises client-provided CAD/BIM datasets.',
      image: '/assets/quest-live-demo.webp',
      alt: 'Live standalone Meta Quest VR headset demonstration for stakeholder review',
      tags: ['CAD Integration', 'Digital Twin', 'Walkthrough'],
    },
  ] as ServiceItem[],
  caseStudies: [
    {
      id: 'driving-sim',
      sector: 'Simulation · Automotive',
      title: 'Driving Simulation',
      challenge: 'Real-world urban traffic testing required a large, readable city route with live telemetry.',
      contribution: '5 km Bangalore environment, PCVR and desktop setup, hardware inputs and telemetry integration.',
      result: 'Interactive multi-input simulation running with live road geometry, mirrors and traffic flow.',
      image: '/assets/denso-vehicle-sim.webp',
      alt: 'First-person motorcycle cockpit on a Bangalore highway inside Unity simulation',
      tags: ['Unity', 'PCVR + Desktop', 'Telemetry'],
      url: 'https://harish-portfolio-vr.vercel.app',
      youtubeId: '7clGrV4JmJ8',
    },
    {
      id: 'pedestrian-safety',
      sector: 'XR Training · Safety',
      title: 'Pedestrian Safety VR',
      challenge: 'Safety teams needed physical street-crossing drills that fit standalone VR hardware.',
      contribution: 'Built 8 room-scale crossing scenes engineered for 40-foot physical traversal.',
      result: 'Standalone Meta Quest delivery maintaining clear street signage, signals and readable depth.',
      image: '/assets/case-pedestrian-vr.webp',
      alt: 'Room-scale VR pedestrian crosswalk with active countdown signal and traffic',
      tags: ['Meta Quest', 'Unity', 'Room-Scale VR'],
      url: 'https://harish-portfolio-vr.vercel.app',
    },
    {
      id: 'factory-twin',
      sector: 'Industrial · Digital Twin',
      title: 'Factory Digital Twin',
      challenge: 'Stakeholders needed to inspect facility layout and logistics flow before physical changes.',
      contribution: 'Integrated client-provided CAD/BIM layout data into an optimised Unity real-time scene.',
      result: 'Explorable factory layout built for operational review without heavy workstation overhead.',
      image: '/assets/facility-digital-twin.webp',
      alt: 'Isometric factory architectural CAD model prepared for Unity digital twin integration',
      tags: ['Unity', 'Digital Twin', 'CAD Integration'],
      url: 'https://harish-portfolio-vr.vercel.app',
    },
    {
      id: 'accessible-vr',
      sector: 'XR · Assistive Training',
      title: 'Accessible VR Simulation',
      challenge: 'Public-transit practice environments needed crowd realism without breaking standalone budgets.',
      contribution: 'Standalone scene optimisation, crowd behaviour setup, spatial UI and telemetry hooks.',
      result: 'Readable Chennai Central Metro VR training build running smoothly on standalone Quest.',
      image: '/assets/autism-vr-metro.webp',
      alt: 'Chennai Central Metro station recreated for standalone VR training',
      tags: ['Meta Quest', 'Unity', 'Optimisation'],
      url: 'https://harish-portfolio-vr.vercel.app',
    },
    {
      id: 'shader-and-ue5',
      sector: 'Technical Art · Shaders',
      title: 'Shader Optimisation & UE5 Lookdev',
      challenge: 'Heavy texture sets inflated build sizes and slowed target-hardware iteration.',
      contribution: 'Procedural material workflows, PBR texturing and real-time Sequencer lighting in UE5.',
      result: 'Unity package cut from 461 MB → 182 MB (~60% reduction) alongside cinematic-grade lookdev.',
      image: '/assets/ak-racing-ue5.webp',
      alt: 'Number 901 racing car PBR shader and motion-blur cinematic frame in Unreal Engine',
      tags: ['UE 5', 'Shaders', '461 MB → 182 MB'],
      url: 'https://harish-portfolio-gameartist.vercel.app',
      youtubeId: '8p6TowUeHWQ',
    },
  ] as CaseStudyItem[],
  pilots: [
    {
      id: 'quest-audit',
      index: '01',
      title: 'Quest Performance Audit',
      audience: 'For XR teams missing frame-rate, memory or package targets.',
      bullets: [
        'Draw-call, texture & memory profiling',
        'Prioritised fix list with trade-offs',
        'Optional implementation sprint',
      ],
      subject: 'Pilot brief: Quest Performance Audit',
    },
    {
      id: 'modular-kit',
      index: '02',
      title: 'Modular Environment Kit',
      audience: 'For studios clearing environment production backlog.',
      bullets: [
        'Scoped modular piece set & trim sheets',
        'Clean UVs and engine-ready PBR materials',
        'Assembled scene proof inside your engine',
      ],
      subject: 'Pilot brief: Modular Environment Kit',
    },
    {
      id: 'walkthrough-pilot',
      index: '03',
      title: 'One-Scene Walkthrough',
      audience: 'For facility, simulation and archviz teams validating first.',
      bullets: [
        'Client CAD/reference integration',
        'Real-time lighting & camera navigation',
        'Handover notes for scaling to full build',
      ],
      subject: 'Pilot brief: One-Scene Walkthrough',
    },
  ] as PilotItem[],
  process: [
    { num: '01', title: 'Brief', detail: 'Share the project, blocker and deadline.' },
    { num: '02', title: 'Scope', detail: 'Agree deliverable, inputs, review point and quote.' },
    { num: '03', title: 'Build', detail: 'Production inside your pipeline or clean handover.' },
    { num: '04', title: 'Review', detail: 'Inspect a working build or scene package.' },
    { num: '05', title: 'Deliver', detail: 'Final assets, source files and handover notes.' },
  ] as ProcessStep[],
  why: [
    {
      title: 'Founder-led',
      detail: 'Founder-led by Harish Kumar S. Direct access to the producer doing the work — no account layers.',
    },
    {
      title: 'Art + optimisation',
      detail: 'Visual quality, shaders, profiling and build discipline handled together from day one.',
    },
    {
      title: 'Engine-native',
      detail: 'Delivered inside Unity 6 or Unreal Engine 5.6, not as loose offline renders.',
    },
    {
      title: 'Milestone-based',
      detail: 'Start with one small fixed-scope pilot. Expand only if the workflow fits your team.',
    },
  ] as WhyItem[],
  faq: [
    {
      question: 'Can PrettyForge work inside our existing pipeline?',
      answer: 'Yes. Work is delivered inside your Unity 6 or Unreal Engine 5.6 project structure, or as clean handover packages.',
    },
    {
      question: 'Do you work under NDA?',
      answer: 'Yes. Client builds, CAD files and proprietary assets are handled strictly under mutual NDA.',
    },
    {
      question: 'How do remote timezones work?',
      answer: 'Based in India (IST) with async written updates and scheduled overlap windows for international teams.',
    },
    {
      question: 'What inputs are needed to start?',
      answer: 'Project context, the current blocker, target engine/platform, deadline and any reference links or builds.',
    },
    {
      question: 'Do you author BIM or Revit models?',
      answer: 'No. PrettyForge does not author BIM/Revit models; we integrate and optimise client-provided CAD/BIM datasets in real-time 3D/VR.',
    },
    {
      question: 'How is pricing structured?',
      answer: 'Fixed-scope quotes per pilot or milestone after reviewing your brief and inputs. No retainers required.',
    },
  ] as FaqItem[],
} as const;
