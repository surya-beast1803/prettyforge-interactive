export interface NavItem {
  label: string;
  href: string;
}

export interface AudienceItem {
  label: string;
  title: string;
  detail: string;
}

export interface SpatialPillar {
  label: string;
  title: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  outcome: string;
  proof: string;
  detail: string;
  tags: string[];
}

export interface CaseStudyItem {
  id: string;
  sector: string;
  title: string;
  outcome: string;
  proof: string;
  detail: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  tags: string[];
  linkLabel: string;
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
  body: string;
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

const EMAIL = 'hello@prettyforgeinteractive.com';

export const BRIEF_TEMPLATE = [
  'Company / team:',
  'Project & engine/platform:',
  'Target outcome:',
  'Target deadline:',
  'Reference links / CAD notes:',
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
  ogImage: '/assets/hero-madurai-pbr.webp',
  seo: {
    title: 'PrettyForge Interactive — Spatial EHS Training & Archviz',
    description:
      'PrettyForge Spatial delivers standalone Quest EHS safety training, industrial digital twins and real-time archviz walkthroughs from Tamil Nadu, India. Scoped as fixed-outcome pilots in Unity 6 and Unreal Engine 5.6.',
  },
  nav: [
    { label: 'Spatial', href: '#spatial' },
    { label: 'Proof', href: '#proof' },
    { label: 'Capabilities', href: '#services' },
    { label: 'Pilots', href: '#pilots' },
    { label: 'Contact', href: '#contact' },
  ] as NavItem[],
  cta: {
    label: 'Send a brief',
    pilotLabel: 'Discuss a pilot',
    href: buildMailto('PrettyForge — Project Brief'),
  },
  hero: {
    eyebrow: 'PrettyForge Interactive — Spatial EHS & Archviz · Tamil Nadu, India',
    headline: 'Interactive safety training and archviz that runs on target hardware.',
    subline:
      'PrettyForge Spatial powers standalone Quest EHS modules, industrial digital twins and real-time archviz walkthroughs — built inside Unity 6 and Unreal Engine 5.6, scoped as fixed-outcome pilots.',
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
  spatial: {
    label: 'Core Platform',
    title: 'PrettyForge Spatial',
    meta: 'Outcome → Proof → Detail',
    headline: 'One spatial layer for EHS safety drills, facility twins and archviz sign-off.',
    description:
      'Industrial EHS and archviz teams routinely lose time reviewing static PDFs or training staff inside risky, expensive sites. PrettyForge Spatial turns client-provided CAD/reference data and safety SOPs into standalone Quest walkthroughs and repeatable XR modules with clear handover.',
    image: '/assets/quest-live-demo.webp',
    imageWidth: 901,
    imageHeight: 593,
    imageAlt: 'Live standalone Meta Quest VR headset demonstration reviewed by stakeholders',
    caption: 'Standalone Meta Quest review — live stakeholder walkthrough without workstation tethering.',
    tags: ['Standalone Quest', 'TN Industrial EHS', 'Archviz Sign-off', 'Telemetry-Ready'],
    ctaHref: buildMailto(
      'PrettyForge Spatial — Pilot Brief',
      [
        'Company / team:',
        'Scenario (EHS / digital twin / archviz):',
        'Target hardware:',
        'Target deadline:',
        'Reference links / CAD notes:',
      ].join('\n')
    ),
    pillars: [
      {
        label: '01 · Outcome',
        title: 'Repeatable safety & design reviews',
        detail:
          'Rehearse high-risk EHS procedures and validate architectural layouts in VR before committing physical site time or build spend.',
      },
      {
        label: '02 · Platform',
        title: 'Standalone Quest XR modules',
        detail:
          'Self-contained Unity 6 builds engineered for 72+ FPS standalone playback, spatial UI cues and instructor-led review sessions.',
      },
      {
        label: '03 · Telemetry & AI',
        title: 'Measurable session data',
        detail:
          'Structured session telemetry hooks, with architecture prepared for Azure OpenAI scenario summaries, Azure AI speech/vision and cloud dashboards.',
      },
      {
        label: '04 · Deployment',
        title: 'Fixed-scope pilot rollout',
        detail:
          'Built around one real site, SOP or archviz scene first. Scale to additional modules only after stakeholder verification.',
      },
    ] as SpatialPillar[],
  },
  showreel: {
    youtubeId: 'l_hPLftcF4k',
    url: 'https://youtu.be/l_hPLftcF4k',
    poster: '/assets/showreel-poster.webp',
    posterAlt: 'Volumetric cloud and rocket launch sequence rendered in Unreal Engine',
  },
  caseStudies: [
    {
      id: 'pedestrian-safety',
      sector: 'EHS & Safety · Standalone VR',
      title: 'Pedestrian Safety VR',
      outcome: 'Physical street-crossing safety drills runnable anywhere on standalone Meta Quest without tethered PCs.',
      proof:
        '8 room-scale crossing scenarios engineered for 40-foot physical traversal with readable signage, active countdown signals and clear depth.',
      detail:
        'Unity standalone Quest scene budgets, traffic timing triggers, occlusion culling and comfort-checked locomotion boundaries.',
      image: '/assets/case-pedestrian-vr.webp',
      imageWidth: 1000,
      imageHeight: 833,
      alt: 'Room-scale VR pedestrian crosswalk with active countdown signal and traffic',
      tags: ['Meta Quest', 'Unity', 'Room-Scale VR'],
      linkLabel: 'Request EHS scope →',
      url: buildMailto('Scope Inquiry: Pedestrian Safety & EHS VR'),
    },
    {
      id: 'factory-twin',
      sector: 'Industrial EHS · Digital Twin & Archviz',
      title: 'Factory Digital Twin',
      outcome: 'Stakeholders inspect plant layout, clearance and logistics flow in real time before physical changes begin.',
      proof:
        'Explorable facility twin built directly from client-provided architectural CAD/BIM data without heavy workstation overhead.',
      detail:
        'CAD cleanup, mesh decimation, material standardisation and Unity real-time navigation (integration only — no BIM/Revit authoring).',
      image: '/assets/facility-digital-twin.webp',
      imageWidth: 901,
      imageHeight: 414,
      alt: 'Isometric factory architectural CAD model prepared for Unity digital twin integration',
      tags: ['Unity', 'Digital Twin', 'CAD Integration'],
      linkLabel: 'Request twin scope →',
      url: buildMailto('Scope Inquiry: Factory Digital Twin & Archviz'),
    },
    {
      id: 'accessible-vr',
      sector: 'Tamil Nadu · Transit VR Training',
      title: 'Accessible VR Simulation',
      outcome: 'Predictable, repeatable public-transit practice inside a realistic Chennai Central Metro station on standalone VR.',
      proof:
        'Smooth standalone Quest execution combining recognisable station architecture, crowd movement and readable Tamil/English wayfinding.',
      detail:
        'Standalone shader simplification, crowd behaviour setup, spatial UI cues and session telemetry hooks built in Unity.',
      image: '/assets/autism-vr-metro.webp',
      imageWidth: 1139,
      imageHeight: 622,
      alt: 'Chennai Central Metro station recreated for standalone VR training',
      tags: ['Chennai · TN', 'Meta Quest', 'Optimisation'],
      linkLabel: 'Request transit VR scope →',
      url: buildMailto('Scope Inquiry: Chennai Central Metro VR'),
    },
    {
      id: 'driving-sim',
      sector: 'Simulation · Road Safety & Telemetry',
      title: 'Driving Simulation',
      outcome: 'Repeatable urban traffic testing on a readable multi-lane route with live hardware input and telemetry.',
      proof:
        '5 km Bangalore highway environment running live on PCVR and desktop with working mirrors, traffic flow and cockpit instrumentation.',
      detail:
        'Unity scene assembly, spline traffic behaviour, hardware controller integration and real-time telemetry capture pipeline.',
      image: '/assets/denso-vehicle-sim.webp',
      imageWidth: 666,
      imageHeight: 466,
      alt: 'First-person motorcycle cockpit on a Bangalore highway inside Unity simulation',
      tags: ['Unity', 'PCVR + Desktop', 'Telemetry'],
      linkLabel: 'Watch video ↗',
      url: 'https://youtu.be/7clGrV4JmJ8',
      youtubeId: '7clGrV4JmJ8',
    },
    {
      id: 'shader-and-ue5',
      sector: 'Technical Art · Shaders & Lookdev',
      title: 'Shader Optimisation & UE5 Lookdev',
      outcome: 'Smaller deployable builds and faster target-hardware iteration without sacrificing visual quality.',
      proof:
        'Unity package footprint reduced from 461 MB → 182 MB (~60% smaller) alongside cinematic-grade real-time UE5 lookdev.',
      detail:
        'Texture atlas consolidation, procedural PBR material workflows, shader complexity cuts and real-time Sequencer lighting.',
      image: '/assets/ak-racing-ue5.webp',
      imageWidth: 1280,
      imageHeight: 633,
      alt: 'Number 901 racing car PBR shader and motion-blur cinematic frame in Unreal Engine',
      tags: ['UE 5', 'Shaders', '461 MB → 182 MB'],
      linkLabel: 'Watch video ↗',
      url: 'https://youtu.be/8p6TowUeHWQ',
      youtubeId: '8p6TowUeHWQ',
    },
  ] as CaseStudyItem[],
  services: [
    {
      id: 'tn-ehs-vr',
      index: '01 · TN EHS',
      title: 'EHS & Safety VR Training',
      outcome: 'Standardised hazard and SOP drills teams can repeat safely on standalone headsets across plants and sites.',
      proof: 'Built standalone Quest safety modules including 8 room-scale street-crossing scenes and Chennai Central Metro training.',
      detail: 'Scenario flow, spatial UI prompts, comfort-safe traversal, session telemetry hooks and tested Quest APK handover.',
      tags: ['Standalone Quest', 'Safety SOPs', 'Telemetry'],
    },
    {
      id: 'archviz-twins',
      index: '02 · Archviz & Twins',
      title: 'Archviz & Digital Twin Walkthroughs',
      outcome: 'Faster layout and finish sign-off with an explorable real-time scene before construction or floor changes.',
      proof: 'Delivered real-time factory CAD twin conversion and lightweight walkthrough scenes tuned for stakeholder review.',
      detail: 'One explorable Unity 6 or UE5.6 scene from client-provided CAD/BIM inputs. No BIM/Revit authoring; integration and optimisation only.',
      tags: ['CAD Integration', 'Real-Time Lighting', 'Walkthrough'],
    },
    {
      id: 'quest-rescue',
      index: '03 · Optimisation',
      title: 'Quest Performance Rescue',
      outcome: 'Hit frame-rate and package targets so standalone XR builds run cleanly without thermal throttling or stutter.',
      proof: '72+ FPS standalone Quest delivery and package footprint reduction from 461 MB → 182 MB (~60% smaller).',
      detail: 'Draw-call, shader, texture and memory profiling report, prioritised fix list and optional implementation sprint.',
      tags: ['72+ FPS', 'Profiling', 'Build Size'],
    },
    {
      id: 'env-xr-sprints',
      index: '04 · Production',
      title: 'Environment & XR Feature Sprints',
      outcome: 'Clear milestone backlogs with engine-native environments and tested Unity C# features inside your repo.',
      proof: '5 years of production across UE5.6 historical worlds (Madurai 1658), 5 km traffic sims and real-time shader pipelines.',
      detail: 'Modular kits, trim sheets, PBR materials, spatial UI, hardware input and telemetry hooks handed over cleanly.',
      tags: ['Modular Kits', 'Unity C#', 'UE 5.6'],
    },
  ] as ServiceItem[],
  audiences: [
    {
      label: '01',
      title: 'Tamil Nadu EHS & industrial teams',
      detail: 'Turn high-risk floor SOPs and CAD facility layouts into repeatable standalone Quest safety drills and inspection reviews.',
    },
    {
      label: '02',
      title: 'Archviz & real-estate teams',
      detail: 'Give buyers and project stakeholders an explorable walkthrough pilot to evaluate space, scale and finishes before building.',
    },
    {
      label: '03',
      title: 'Game, simulation & XR studios',
      detail: 'Clear environment backlog, blocked Unity features and standalone Quest frame-rate bottlenecks without adding a full-time hire.',
    },
  ] as AudienceItem[],
  pilots: [
    {
      id: 'ehs-vr-pilot',
      index: '01',
      title: 'EHS / Safety VR Pilot',
      audience: 'For industrial EHS and training teams validating one safety module first.',
      bullets: [
        'Single scenario or SOP translated to Quest VR',
        'Guided interaction cues & comfort checks',
        'Deployable APK + session telemetry notes',
      ],
      subject: 'Pilot brief: EHS / Safety VR Pilot',
      body: [
        'Company / team:',
        'Safety SOP or hazard scenario:',
        'Target hardware:',
        'Target deadline:',
        'Reference links / notes:',
      ].join('\n'),
    },
    {
      id: 'walkthrough-pilot',
      index: '02',
      title: 'One-Scene Archviz Walkthrough',
      audience: 'For archviz, facility and real-estate teams signing off on a space.',
      bullets: [
        'Client CAD/reference integration (no Revit authoring)',
        'Real-time lighting & smooth camera navigation',
        'Handover notes for scaling to full build',
      ],
      subject: 'Pilot brief: One-Scene Archviz Walkthrough',
      body: [
        'Company / team:',
        'Site / interior scope:',
        'Available CAD formats:',
        'Target deadline:',
        'Reference links / notes:',
      ].join('\n'),
    },
    {
      id: 'quest-audit',
      index: '03',
      title: 'Quest Performance Audit',
      audience: 'For XR teams missing frame-rate, memory or package-size targets.',
      bullets: [
        'Draw-call, texture & memory profiling',
        'Prioritised fix list with visual trade-offs',
        'Optional implementation sprint',
      ],
      subject: 'Pilot brief: Quest Performance Audit',
      body: BRIEF_TEMPLATE,
    },
  ] as PilotItem[],
  process: [
    { num: '01', title: 'Outcome', detail: 'Define the safety, review or performance goal first.' },
    { num: '02', title: 'Scope', detail: 'Agree deliverables, CAD inputs, review point and quote.' },
    { num: '03', title: 'Build', detail: 'Production inside your pipeline or clean Spatial package.' },
    { num: '04', title: 'Verify', detail: 'Inspect a working build on target hardware.' },
    { num: '05', title: 'Handover', detail: 'Final assets, source files and documentation.' },
  ] as ProcessStep[],
  why: [
    {
      title: 'Direct production',
      detail: 'Work directly with the engineers and technical artists doing the build — clear technical feedback, no account layers.',
    },
    {
      title: 'Art + optimisation',
      detail: 'Visual clarity, shaders, profiling and build-size discipline handled together from day one.',
    },
    {
      title: 'Engine-native',
      detail: 'Delivered inside Unity 6 or Unreal Engine 5.6, not as loose offline renders.',
    },
    {
      title: 'Milestone-based',
      detail: 'Start with one fixed-scope pilot. Expand only after the build proves its value.',
    },
  ] as WhyItem[],
  faq: [
    {
      question: 'Can PrettyForge work inside our existing pipeline?',
      answer: 'Yes. Work is delivered inside your Unity 6 or Unreal Engine 5.6 project structure, or as standalone PrettyForge Spatial handover packages.',
    },
    {
      question: 'Do you work under NDA?',
      answer: 'Yes. Client builds, plant CAD files, safety SOPs and proprietary assets are handled strictly under mutual NDA.',
    },
    {
      question: 'How do timezones and site coverage work?',
      answer: 'Based in Tamil Nadu, India (IST) with async written updates and scheduled overlap windows for domestic and international teams.',
    },
    {
      question: 'What inputs are needed to start?',
      answer: 'The target outcome, current bottleneck, engine/headset target, deadline and any existing CAD models, SOPs or reference builds.',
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
