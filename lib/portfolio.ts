// Central public portfolio content. Add only material you have permission to share.
export const profile = {
  name: 'Harit Krishan', initials: 'HK', role: 'Embedded Systems & Robotics Engineer',
  tagline: 'Engineering intelligent systems.', taglineAccent: 'From silicon to software.',
  intro: 'I build intelligent physical products at the intersection of embedded systems, robotics and artificial intelligence — bridging hardware, firmware and real-world applications.',
  email: 'haritkrishan176@gmail.com', // Professional email
  linkedin: 'https://www.linkedin.com/in/harit-krishan', // Full public LinkedIn URL
  github: 'https://github.com/robokrishan', // Full public GitHub URL
  resume: '/documents/Harit_Krishan_CV.pdf', // Set to '/resume.pdf' after adding a public CV
  website: 'https://haritkrishan.com', // Full HTTPS portfolio URL, no trailing slash
  photo: '/images/personal/enhanced-cv-pic.png',
  graduationPhoto: '/images/personal/enhanced-graduation.png',
  engineeringPhoto: '/images/personal/enhanced-engineering-portrait.png',
  inneTeamPhoto: '/images/projects/inne/inne-team.jpg',
  availability: 'Open to embedded systems, firmware, electronics and robotics engineering opportunities', // Optional status, e.g. 'Open to engineering opportunities'
};
export const skills = [
  {id:'chip',title:'Embedded & firmware',description:'Reliable software close to the hardware.',tags:['C / C++','ESP32 / ESP-IDF','STM32','FreeRTOS','UART','I²C','SPI','BLE / Wi-Fi']},
  {id:'robot',title:'Robotics & autonomy',description:'Control, sensing and intelligent physical systems.',tags:['Pixhawk','ArduPilot','QGroundControl','Jetson Orin','Sensor integration','Motion control','Path planning']},
  {id:'brain',title:'AI & computer vision',description:'Models and algorithms for practical problems.',tags:['Python','PyTorch','OpenCV','Object detection','Deep learning','Multi-agent systems']},
  {id:'scope',title:'Hardware & validation',description:'Hands-on debugging from board bring-up to system tests.',tags:['Oscilloscope','Logic analyser','SMD / THT soldering','BGA rework','Test automation','System integration']},
];
export const experience = [
  {period:'Current venture',title:'Co-founder & Technical Lead',organisation:'Entropy Systems',type:'Robotics / R&D',description:'Leading hands-on engineering of an autonomous aerial environmental sampling platform, integrating flight control, embedded firmware, sensors and electromechanical systems.'},
  {period:'2.5 years',title:'Embedded / Software Engineer',organisation:'inne',type:'Medical devices',description:'Worked on embedded software for a handheld medical device, with camera and hardware integration, device communications, debugging and Python-based verification tooling.'},
];
export const education = [
  {degree:'Master of Artificial Intelligence',school:'Monash University',detail:'Awarded with Distinction · 2026'},
  {degree:'BSc Robotics & Intelligent Systems',school:'Jacobs University Bremen (now Constructor University)',detail:'2021'},
];
export type Category = 'Embedded' | 'Robotics' | 'Artificial Intelligence' | 'Hardware';

export type ProjectGalleryGroup = {
  title: string;
  description?: string;
  columns: 1 | 2 | 3;
  aspectRatio?: string;
  images: {
    src: string;
    alt: string;
    caption: string;
  }[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: Category;
  state: string;
  summary: string;
  tags: string[];

  visual:
    | 'drone'
    | 'reader'
    | 'vision'
    | 'planning'
    | 'board'
    | 'network';

  challenge: string;
  approach: string[];
  outcome: string;

  image?: string;
  imageAlt?: string;

  gallery?: {
    src: string;
    alt: string;
    caption: string;
  }[];

  links?: {
    label: string;
    url: string;
  }[];

  galleryGroups?: ProjectGalleryGroup[];
};
export const projects: Project[] = [
  {slug:'environmental-sampling-drone',index:'01',title:'Autonomous Environmental Sampling Drone',subtitle:'Entropy Systems · Robotics R&D',category:'Robotics',state:'In development',visual: 'drone',
image: '/images/projects/drone/enhanced-drone-cover.png',
imageAlt: 'Environmental sampling drone undergoing tethered water testing',summary:'An aerial platform designed to collect environmental samples using integrated flight control, sensing and a custom deployment mechanism.',tags:['ArduPilot','ESP32','Jetson Orin','Sensor integration'],challenge:'Environmental sampling in difficult-to-access locations requires safe flight, precise sensor measurements and a reliable payload mechanism.',approach:['Develop and integrate flight-control and companion-computing subsystems.','Implement embedded control for the electromechanical deployment mechanism, including limit-switch feedback.','Interface distance and environmental sensors and define power and communications architecture.','Iterate through bench testing, subsystem validation and staged system integration.'],outcome:'An ongoing engineering effort with integrated prototypes and subsystem development. Mission readiness is subject to further testing. Client-specific requirements and unpublished implementation details are intentionally omitted.',
gallery: [
  {
    src: '/images/projects/drone/enhanced-drone-prototype.png',
    alt: 'Early environmental sampling drone prototype',
    caption:
      'Prototype development and electromechanical system integration.',
  },
  {
    src: '/images/projects/drone/enhanced-drone-integration.png',
    alt: 'Integrated sampling hardware and flotation system',
    caption:
      'Integration of the sampling payload, protective enclosure and flotation system.',
  },
  {
    src: '/images/projects/drone/enhanced-drone-field-preparation.png',
    alt: 'Preparing the drone for outdoor field testing',
    caption:
      'Hands-on hardware preparation and system configuration for field testing.',
  },
  {
    src: '/images/projects/drone/enhanced-drone-team.png',
    alt: 'Project team alongside the drone prototype',
    caption:
      'Presenting the sampling platform at a Monash University Donor Event.',
  },
  {
    src: '/images/projects/drone/enhanced-drone-showcase.png',
    alt: 'Technical discussion during a prototype demonstration',
    caption:
      'Communicating engineering concepts and demonstrating the robotic platform.',
  },
],},

  {slug:'medical-device-firmware',index:'02',title:'Handheld Medical Device Firmware',subtitle:'inne · Professional engineering',category:'Embedded',state:'Professional experience',visual:'reader',summary:'Embedded software, camera interfacing and verification tooling for a handheld hormone-testing reader.',tags:['C / C++','ESP32','Camera integration','Python'],challenge:'A compact connected medical product needs dependable coordination between embedded hardware, image acquisition, communications and verification tools.',approach:['Develop embedded software and integrate peripheral interfaces.','Work with camera acquisition and device-to-host communications.','Build Python-based tooling to support engineering and QA workflows.','Collaborate across hardware, software and design disciplines to investigate issues and improve integration.'],outcome:'Contributed to the development and verification of a real-world medical device. Proprietary source code, clinical claims and internal product metrics are not published here.',

image: '/images/projects/inne/reader-photograph.png',
imageAlt: 'Commercial inne minilab handheld reader',

galleryGroups: [
  {
    title: 'Hardware development & validation.',
    description:
      'Embedded hardware prototyping, peripheral integration and debugging.',
    columns: 3,
    images: [
      {
        src: '/images/projects/inne/inne-circuit-prototype.png',
        alt: 'Breadboard circuit prototype',
        caption:
          'Component-level circuit prototyping and sensor interfacing during hardware R&D.',
      },
      {
        src: '/images/projects/inne/inne-stm32-integration.png',
        alt: 'STM32 development board and logic analyser',
        caption:
          'STM32-based peripheral integration and signal debugging using logic analyser instrumentation.',
      },
      {
        src: '/images/projects/inne/inne-embedded-development.png',
        alt: 'Experimental embedded hardware development setup',
        caption:
          'Experimental embedded hardware setup for sensor integration and firmware development.',
      },
    ],
  },
  {
    title: 'From engineering to product.',
    description:
      'The commercial hardware and its connected product ecosystem.',
    columns: 2,
    images: [
      {
        src: '/images/projects/inne/inne-reader-strip.webp',
        alt: 'inne minilab reader with testing strip inserted',
        caption:
          'Commercial inne minilab reader with an inserted testing strip.',
      },
      {
        src: '/images/projects/inne/inne-connected-system.webp',
        alt: 'inne reader and companion mobile application',
        caption:
          'The connected product ecosystem comprising the embedded reader and companion mobile application.',
      },
      {
        src: '/images/projects/inne/inne-compact-design.webp',
        alt: 'Compact inne reader held in a hand',
        caption:
          'Compact handheld form factor designed for everyday use.',
      },
      {
        src: '/images/projects/inne/inne-product-components.webp',
        alt: 'inne reader, testing strip and packaging',
        caption:
          'Reader, disposable testing strip and associated product packaging.',
      },
    ],
  },
  {
    title: 'Cross-functional collaboration.',
    description:
      'Working within a multidisciplinary product development team.',
    columns: 1,
    aspectRatio: '1024 / 695',
    images: [
      {
        src: profile.inneTeamPhoto,
        alt: 'The inne team',
        caption:
          'The multidisciplinary team at inne, bringing together engineering, science, design and product development.',
      },
    ],
  },
],

links: [
  {
    label: 'Startbase — inne receives US$10 million in funding',
    url: 'https://www.startbase.com/news/inne-erhaelt-zehn-millionen-us-dollar/',
  },
],

  },
  {slug:'safely-ai',index:'03',title:'Safely AI — Workplace Safety',subtitle:'Monash · Industry experience project',category:'Artificial Intelligence',state:'Academic project',visual:'vision',summary:'An AI-assisted warehouse safety platform connecting visual hazard detection, risk intelligence and event review workflows.',tags:['Computer vision','Roboflow','Node.js','PostgreSQL','Vue'],challenge:'Warehouse safety managers need a practical way to review visual safety events, contextualise risks and turn observations into actionable decisions.',approach:['Collaborate on a team-built system connecting object detection with a web dashboard.','Integrate hazard assessment, risk intelligence and event-review workflows.','Combine image-based evidence with contextual weather information where relevant.','Support iterative product development and stakeholder feedback across multiple releases.'],outcome:'Delivered a team prototype spanning AI-assisted hazard assessment, event management and reporting workflows. This was an academic industry experience project, not a certified safety system.',
    image: '/images/projects/safely-ai/safely-ai-dashboard.png',
imageAlt: 'Safely AI workplace safety monitoring dashboard',

galleryGroups: [
  {
    title: 'System architecture.',
    description:
      'End-to-end integration of computer vision, backend services, data persistence and external data sources.',
    columns: 1,
    aspectRatio: '16 / 9',
    images: [
      {
        src: '/images/projects/safely-ai/safely-ai-architecture.png',
        alt: 'High-level Safely AI system architecture diagram',
        caption:
          'System architecture integrating a Vue 3 frontend, Node.js and TypeScript backend, Roboflow inference API, PostgreSQL database and external weather data.',
      },
    ],
  },
  {
    title: 'Applied AI & hazard detection.',
    description:
      'Computer vision and spatial reasoning applied to workplace hazard identification and risk classification.',
    columns: 2,
    aspectRatio: '16 / 9',
    images: [
      {
        src: '/images/projects/safely-ai/safely-ai-hazard-detection.png',
        alt: 'Annotated forklift and pedestrian proximity detection',
        caption:
          'Computer vision output showing detected objects, bounding-box annotations, confidence scores and proximity-based hazard classification.',
      },
      {
        src: '/images/projects/safely-ai/safely-ai-detection-capabilities.png',
        alt: 'Safely AI hazard detection capabilities and classification methodology',
        caption:
          'Hazard detection capabilities and classification logic, including forklift–pedestrian proximity, PPE non-compliance and other workplace safety risks.',
      },
    ],
  },
  {
    title: 'From detection to actionable intelligence.',
    description:
      'Transforming computer vision outputs into meaningful safety insights, structured event records and decision-support tools.',
    columns: 2,
    aspectRatio: '16 / 9',
    images: [
      {
        src: '/images/projects/safely-ai/safely-ai-risk-intelligence.png',
        alt: 'Risk Intelligence dashboard with hazard analytics and weather data',
        caption:
          'Risk Intelligence dashboard combining historical hazard trends, location-based risk analysis, hazard categories and weather-related operational risks.',
      },
      {
        src: '/images/projects/safely-ai/safely-ai-events.png',
        alt: 'Safely AI Events Register with filtering and review status',
        caption:
          'Centralised event management supporting hazard categorisation, severity classification, filtering and human review workflows.',
      },
      {
        src: '/images/projects/safely-ai/safely-ai-recommendations.png',
        alt: 'Safety control review recommendations dashboard',
        caption:
          'Evidence-based safety recommendations derived from recurring hazard patterns, with supporting events and human review outcomes.',
      },
      {
        src: '/images/projects/safely-ai/safely-ai-incident-report.png',
        alt: 'Incident reporting workflow with approval and audit history',
        caption:
          'Structured WorkSafe incident report preparation, incorporating human approval, document export and an auditable amendment history.',
      },
    ],
  },
],
  },
  {slug:'board-level-rework',index:'04',title:'Board-Level Diagnostics & Rework',subtitle:'Independent engineering practice',category:'Hardware',state:'Hands-on practice',visual:'board',summary:'Practical electronics diagnostics, board-level fault investigation and advanced soldering and rework techniques.',tags:['BGA rework','SMD soldering','Boardview','Diagnostics'],challenge:'Board-level faults require disciplined measurement, component identification and controlled rework rather than simply replacing complete assemblies.',approach:['Inspect circuits and use schematics or boardviews where available.','Investigate power rails, connectivity and suspected component faults.','Perform controlled SMD and BGA rework, including memory-component replacement practice.','Validate repairs and document observed behaviour before and after intervention.'],outcome:'Developing hands-on board repair and diagnostic capabilities through independent projects.',
    image: '/images/projects/rework/rework-cover.png',
imageAlt: 'Laptop motherboard showing NVIDIA GPU, VRAM and power delivery circuitry',

galleryGroups: [
  {
    title: 'Disassembly & board access.',
    description:
      'Systematic disassembly of a high-performance laptop to access the motherboard, graphics subsystem and thermal management components.',
    columns: 2,
    aspectRatio: '4 / 3',
    images: [
      {
        src: '/images/projects/rework/rework-exposed-motherboard.png',
        alt: 'Full laptop internal layout with cooling assembly installed',
        caption:
          'Internal architecture of the ASUS ROG Zephyrus M16, showing the motherboard, heat-pipe cooling system and peripheral connections.',
      },
      {
        src: '/images/projects/rework/rework-heatsink-assembly.png',
        alt: 'Laptop motherboard exposed after removal of the cooling assembly',
        caption:
          'Cooling assembly removed to expose the CPU, GPU, GDDR6 memory devices and associated power delivery circuitry.',
      },
    ],
  },
  {
    title: 'Component-level inspection.',
    description:
      'Detailed investigation of the graphics subsystem, memory devices and surrounding circuitry as part of board-level fault isolation.',
    columns: 2,
    aspectRatio: '3 / 4',
    images: [
      {
        src: '/images/projects/rework/rework-vram-power-delivery.png',
        alt: 'Close-up of GDDR6 memory devices and power delivery components',
        caption:
          'Component-level inspection of the GDDR6 memory packages, power stages, inductors and surrounding passive components.',
      },
      {
        src: '/images/projects/rework/rework-cleaned-board.webp',
        alt: 'Cleaned GPU and CPU packages on the laptop motherboard',
        caption:
          'Processor packages and surrounding circuitry following removal of thermal interface materials, providing access for further inspection and rework.',
      },
    ],
  },
  {
    title: 'Thermal management & servicing.',
    description:
      'Inspection of thermal interfaces and cooling architecture to support reliable hardware operation and controlled reassembly.',
    columns: 2,
    aspectRatio: '4 / 3',
    images: [
      {
        src: '/images/projects/rework/rework-thermal-inspection.png',
        alt: 'CPU, GPU and VRAM thermal interface materials',
        caption:
          'Inspection of existing thermal interface materials across the CPU, GPU, memory devices and voltage regulation circuitry.',
      },
      {
        src: '/images/projects/rework/rework-internal-overview.png',
        alt: 'Close-up of the laptop heat-pipe cooling assembly',
        caption:
          'Detailed view of the shared CPU and GPU cooling architecture, including heat pipes, mounting points and thermal contact regions.',
      },
    ],
  },
],
  },
];
