export interface NavItem {
  label: string;
  href: string;
}

export interface EhsModuleItem {
  id: string;
  code: string;
  title: string;
  outcome: string;
  proof: string;
  detail: string;
  tags: string[];
}

export interface SpatialLayerItem {
  index: string;
  title: string;
  summary: string;
  spec: string;
}

export interface ProofItem {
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

export interface PricingTier {
  id: string;
  index: string;
  title: string;
  rangeInr: string;
  rangeUsd: string;
  timeline: string;
  audience: string;
  bullets: string[];
  subject: string;
  body: string;
  featured?: boolean;
}

export interface ProcessStep {
  num: string;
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
  'Need (EHS VR / Archviz / White-label / Audit):',
  'Target language (Tamil / English / Both):',
  'Target hardware (Quest / PCVR / Desktop):',
  'Target timeline & notes:',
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
    title: 'PrettyForge Interactive — VR Safety Training, Spatial & Archviz',
    description:
      'Standalone Quest VR safety training (LOTO, confined space, height, fire, PPE) in Tamil & English, real-time archviz configurators and NDA overflow production from Tamil Nadu, India.',
  },
  nav: [
    { label: 'EHS Modules', href: '#ehs' },
    { label: 'Archviz', href: '#archviz' },
    { label: 'Spatial', href: '#spatial' },
    { label: 'Proof', href: '#proof' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ] as NavItem[],
  cta: {
    label: 'Send a brief',
    href: buildMailto('PrettyForge — Project Brief'),
  },
  hero: {
    eyebrow: 'Tamil Nadu, India · Tamil & English · Standalone Meta Quest',
    headline: 'VR safety training and interactive spaces built to perform.',
    subline:
      'Equip plant teams with repeatable EHS safety drills, give stakeholders explorable archviz walkthroughs, and track readiness with session scoring — powered by PrettyForge Spatial.',
    proofStrip: [
      '5 years real-time 3D production',
      '72+ FPS standalone Quest',
      '461 MB → 182 MB build size',
      'Unity 6 · Unreal Engine 5.6',
    ],
    image: '/assets/quest-live-demo.webp',
    imageWidth: 901,
    imageHeight: 593,
    imageAlt: 'Live standalone Meta Quest VR training demonstration reviewed by stakeholders',
    imageCaption: 'Standalone Meta Quest pilot review — zero workstation tethering required.',
  },
  ehsModules: [
    {
      id: 'loto',
      code: 'EHS-01',
      title: 'Lockout / Tagout (LOTO)',
      outcome: 'Verify zero-energy isolation sequence before maintenance staff touch live equipment.',
      proof: 'Interactive breaker, valve, padlock and warning-tag steps scored in order with instant hazard feedback.',
      detail: 'Guided Training Mode and timed Assessment Mode in Tamil & English for standalone Quest.',
      tags: ['Sequence Scoring', 'Tamil / EN', 'Quest'],
    },
    {
      id: 'confined-space',
      code: 'EHS-02',
      title: 'Confined Space Entry',
      outcome: 'Rehearse gas-testing, permit verification, ventilation and emergency extraction safely.',
      proof: 'Step-by-step entry checklist catching skipped atmospheric checks or missing standby roles.',
      detail: 'Low-light spatial audio cues, rescue triggers and downloadable session pass/fail logs.',
      tags: ['Permit & Gas Check', 'Assessment', 'Quest'],
    },
    {
      id: 'work-at-height',
      code: 'EHS-03',
      title: 'Working at Height',
      outcome: 'Build muscle memory for harness checks, anchor selection and scaffold inspection without fall risk.',
      proof: 'Interactive hazard spotting across guardrails, toe boards, lanyards and unstable access points.',
      detail: 'Comfort-tuned vertical perspective with stationary/teleport options to prevent motion sickness.',
      tags: ['Harness & Anchor', 'Hazard Spotting', 'Quest'],
    },
    {
      id: 'fire-evacuation',
      code: 'EHS-04',
      title: 'Fire & Emergency Evacuation',
      outcome: 'Train staff to pick the right extinguisher class, follow PASS steps and exit calmly under smoke.',
      proof: 'Scenario branching based on fire type (electrical, liquid, solid) and evacuation route choice.',
      detail: 'Clear Tamil/English floor signage, alarm cues, response-time scoring and muster-point check.',
      tags: ['PASS Technique', 'Evacuation', 'Quest'],
    },
    {
      id: 'ppe-inspection',
      code: 'EHS-05',
      title: 'PPE Selection & Inspection',
      outcome: 'Standardise pre-shift PPE checks across contractors, new hires and multi-shift plants.',
      proof: 'Task-matched selection drills flagging damaged helmets, missing visors, wrong gloves or worn boots.',
      detail: 'Fast 5-minute onboarding loop ideal for plant gate inductions with repeat-attempt tracking.',
      tags: ['Gate Induction', 'Defect Detection', 'Quest'],
    },
  ] as EhsModuleItem[],
  archviz: {
    label: 'Archviz & Digital Twins',
    title: 'Walk through the space and test options before you build.',
    outcome:
      'Replace static PDFs and back-and-forth render rounds with real-time walkthroughs and interactive configurators stakeholders can explore immediately.',
    proof:
      'Proven CAD-to-Unity digital twin conversion built directly from client architectural layouts for operational and layout sign-off.',
    detail:
      'Clean CAD/BIM ingestion, lighting setup, material swaps and smooth camera navigation. PrettyForge integrates and optimises client-provided CAD/BIM datasets — no BIM/Revit authoring.',
    image: '/assets/facility-digital-twin.webp',
    imageWidth: 901,
    imageHeight: 414,
    imageAlt: 'Isometric factory architectural CAD model prepared for real-time Unity digital twin walkthrough',
    imageCaption: 'Client-provided CAD/BIM layout optimised for smooth real-time inspection.',
    modes: [
      {
        id: 'walkthrough',
        label: 'Walkthrough',
        title: 'First-person & flyover inspection',
        note: 'Validate sightlines, clearances, emergency exits and equipment placement before physical changes.',
      },
      {
        id: 'configurator',
        label: 'Configurator',
        title: 'Live material, layout & finish swaps',
        note: 'Compare flooring, facades, signage and fixture options in real time during client sign-off calls.',
      },
      {
        id: 'twin',
        label: 'Digital Twin',
        title: 'Facility & safety-zone overlay',
        note: 'Turn floor plans into a reusable real-time spatial base for EHS onboarding and operational review.',
      },
    ],
    ctaHref: buildMailto(
      'Archviz Walkthrough / Configurator Pilot',
      [
        'Company / team:',
        'Space type (factory / commercial / residential):',
        'Available CAD formats (FBX / OBJ / STEP / glTF):',
        'Target delivery (Quest / Desktop / PCVR):',
        'Target deadline:',
      ].join('\n')
    ),
  },
  overflow: {
    label: 'White-Label Overflow',
    title: 'Your quiet real-time 3D production partner under NDA.',
    outcome:
      'Keep client deadlines moving when your internal XR, game or simulation team hits an environment, Unity or Quest performance bottleneck.',
    proof:
      'Delivered standalone 72+ FPS Quest builds, 5 km interactive routes and a 60% Unity package reduction (461 MB → 182 MB) alongside UE5 lookdev.',
    detail:
      'We work inside your repository, follow your naming conventions and hand over clean source assets, prefabs and profiling notes — zero client-facing interference.',
    image: '/assets/ak-racing-ue5.webp',
    imageWidth: 1280,
    imageHeight: 633,
    imageAlt: 'Real-time PBR shader lookdev and cinematic vehicle lighting rendered in Unreal Engine 5',
    imageCaption: 'Technical art, shaders and build-size optimisation — 461 MB → 182 MB Unity package proof.',
    capabilities: [
      'Quest FPS, memory & APK size rescue sprints',
      'Modular environments, trim sheets & PBR kits',
      'Unity C# interactions, spatial UI & telemetry hooks',
      'Unreal Engine 5.6 lookdev, lighting & Sequencer scenes',
    ],
    ctaHref: buildMailto(
      'White-Label Overflow Brief (NDA)',
      [
        'Agency / studio:',
        'Engine & target hardware:',
        'Bottleneck / deliverable needed:',
        'Estimated sprint window:',
        'Mutual NDA required? (Yes / No):',
      ].join('\n')
    ),
  },
  spatial: {
    label: 'PrettyForge Spatial · Platform',
    title: 'One spatial foundation for training, scoring and inspection.',
    subtitle:
      'Engineered with the clarity of a modern spatial developer stack — lightweight on standalone headsets, bilingual for Tamil Nadu workforces and structured for measurable EHS oversight.',
    layers: [
      {
        index: '01',
        title: 'Standalone Quest Runtime',
        summary: 'Zero-tether Unity 6 builds optimised for 72+ FPS steady comfort across multi-hour induction batches.',
        spec: 'Meta Quest 2 / 3 / 3S · Offline capable',
      },
      {
        index: '02',
        title: 'Tamil & English Experience',
        summary: 'Localized voice prompts, floor signage, safety checklists and assessment feedback built in from day one.',
        spec: 'Instant runtime language toggle',
      },
      {
        index: '03',
        title: 'Scoring & Telemetry Layer',
        summary: 'Tracks completion status, sequence errors, hazard misses, time-on-task and repeat attempts per session.',
        spec: 'Structured JSON / CSV export',
      },
      {
        index: '04',
        title: 'Instructor & Analytics View',
        summary: 'Review batch readiness, identify recurring blind spots and prepare audit-friendly training summaries.',
        spec: 'Azure-ready dashboard architecture',
      },
      {
        index: '05',
        title: 'Guided & Assessment Modes',
        summary: 'Switch between step-by-step coaching for first-time hires and unassisted testing for recertification.',
        spec: 'Zero-code scenario toggles',
      },
      {
        index: '06',
        title: 'CAD & SOP Ingestion',
        summary: 'Adapt your existing facility layouts and written safety SOPs without rebuilding from scratch.',
        spec: 'Client CAD + SOP → Spatial scene',
      },
    ] as SpatialLayerItem[],
  },
  process: [
    { num: '01', title: 'Outcome', detail: 'Align on the safety risk, review goal or performance target first.' },
    { num: '02', title: 'Scope', detail: 'Lock deliverables, Tamil/English copy, CAD inputs and fixed quote.' },
    { num: '03', title: 'Build', detail: 'Produce the Quest module, walkthrough or sprint inside clean milestones.' },
    { num: '04', title: 'Verify', detail: 'Test directly on target hardware with your EHS or project stakeholders.' },
    { num: '05', title: 'Handover', detail: 'Deliver APK/build, scoring template, source files and usage notes.' },
  ] as ProcessStep[],
  proof: [
    {
      id: 'madurai-ue5',
      sector: 'Real-Time Environment · UE5.6',
      title: 'Madurai 1658 Historical World',
      outcome: 'Large-scale, culturally accurate world built for smooth real-time exploration and visual storytelling.',
      proof: 'Modular architecture, hero PBR assets, custom shaders and character integration running in Unreal Engine 5.6.',
      detail: 'Clean modular kits, trimmed material sets and balanced real-time lighting pipelines ready for interactive deployment.',
      image: '/assets/hero-madurai-pbr.webp',
      imageWidth: 1600,
      imageHeight: 955,
      alt: 'Madurai 1658 real-time PBR sword hilt asset rendered in Unreal Engine 5.6',
      tags: ['Unreal Engine 5.6', 'Modular World', 'PBR'],
      linkLabel: 'Watch video ↗',
      url: 'https://youtu.be/kIIVA94g4rM',
      youtubeId: 'kIIVA94g4rM',
    },
    {
      id: 'pedestrian-safety',
      sector: 'Safety VR · Standalone Quest',
      title: 'Pedestrian Safety VR',
      outcome: 'Hands-on street-crossing drills trainees can repeat anywhere without risking live traffic.',
      proof: '8 room-scale crossing scenarios engineered for 40-foot physical traversal on standalone Meta Quest.',
      detail: 'Readable road signage, active countdown signals, traffic timing triggers and comfort-checked boundaries.',
      image: '/assets/case-pedestrian-vr.webp',
      imageWidth: 1000,
      imageHeight: 833,
      alt: 'Room-scale VR pedestrian crosswalk with active countdown signal and moving traffic',
      tags: ['Meta Quest', 'Unity', 'Safety Drills'],
      linkLabel: 'Request similar module →',
      url: buildMailto('Scope Inquiry: Pedestrian Safety VR'),
    },
    {
      id: 'chennai-metro',
      sector: 'Tamil Nadu · Transit VR Training',
      title: 'Chennai Central Metro VR',
      outcome: 'Familiar, predictable public-transit rehearsal inside a real Tamil Nadu landmark on standalone VR.',
      proof: 'Smooth standalone Quest build featuring authentic station geometry, crowd flow and bilingual wayfinding.',
      detail: 'Optimised shaders, controlled crowd behaviour, clear spatial UI prompts and session telemetry hooks.',
      image: '/assets/autism-vr-metro.webp',
      imageWidth: 1139,
      imageHeight: 622,
      alt: 'Chennai Central Metro station recreated for standalone VR training',
      tags: ['Chennai · TN', 'Bilingual UI', 'Quest'],
      linkLabel: 'Request transit VR scope →',
      url: buildMailto('Scope Inquiry: Transit & Public Space VR'),
    },
    {
      id: 'driving-sim',
      sector: 'Road Safety · Simulation & Telemetry',
      title: 'Urban Driving Simulation',
      outcome: 'Repeatable traffic-safety testing across a large city route with live hardware controls and telemetry.',
      proof: '5 km highway environment running on PCVR and desktop with working mirrors, traffic flow and instrumentation.',
      detail: 'Spline traffic system, real-time cockpit instrumentation, hardware controller mapping and telemetry logging.',
      image: '/assets/denso-vehicle-sim.webp',
      imageWidth: 666,
      imageHeight: 466,
      alt: 'First-person motorcycle cockpit on an urban highway inside Unity simulation',
      tags: ['PCVR + Desktop', 'Telemetry', 'Unity'],
      linkLabel: 'Watch video ↗',
      url: 'https://youtu.be/7clGrV4JmJ8',
      youtubeId: '7clGrV4JmJ8',
    },
  ] as ProofItem[],
  showreel: {
    youtubeId: 'l_hPLftcF4k',
    url: 'https://youtu.be/l_hPLftcF4k',
    poster: '/assets/showreel-poster.webp',
    posterAlt: 'Volumetric cloud and rocket launch sequence rendered in Unreal Engine',
  },
  pricing: [
    {
      id: 'quest-audit',
      index: '01 · Audit',
      title: 'Quest Performance Audit',
      rangeInr: '₹45k – ₹85k',
      rangeUsd: '$550 – $1,050',
      timeline: '1 week typical',
      audience: 'For teams hitting low FPS, stutter or oversized APK builds on standalone Quest.',
      bullets: [
        'Draw-call, shader, texture & memory profiling',
        'Prioritised fix roadmap with visual trade-offs',
        'Optional white-label implementation sprint',
      ],
      subject: 'Pilot Quote: Quest Performance Audit',
      body: BRIEF_TEMPLATE,
    },
    {
      id: 'ehs-pilot',
      index: '02 · Most Popular',
      title: 'Single-Module EHS VR Pilot',
      rangeInr: '₹1.5L – ₹3.5L',
      rangeUsd: '$1,800 – $4,200',
      timeline: '2–4 weeks typical',
      audience: 'For industrial EHS teams validating one safety drill (LOTO, height, fire, PPE or confined space).',
      bullets: [
        '1 focused scenario tailored to your SOP',
        'Tamil & English voice/UI prompts on Quest',
        'Guided + scored modes with session log output',
      ],
      subject: 'Pilot Quote: Single-Module EHS VR Pilot',
      body: [
        'Company / plant location:',
        'Module (LOTO / Confined Space / Height / Fire / PPE):',
        'Language (Tamil / English / Both):',
        'Headset target (Meta Quest):',
        'Target deadline:',
      ].join('\n'),
      featured: true,
    },
    {
      id: 'archviz-pilot',
      index: '03 · Archviz',
      title: 'Walkthrough / Configurator Pilot',
      rangeInr: '₹1.2L – ₹3.0L',
      rangeUsd: '$1,500 – $3,600',
      timeline: '2–3 weeks typical',
      audience: 'For archviz, factory and real-estate teams signing off on one key space.',
      bullets: [
        'Client CAD/reference integration (no Revit authoring)',
        'Real-time lighting & smooth navigation',
        'Optional material / layout swap controls',
      ],
      subject: 'Pilot Quote: Archviz Walkthrough / Configurator',
      body: [
        'Company / team:',
        'Project type (walkthrough / configurator / twin):',
        'CAD formats available:',
        'Target deadline:',
      ].join('\n'),
    },
  ] as PricingTier[],
  faq: [
    {
      question: 'Do your VR safety modules support both Tamil and English?',
      answer:
        'Yes. PrettyForge Spatial modules can ship with instant Tamil and English switching for instructions, floor signage, checklists and assessment feedback so operators train in the language they work in.',
    },
    {
      question: 'What headsets do we need to run EHS safety training?',
      answer:
        'Modules are engineered for standalone Meta Quest (2, 3 and 3S) so your team can run inductions right inside a training room or plant bay without gaming PCs or cables. PCVR and desktop builds are also supported.',
    },
    {
      question: 'How does trainee scoring and reporting work?',
      answer:
        'Each module records step order, hazard misses, completion status, response time and retry counts. Outputs can be exported cleanly as structured JSON/CSV logs or connected to an Azure-ready instructor dashboard.',
    },
    {
      question: 'Can you work white-label under NDA for our agency or studio?',
      answer:
        'Yes. We regularly plug into existing Unity 6 and Unreal Engine 5.6 pipelines under mutual NDA for Quest optimisation sprints, modular environments and interactive feature delivery.',
    },
    {
      question: 'Do you author BIM or Revit models from scratch?',
      answer:
        'No. PrettyForge does not author BIM/Revit models; we integrate, clean up and optimise client-provided CAD/BIM datasets into fast real-time 3D/VR walkthroughs and configurators.',
    },
    {
      question: 'How accurate are the pilot pricing ranges?',
      answer:
        'All listed figures are indicative starting ranges for single-scope pilots. Final fixed-scope quotes depend on scene complexity, language tracks, interaction count and input CAD readiness — no retainer required.',
    },
  ] as FaqItem[],
} as const;
