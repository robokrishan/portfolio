// Central public portfolio content. Add only material you have permission to share.
export const profile = {
  name: 'Harit Krishan', initials: 'HK', role: 'Embedded Systems & Robotics Engineer',
  tagline: 'Engineering intelligent systems.', taglineAccent: 'From silicon to software.',
  intro: 'I build intelligent physical products at the intersection of embedded systems, robotics and artificial intelligence — bridging hardware, firmware and real-world applications.',
  email: '', // Professional email
  linkedin: '', // Full public LinkedIn URL
  github: '', // Full public GitHub URL
  resume: '', // Set to '/resume.pdf' after adding a public CV
  website: '', // Full HTTPS portfolio URL, no trailing slash
  photo: '/images/personal/enhanced-cv-pic.png',
  graduationPhoto: '/images/personal/enhanced-graduation.png',
  engineeringPhoto: '/images/personal/enhanced-engineering-portrait.png',
  availability: '', // Optional status, e.g. 'Open to engineering opportunities'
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

  {slug:'medical-device-firmware',index:'02',title:'Handheld Medical Device Firmware',subtitle:'inne · Professional engineering',category:'Embedded',state:'Professional experience',visual:'reader',summary:'Embedded software, camera interfacing and verification tooling for a handheld hormone-testing reader.',tags:['C / C++','ESP32','Camera integration','Python'],challenge:'A compact connected medical product needs dependable coordination between embedded hardware, image acquisition, communications and verification tools.',approach:['Develop embedded software and integrate peripheral interfaces.','Work with camera acquisition and device-to-host communications.','Build Python-based tooling to support engineering and QA workflows.','Collaborate across hardware, software and design disciplines to investigate issues and improve integration.'],outcome:'Contributed to the development and verification of a real-world medical device. Proprietary source code, clinical claims and internal product metrics are not published here.'},
  {slug:'safely-ai',index:'03',title:'Safely AI — Workplace Safety',subtitle:'Monash · Industry experience project',category:'Artificial Intelligence',state:'Academic project',visual:'vision',summary:'An AI-assisted warehouse safety platform connecting visual hazard detection, risk intelligence and event review workflows.',tags:['Computer vision','Roboflow','Node.js','PostgreSQL','Vue'],challenge:'Warehouse safety managers need a practical way to review visual safety events, contextualise risks and turn observations into actionable decisions.',approach:['Collaborate on a team-built system connecting object detection with a web dashboard.','Integrate hazard assessment, risk intelligence and event-review workflows.','Combine image-based evidence with contextual weather information where relevant.','Support iterative product development and stakeholder feedback across multiple releases.'],outcome:'Delivered a team prototype spanning AI-assisted hazard assessment, event management and reporting workflows. This was an academic industry experience project, not a certified safety system.'},
  {slug:'multi-agent-planning',index:'04',title:'Multi-Agent Path Planning',subtitle:'Monash · Planning & automated reasoning',category:'Artificial Intelligence',state:'Academic project',visual:'planning',summary:'Time-aware path planning for multiple rail agents, with collision avoidance, reservations and replanning under disruptions.',tags:['Python','A*','MAPF','Reservation tables'],challenge:'Multiple agents must share a constrained rail network while respecting movement conflicts, deadlines and unexpected malfunctions.',approach:['Implement A* for single-agent route planning.','Extend search into the time dimension with a reservation table for conflict avoidance.','Prioritise agents using deadline slack to improve scheduling.','Explore replanning when agents encounter unexpected malfunctions.'],outcome:'Implemented and evaluated planning algorithms on simulated rail scenarios, with deadline and collision constraints. Performance varied across scenario difficulty.'},
  {slug:'board-level-rework',index:'05',title:'Board-Level Diagnostics & Rework',subtitle:'Independent engineering practice',category:'Hardware',state:'Hands-on practice',visual:'board',summary:'Practical electronics diagnostics, board-level fault investigation and advanced soldering and rework techniques.',tags:['BGA rework','SMD soldering','Boardview','Diagnostics'],challenge:'Board-level faults require disciplined measurement, component identification and controlled rework rather than simply replacing complete assemblies.',approach:['Inspect circuits and use schematics or boardviews where available.','Investigate power rails, connectivity and suspected component faults.','Perform controlled SMD and BGA rework, including memory-component replacement practice.','Validate repairs and document observed behaviour before and after intervention.'],outcome:'Developing hands-on board repair and diagnostic capabilities through independent projects.'},
  {slug:'multi-agent-learning',index:'06',title:'Multi-Agent Reinforcement Learning',subtitle:'Monash · Multi-agent systems',category:'Artificial Intelligence',state:'Academic project',visual:'network',summary:'Exploring how autonomous agents learn behaviour and make decisions within shared simulated environments.',tags:['Python','Q-learning','GridWorld','Simulation'],challenge:'Autonomous agents operating in shared environments must learn behaviours from experience while adapting to interactions with other agents.',approach:['Implement Q-learning in a grid-based simulation.','Evaluate agent behaviour over a range of scenarios.','Visualise simulation trajectories and learned behaviour to support analysis.'],outcome:'Built an academic simulation and evaluation workflow to investigate multi-agent learning and collective behaviour.'},
];
