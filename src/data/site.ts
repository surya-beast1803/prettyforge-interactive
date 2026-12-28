export interface NavItem {
  label: string;
  href: string;
}

export interface ModuleCard {
  code: string;
  title: string;
  outcome: string;
  proof: string;
  detail: string;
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

export interface DemoClientItem {
  name: string;
  role: string;
  tag: string;
}

export interface PilotItem {
  index: string;
  title: string;
  timeline: string;
  audience: string;
  bullets: string[];
  subject: string;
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
  'Service (VR/AR/MR / IoT / Twin / Archviz / Games / AI / Camera / 3D Web / 3D Print / EHS):',
  'Languages (Tamil / English / Hindi / Regional):',
  'Data hosting (On-prem local dashboard / Hybrid / Offline):',
  'Target hardware / timeline & notes:',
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
  ogImage: '/assets/hero-spatial-pearl.jpg',
  seo: {
    title: 'PrettyForge Interactive — VR/AR/MR, IoT, AI, Games & Digital Twins',
    description:
      'Wide-range interactive studio delivering VR, AR, MR, IoT digital twins, custom AI, camera tracking, games, 3D websites, 3D printing, archviz and bilingual EHS safety training with on-prem local dashboards.',
  },
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Archviz', href: '#archviz' },
    { label: 'IoT', href: '#iot' },
    { label: 'Games & AI', href: '#labs' },
    { label: 'Safety', href: '#ehs' },
    { label: 'Work', href: '#proof' },
    { label: 'Contact', href: '#contact' },
  ] as NavItem[],
  cta: {
    label: 'Start a brief',
    href: buildMailto('PrettyForge Interactive — Project Brief'),
  },
  servicesOverview: [
    'VR / AR / MR',
    'IoT & Telemetry',
    'Digital Twins',
    'Custom AI',
    'Camera Tracking',
    'Games & Interactive',
    '3D Websites',
    '3D Printing',
    'EHS Safety VR',
    'Archviz & Galleries',
    'Local Dashboards',
    'White-Label NDA',
  ],
  ehsModules: [
    {
      code: 'EHS-01',
      title: 'Lockout / Tagout',
      outcome: 'Verify zero-energy isolation sequence before maintenance.',
      proof: 'Ordered breaker, valve, padlock and tag scoring on Quest.',
      detail: 'Guided coaching and timed assessment in EN / தமிழ் / हिंदी.',
    },
    {
      code: 'EHS-02',
      title: 'Confined Space',
      outcome: 'Rehearse gas checks, permits and emergency extraction.',
      proof: 'Catches skipped atmospheric checks or missing standby steps.',
      detail: 'Spatial audio cues with local pass/fail session export.',
    },
    {
      code: 'EHS-03',
      title: 'Working at Height',
      outcome: 'Build muscle memory for harness checks and anchor points.',
      proof: 'Interactive scaffold, guardrail and lanyard hazard spotting.',
      detail: 'Comfort-tuned vertical perspective with stationary options.',
    },
    {
      code: 'EHS-04',
      title: 'Fire & Evacuation',
      outcome: 'Train extinguisher selection, PASS steps and calm exits.',
      proof: 'Branching response scenarios by fire class and route choice.',
      detail: 'Alarm cues, response-time logging and muster check.',
    },
    {
      code: 'EHS-05',
      title: 'PPE Inspection',
      outcome: 'Standardise pre-shift checks across contractors and shifts.',
      proof: 'Flags damaged helmets, visors, gloves and worn boots.',
      detail: 'Fast 5-minute gate induction with repeat-attempt logs.',
    },
  ] as ModuleCard[],
  archviz: {
    modes: [
      {
        id: 'walkthrough',
        label: 'Walkthrough',
        title: 'Interactive walkthroughs',
        note: 'Inspect sightlines, clearances and circulation before physical build.',
      },
      {
        id: 'configurator',
        label: 'Configurator',
        title: 'Live material & layout swaps',
        note: 'Switch facades, finishes, flooring and fixtures in real time.',
      },
      {
        id: 'gallery',
        label: 'Sales Gallery',
        title: 'Sales galleries & VR tours',
        note: 'Host guided buyer reviews on desktop, display walls or standalone VR.',
      },
      {
        id: 'twin',
        label: 'Property VR',
        title: 'VR property tours',
        note: 'Client CAD/BIM integrated into crisp real-time scenes (no Revit authoring).',
      },
    ],
  },
  iotFeatures: [
    {
      code: 'IOT-01',
      title: 'Sensors & Telemetry',
      outcome: 'Stream machine status, temperature, vibration and safety zone signals.',
      proof: 'Clean MQTT / REST ingestion hooks mapped to live 3D equipment.',
      detail: 'Works seamlessly on local plant LAN or hybrid networks.',
    },
    {
      code: 'IOT-02',
      title: 'Live Alerts',
      outcome: 'Surface threshold breaches and anomalies directly inside the twin.',
      proof: 'Color-coded spatial beacons and event timestamps for operators.',
      detail: 'Reduces delay between floor fault detection and supervisor review.',
    },
    {
      code: 'IOT-03',
      title: 'Digital Twin Sync',
      outcome: 'Pair real floor layouts with live state for rapid operational review.',
      proof: 'CAD-to-Unity conversion driven by client facility drawings.',
      detail: 'Reusable base for maintenance walkthroughs and EHS inductions.',
    },
  ] as ModuleCard[],
  capabilitiesGrid: [
    {
      code: 'CAP-01',
      title: 'Games & Interactive',
      outcome: 'Real-time gameplay, interactive brand worlds and physics simulations.',
      proof: 'Built in Unreal Engine 5.6 and Unity 6 for desktop, mobile and XR.',
      detail: 'Lookdev, environments, shaders, UI and performance tuning.',
    },
    {
      code: 'CAP-02',
      title: 'Custom AI & Camera Tracking',
      outcome: 'Computer-vision analytics, pose/object tracking and custom AI workflows.',
      proof: 'Real-time camera pipelines feeding local alerts and interactive triggers.',
      detail: 'Designed for zero-cloud edge execution when data sensitivity matters.',
    },
    {
      code: 'CAP-03',
      title: '3D Websites & WebXR',
      outcome: 'Browser-ready product configurators, showrooms and lightweight twins.',
      proof: 'Fast-loading WebGL/glTF scenes tuned for mobile and desktop browsers.',
      detail: 'Direct shareable links — zero install required for stakeholders.',
    },
    {
      code: 'CAP-04',
      title: '3D Printing & Prototyping',
      outcome: 'Physical scale models, sensor enclosures and tactile XR props.',
      proof: 'CAD-ready mesh prep bridging digital concepts and physical review.',
      detail: 'Pair printed hardware mockups with interactive AR/VR overlays.',
    },
  ] as ModuleCard[],
  languages: [
    { code: 'EN', label: 'English' },
    { code: 'TA', label: 'தமிழ் (Tamil)' },
    { code: 'HI', label: 'हिंदी (Hindi)' },
    { code: '+', label: 'Regional languages on request' },
  ],
  proof: [
    {
      id: 'madurai-ue5',
      sector: 'Real-Time Environment · UE5.6',
      title: 'Madurai 1658 Historical World',
      outcome: 'Culturally accurate large-scale world for real-time exploration.',
      proof: 'Modular architecture, hero PBR assets and custom shaders in UE5.6.',
      detail: 'Balanced real-time lighting ready for interactive deployment.',
      image: '/assets/hero-madurai-pbr.webp',
      imageWidth: 1600,
      imageHeight: 955,
      alt: 'Madurai 1658 real-time PBR sword hilt asset rendered in Unreal Engine 5.6',
      tags: ['UE5.6', 'Modular World', 'PBR'],
      linkLabel: 'Watch video ↗',
      url: 'https://youtu.be/kIIVA94g4rM',
      youtubeId: 'kIIVA94g4rM',
    },
    {
      id: 'pedestrian-safety',
      sector: 'Safety VR · Standalone Quest',
      title: 'Pedestrian Safety VR',
      outcome: 'Repeatable street-crossing drills without live traffic risk.',
      proof: '8 room-scale crossing scenarios tuned for 40-ft physical traversal.',
      detail: 'Readable signage, countdown signals and comfort-checked boundaries.',
      image: '/assets/case-pedestrian-vr.webp',
      imageWidth: 1000,
      imageHeight: 833,
      alt: 'Room-scale VR pedestrian crosswalk with active countdown signal and moving traffic',
      tags: ['Meta Quest', 'Unity', 'Safety'],
      linkLabel: 'Request similar build →',
      url: buildMailto('Scope Inquiry: Pedestrian Safety VR'),
    },
    {
      id: 'chennai-metro',
      sector: 'Transit VR · Multilingual',
      title: 'Chennai Central Metro VR',
      outcome: 'Predictable public-transit rehearsal inside a real landmark.',
      proof: 'Smooth standalone Quest build with authentic station geometry.',
      detail: 'Optimised crowd flow, clear spatial cues and telemetry hooks.',
      image: '/assets/autism-vr-metro.webp',
      imageWidth: 1139,
      imageHeight: 622,
      alt: 'Chennai Central Metro station recreated for standalone VR training',
      tags: ['Transit VR', 'Localised UI', 'Quest'],
      linkLabel: 'Request transit scope →',
      url: buildMailto('Scope Inquiry: Transit & Public Space VR'),
    },
    {
      id: 'driving-sim',
      sector: 'Simulation & Telemetry · PCVR',
      title: 'Urban Driving Simulation',
      outcome: 'Repeatable road-safety testing with live controls and telemetry.',
      proof: '5 km highway route with working mirrors, traffic flow and gauges.',
      detail: 'Spline traffic system, hardware mapping and session logging.',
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
  // Local demo only — explicitly marked freelance production experience
  demoClients: [
    { name: 'NSK', role: 'Freelance production experience', tag: 'Industrial / Engineering' },
    { name: 'Building Documentation', role: 'Freelance production experience', tag: 'Spatial / CAD Capture' },
    { name: 'AK Builders', role: 'Freelance production experience', tag: 'Archviz / Construction' },
    { name: 'Wonders FC', role: 'Freelance production experience', tag: 'Interactive / Sports' },
  ] as DemoClientItem[],
  showreel: {
    youtubeId: 'l_hPLftcF4k',
    url: 'https://youtu.be/l_hPLftcF4k',
    poster: '/assets/showreel-poster.webp',
    posterAlt: 'Volumetric cloud and rocket launch sequence rendered in Unreal Engine',
  },
  process: [
    { num: '01', title: 'Outcome', detail: 'Define the operational, training or visual target first.' },
    { num: '02', title: 'Scope', detail: 'Lock deliverables, languages, hosting mode and timeline.' },
    { num: '03', title: 'Build', detail: 'Ship in clean milestones for Quest, PCVR, Web or IoT.' },
    { num: '04', title: 'Verify', detail: 'Test directly on client hardware and local networks.' },
    { num: '05', title: 'Handover', detail: 'Deliver builds, source files, dashboard logs and docs.' },
  ] as ProcessStep[],
  pilots: [
    {
      index: '01 · Speed Fix',
      title: 'Fix Slow VR or 3D Apps',
      timeline: 'About 1 week',
      audience: 'For apps that lag, freeze, or feel too heavy on headsets.',
      bullets: [
        'We find what is slowing your app down',
        'Clear step-by-step plan to make it smooth and smaller',
        'Optional team support behind the scenes',
      ],
      subject: 'Pilot Scope: Fix Slow VR or 3D App',
    },
    {
      index: '02 · Most Popular',
      title: 'Start with One Training or Live View',
      timeline: '2–4 weeks',
      audience: 'Try one safety drill, AR/VR demo, or live factory view first.',
      bullets: [
        'Available in Tamil, English, Hindi & local languages',
        'Simple dashboard with easy Excel / report downloads',
        'Works offline on your site — your data stays with you',
      ],
      subject: 'Pilot Scope: Training or Live View Pilot',
      featured: true,
    },
    {
      index: '03 · Showcase',
      title: '3D Walkthrough or Interactive Model',
      timeline: '2–3 weeks',
      audience: 'Let buyers or teams explore a building, product, or space.',
      bullets: [
        'We work directly from your existing drawings or files',
        'Runs on laptops, VR headsets, or any web browser',
        'Optional 3D-printed physical model for demos',
      ],
      subject: 'Pilot Scope: 3D Walkthrough or Model',
    },
  ] as PilotItem[],
  faq: [
    {
      question: 'Do you only build VR safety training?',
      answer:
        'No. Safety (EHS) is one strong vertical. PrettyForge Interactive is a wide-range studio covering VR, AR, MR, IoT digital twins, custom AI, camera tracking, games, 3D websites, 3D printing/prototyping, archviz and white-label overflow production.',
    },
    {
      question: 'Can data stay completely on-premise with zero cloud dependency?',
      answer:
        'Yes. Our local dashboard runs on your site network to capture training scores, missed steps, IoT sensor data and camera tracking analytics — keeping all operational data inside client premises with no cloud requirement.',
    },
    {
      question: 'Which languages do you support for workforce localisation?',
      answer:
        'Modules and dashboards support Tamil, English and Hindi out of the box, with additional regional languages added on request for prompts, signage and scoring feedback.',
    },
    {
      question: 'Do you author BIM or Revit models from scratch?',
      answer:
        'No. PrettyForge integrates, cleans and optimises client-provided CAD/BIM datasets into real-time walkthroughs, configurators, digital twins and browser 3D experiences.',
    },
    {
      question: 'How do pilots and quotes work?',
      answer:
        'Every engagement starts with a focused, fixed-scope pilot tailored to your hardware, language tracks, sensors and timeline. Send a short brief to hello@prettyforgeinteractive.com for a custom quote — no retainer required.',
    },
  ] as FaqItem[],
} as const;
