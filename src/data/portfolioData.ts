export type ProfilePlatformId =
  | 'github'
  | 'linkedin'
  | 'leetcode'
  | 'hackerrank'
  | 'email';

export type NavSectionId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'certifications'
  | 'events'
  | 'achievements'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  number: string;
  label: string;
  href: string;
}

export interface SocialProfileItem {
  id: ProfilePlatformId;
  label: string;
  handle: string;
  href: string;
  tooltip: string;
  external?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  focus: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export type ProjectLogoKey =
  | 'nexusflow'
  | 'wardenx'
  | 'vission'
  | 'techfix'
  | 'airmouse'
  | 'telemetry'
  | 'pehi'
  | 'webchat'
  | 'qrmenu'
  | 'grocery';

export interface ProjectItem {
  id: string;
  number: string;
  logoKey: ProjectLogoKey;
  badge: string;
  title: string;
  tagline: string;
  shortSummary: string;
  timeline: string;
  role: string;
  association: string;
  overview: string;
  keyFeatures: string[];
  techStack: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrl: string;
}

export interface SkillTechItem {
  id: string;
  name: string;
}

export interface SkillCategoryGroup {
  id: string;
  number: string;
  title: string;
  items: SkillTechItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: 'ACTIVE' | 'COMPLETED';
  highlights: string[];
  coursework: string[];
}

export type CertificationCategory =
  | 'All'
  | 'Cybersecurity'
  | 'AI / ML'
  | 'Development'
  | 'Programs';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificationCategory, 'All'>;
  issued: string;
  credentialId: string;
  summary: string;
  skills: string[];
  accentColor: string;
  verifyUrl: string;
  imageUrl?: string;
  pdfUrl?: string;
}

export interface EventFeatureItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  organization: string;
  year: string;
  type: 'Competition' | 'Hackathon' | 'Cybersecurity';
  role: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  imageAlt: string;
}

export interface EventMarqueeCard {
  id: string;
  label: string;
  detail: string;
  year: string;
  tag: string;
}

/**
 * Modular, data-driven source of truth for Aryan Marghade's portfolio.
 */
export const PROFILE = {
  brand: 'aryan.sh',
  name: 'ARYAN MARGHADE',
  displayName: 'Aryan Marghade',
  splashStatus: 'SYSTEM ONLINE • OPEN FOR OPPORTUNITIES',
  splashSubtitle:
    'Driven by curiosity—engineering scalable web apps, practical security tools, and connected hardware from scratch.',
  splashRoles: [
    'Full-Stack Web Apps',
    'Cybersecurity Tools',
    'AI Workflows',
    'Hardware Tinkering',
  ],
  heroSubtitle: 'COMPUTER SCIENCE STUDENT / FULL-STACK & AI ENGINEER',
  heroTagline:
    'Curious builder who loves learning new technologies, crafting full-stack web applications, and building practical cybersecurity tools.',
  roleSubtitle:
    'B.Tech CSE (2025–2029) · Symbiosis Institute of Technology, Nagpur',
  location: 'Nagpur, Maharashtra, India',
  email: 'aryanmarghade@gmail.com',
  portrait: '/assets/aistudio/image_d2b0c661.png',
  portraitAlt:
    'Professional studio headshot of Aryan Marghade, Computer Science student and Full-Stack & AI Engineer',
  githubUrl: 'https://github.com/aryanmarghade',
  linkedinUrl: 'https://linkedin.com/in/aryan-marghade',
  leetcodeUrl: 'https://leetcode.com/u/Aryan-Marghade',
  hackerrankUrl: 'https://www.hackerrank.com/profile/aryanmarghadesit',
  aboutParagraphs: [
    'I am a 2nd-year B.Tech Computer Science Engineering student at Symbiosis Institute of Technology, Nagpur (2025–2029), driven by building inspectable, end-to-end systems that bridge software architecture and physical hardware. Rather than stopping at surface demos, I focus on scalable full-stack web applications, deterministic PostgreSQL schemas, and local-first AI pipelines powered by on-device models.',
    'Beyond web engineering, I actively practice Data Structures & Algorithms for competitive programming, engineer cross-platform cybersecurity & EDR tooling in Python, and prototype wireless embedded hardware on ESP32 microcontrollers—connecting sensors, I2C buses, Bluetooth HID firmware, and real-time telemetry dashboards.',
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', number: '01', label: 'About', href: '#about' },
  { id: 'experience', number: '02', label: 'Experience', href: '#experience' },
  { id: 'projects', number: '03', label: 'Projects', href: '#projects' },
  { id: 'skills', number: '04', label: 'Skills', href: '#skills' },
  { id: 'certifications', number: '05', label: 'Certifications', href: '#certifications' },
  { id: 'events', number: '06', label: 'Events', href: '#events' },
  { id: 'achievements', number: '07', label: 'Achievements', href: '#achievements' },
  { id: 'contact', number: '08', label: 'Contact', href: '#contact' },
];

export const SOCIAL_PROFILES: SocialProfileItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'aryanmarghade',
    href: PROFILE.githubUrl,
    tooltip: 'GitHub · @aryanmarghade',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'aryan-marghade',
    href: PROFILE.linkedinUrl,
    tooltip: 'LinkedIn · in/aryan-marghade',
    external: true,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'Aryan-Marghade',
    href: PROFILE.leetcodeUrl,
    tooltip: 'LeetCode · u/Aryan-Marghade',
    external: true,
  },
  {
    id: 'hackerrank',
    label: 'HackerRank',
    handle: 'aryanmarghadesit',
    href: PROFILE.hackerrankUrl,
    tooltip: 'HackerRank · aryanmarghadesit',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    tooltip: `Email · ${PROFILE.email}`,
    external: false,
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'independent-systems-builder',
    period: '2025 — PRESENT',
    role: 'Full-Stack, AI & Security Systems Builder',
    organization: 'Independent Engineering · SIT Nagpur',
    focus: 'Production Prototypes & Open Source',
    summary:
      'Architecting and shipping end-to-end software and hardware builds spanning local-first AI DAG engines, desktop EDR telemetry, PostgreSQL academic analytics, and ESP32 BLE firmware.',
    highlights: [
      'Designed topological FastAPI workflow runners with private Ollama model pipelines (NexusFlow).',
      'Built cross-platform Python endpoint security tooling combining YARA signatures, Scapy packet inspection, and Watchdog canary monitors (WardenX).',
      'Delivered multi-role PostgreSQL web platforms with transactional inventory and RBAC boundaries.',
    ],
    tags: ['FastAPI', 'Next.js', 'PostgreSQL', 'Python', 'Ollama', 'ESP32'],
  },
  {
    id: 'mckinsey-forward-track',
    period: '2025 — 2026',
    role: 'Selected Learner — Digital Execution & Problem Solving',
    organization: 'McKinsey Forward Program',
    focus: 'Structured Analysis & Technical Leadership',
    summary:
      'Completed McKinsey’s cohort-based curriculum focused on breaking down complex technical systems, crisp executive communication, and disciplined iterative delivery under tight deadlines.',
    highlights: [
      'Applied structured hypothesis trees to scope hackathon architectures rapidly.',
      'Practiced stakeholder-ready technical storytelling across engineering and product tracks.',
    ],
    tags: ['Structured Problem Solving', 'Systems Thinking', 'Execution'],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'wardenx',
    number: '01',
    logoKey: 'wardenx',
    badge: 'SECURITY',
    title: 'WardenX',
    tagline: 'Cross-Platform Endpoint Detection & Response',
    shortSummary:
      'Desktop EDR uniting YARA signature scanning, Scapy network telemetry, Watchdog canary traps, and entropy heuristics.',
    timeline: '2026 · Security Build',
    role: 'Security & Systems Engineer',
    association: 'Cybersecurity Research Project',
    overview:
      'WardenX is a cross-platform Python Endpoint Detection & Response desktop suite engineered to catch both known malware signatures and behavioral ransomware encryption attempts. It combines Watchdog real-time filesystem monitoring, Shannon entropy scoring, YARA rulesets, and Scapy packet telemetry inside a responsive CustomTkinter security console.',
    keyFeatures: [
      'Real-time Watchdog filesystem hooks protecting decoy canary files against rapid ransomware encryption.',
      'Static YARA rule evaluation paired with Shannon entropy anomaly thresholds to catch packed payloads.',
      'Scapy-powered network packet inspection and local proxy monitoring for suspicious outbound traffic.',
      'Built-in controlled attack simulation suite to validate every alert path repeatably.',
    ],
    techStack: ['Python', 'YARA', 'CustomTkinter', 'Scapy', 'Watchdog', 'HTTP/S Proxy'],
    image: '/src/assets/images/project_wardenx_security_1796487600492.jpg',
    imageAlt:
      'WardenX endpoint security architecture showing threat detection shield and telemetry waveforms',
    githubUrl: 'https://github.com/aryanmarghade/phishguard-proxy',
  },
  {
    id: 'vission-academy',
    number: '02',
    logoKey: 'vission',
    badge: 'FULL-STACK · AI',
    title: 'Vission Academy',
    tagline: 'Academic Analytics & Placement Management Platform',
    shortSummary:
      'Full-stack Next.js, TypeScript, PostgreSQL & Ollama platform with 4-role RBAC, Chart.js at-risk analytics, PDF marksheets, and Playwright E2E tests.',
    timeline: '2026 · Campus Systems',
    role: 'Full-Stack & Database Engineer',
    association: 'Academic Analytics Initiative',
    overview:
      'Vission Academy is a full-stack academic analytics and placement management platform built with Next.js, TypeScript, PostgreSQL, and local Ollama LLMs. It provides isolated role-based workspaces for Admins, Teachers, Students, and Placement Officers, combining deterministic SGPA/CGPA and backlog tracking with interactive Chart.js at-risk student analytics, automated PDF marksheet generation, and end-to-end Playwright testing.',
    keyFeatures: [
      'Role-based access control (RBAC) isolating Admin, Teacher, Student, and Placement Officer workflows.',
      'Automated SGPA/CGPA calculation, semester backlog tracking, and placement eligibility pipelines in PostgreSQL.',
      'Interactive Chart.js analytics dashboards surfacing attendance drops and at-risk student cohorts early.',
      'Automated PDF marksheet generation paired with local Ollama LLM advisories and end-to-end Playwright test coverage.',
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Ollama LLMs',
      'Chart.js',
      'Playwright',
      'RBAC',
      'PDF Generation',
    ],
    image: '/src/assets/images/project_vission_ai_1796487596936.jpg',
    imageAlt:
      'Vission Academy academic analytics and placement management platform displaying SGPA Chart.js insights',
    githubUrl: 'https://github.com/aryanmarghade/student',
  },
  {
    id: 'techfix',
    number: '03',
    logoKey: 'techfix',
    badge: 'FULL-STACK · AI',
    title: 'TechFix',
    tagline: 'PC Hardware E-Commerce & Doorstep Repair Platform',
    shortSummary:
      'End-to-end PC hardware commerce & repair platform with Custom PC Builder compatibility checks, TF-REP ticketing, GST PDF invoices, and Ollama AI.',
    timeline: '2026 · Commerce Build',
    role: 'Full-Stack & Local AI Developer',
    association: 'Independent Web Platform',
    overview:
      'TechFix is an end-to-end PC hardware e-commerce and doorstep repair platform combining a compatibility-checked Custom PC Builder with structured service ticketing (TF-REP-YYYY-XXXX) and diagnostic estimate approvals. Backed by atomic PostgreSQL inventory transactions, it generates GST-compliant PDF tax invoices, equips operators with a CSV bulk import/export admin dashboard, and embeds a PostgreSQL-grounded local AI assistant powered by Ollama.',
    keyFeatures: [
      'Custom PC Builder validating component socket, chipset, PSU wattage, and form-factor hardware compatibility.',
      'Doorstep repair ticketing workflow (TF-REP-YYYY-XXXX) with transparent diagnostic estimate approvals.',
      'Atomic PostgreSQL inventory transactions paired with automated GST-compliant PDF tax invoice generation.',
      'Admin operations dashboard featuring CSV bulk import/export and a PostgreSQL-grounded Ollama local AI assistant.',
    ],
    techStack: [
      'PostgreSQL',
      'Ollama AI',
      'Custom PC Builder',
      'GST PDF Invoices',
      'CSV Bulk I/O',
      'Node.js',
    ],
    image: '/src/assets/images/project_techfix_commerce_1796488614779.jpg',
    imageAlt:
      'TechFix PC hardware e-commerce storefront and doorstep repair diagnostic platform',
    githubUrl: 'https://github.com/aryanmarghade/TechFix',
  },
  {
    id: 'ble-air-mouse',
    number: '04',
    logoKey: 'airmouse',
    badge: 'HARDWARE',
    title: 'BLE Air Mouse',
    tagline: 'Custom ESP32 Hardware Prototype',
    shortSummary:
      'Wireless Bluetooth HID air mouse pairing MPU6050 IMU smoothing with a CD4026BE-driven 7-segment display readout.',
    timeline: '2025 · Hardware Prototype',
    role: 'Embedded Firmware & Circuit Designer',
    association: 'SIT Nagpur Hardware Lab',
    overview:
      'Built from bare breadboard wiring to custom C++ firmware on an ESP32, this BLE Air Mouse translates wrist tilt and angular velocity from an MPU6050 6-axis IMU into smooth native Bluetooth HID cursor movement—complete with physical sensitivity mode switching displayed on a CD4026BE-driven 7-segment LED counter.',
    keyFeatures: [
      'Native ESP32 BLE HID profile pairing seamlessly with laptops and tablets without a USB dongle.',
      'Startup gyroscope bias calibration, dead-zone filtering, and exponential motion smoothing.',
      'Hardware CD4026BE decade counter interfacing driving a live 7-segment DPI/mode indicator.',
      'Tactile left/right click triggers with software debouncing for reliable single-hand control.',
    ],
    techStack: ['ESP32', 'MPU6050', 'CD4026BE', '7-Segment Display', 'C++', 'BLE HID', 'I2C'],
    image: '/src/assets/images/project_esp32_iot_mouse_1796488616848.jpg',
    imageAlt:
      'Custom ESP32 BLE Air Mouse hardware prototype with MPU6050 gyroscope and 7-segment LED display',
    githubUrl: 'https://github.com/aryanmarghade',
  },
  {
    id: 'esp32-iot-telemetry',
    number: '05',
    logoKey: 'telemetry',
    badge: 'HARDWARE',
    title: 'ESP32 IoT Telemetry System',
    tagline: 'Real-Time Environmental & Motion Monitor',
    shortSummary:
      'Dual-sensor ESP32 node streaming calibrated DHT11 environmental readings and MPU6050 motion metrics to ThingSpeak.',
    timeline: '2025 · IoT Systems',
    role: 'Embedded IoT Engineer',
    association: 'SIT Nagpur IoT Lab',
    overview:
      'An always-on microcontroller telemetry node engineered to monitor room climate and structural vibration simultaneously. The ESP32 polls a DHT11 temperature/humidity sensor alongside an I2C MPU6050 accelerometer, applies rolling outlier rejection in C++, and publishes timestamped field updates to ThingSpeak cloud dashboards.',
    keyFeatures: [
      'Concurrent DHT11 environmental sensing and MPU6050 3-axis acceleration monitoring on ESP32.',
      'Non-blocking firmware scheduler handling Wi-Fi reconnection and sensor retries gracefully.',
      'Real-time ThingSpeak HTTP telemetry pipeline charting temperature, humidity, and motion spikes.',
      'Serial diagnostic telemetry mode for rapid bench calibration and fault isolation.',
    ],
    techStack: ['ESP32', 'DHT11', 'MPU6050', 'ThingSpeak', 'C++', 'Arduino IDE', 'Wi-Fi HTTP'],
    image: '/src/assets/images/project_esp32_telemetry_1796533794136.jpg',
    imageAlt:
      'ESP32 microcontroller wired to blue DHT11 temperature sensor and MPU6050 motion module for cloud telemetry',
    githubUrl: 'https://github.com/aryanmarghade',
  },
  {
    id: 'pehi-feedback-platform',
    number: '06',
    logoKey: 'pehi',
    badge: 'LIVE · FULL-STACK',
    title: 'PEHI Feedback & Admin Platform',
    tagline: 'Dual-App Feedback Portal & AI Admin Dashboard',
    shortSummary:
      'Dual-app user feedback portal and admin dashboard powered by React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Firebase, and Gemini AI.',
    timeline: '2026 · Deployed Web Platform',
    role: 'Full-Stack & AI Frontend Engineer',
    association: 'E-Cell / PEHI Initiative',
    overview:
      'PEHI Feedback & Admin Platform features a clean dual-app architecture separating a fast public user feedback portal from a dedicated admin management dashboard. Engineered with React 19, TypeScript, Vite, Tailwind CSS v4, and fluid Motion animations, it connects Firebase cloud persistence with Gemini AI integration to analyze submissions and streamline institutional decision-making.',
    keyFeatures: [
      'Dual-app architecture separating the participant-facing feedback portal from the admin management dashboard.',
      'Modern React 19 + TypeScript + Vite frontend styled with Tailwind CSS v4 and crisp Motion micro-interactions.',
      'Real-time Firebase backend powering structured feedback capture, status tracking, and admin moderation.',
      'Gemini AI integration assisting administrators with automated sentiment insights and submission summaries.',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS v4',
      'Motion',
      'Firebase',
      'Gemini AI',
    ],
    image: '/src/assets/images/project_pehi_feedback_1796918070757.jpg',
    imageAlt:
      'PEHI Feedback & Admin Platform dual-app architecture showing user feedback portal and Gemini AI analytics dashboard',
    liveUrl: 'https://pehi-feedback.vercel.app/',
    githubUrl: 'https://github.com/aryanmarghade/ecell',
  },
  {
    id: 'webchat',
    number: '07',
    logoKey: 'webchat',
    badge: 'REAL-TIME',
    title: 'WebChat',
    tagline: 'Low-Latency Native WebSocket Messaging App',
    shortSummary:
      'Lightweight real-time web chat with a decoupled frontend and Node.js + Express backend using native WebSockets (ws) for instant bidirectional messaging.',
    timeline: '2026 · Real-Time Systems',
    role: 'Full-Stack Systems Developer',
    association: 'Independent Networking Build',
    overview:
      'WebChat is a lightweight, low-latency real-time web chat application architected with a cleanly decoupled frontend client and a Node.js + Express backend powered by native WebSockets (ws). By avoiding heavy abstraction overhead, it delivers instant bidirectional client-server messaging, responsive connection lifecycle handling, and minimal payload latency.',
    keyFeatures: [
      'Decoupled frontend and Node.js + Express server architecture for clean scaling and separation of concerns.',
      'Native WebSockets (ws) transport enabling instant bidirectional client-server message broadcast.',
      'Low-latency connection management with live presence updates and graceful disconnect cleanup.',
      'Minimalist, fast-loading chat UI engineered for zero-bloat real-time communication.',
    ],
    techStack: ['WebSockets (ws)', 'Node.js', 'Express', 'JavaScript', 'Decoupled Frontend'],
    image: '/src/assets/images/project_webchat_realtime_1796918069847.jpg',
    imageAlt:
      'WebChat low-latency real-time messaging interface connected via native WebSockets to a Node.js backend',
    githubUrl: 'https://github.com/aryanmarghade/webchat',
  },
  {
    id: 'restaurant-qr-menu',
    number: '08',
    logoKey: 'qrmenu',
    badge: 'WEB APP',
    title: 'Restaurant QR Digital Menu System',
    tagline: 'Contactless Mobile-First QR Menu Experience',
    shortSummary:
      'Lightweight, responsive, contactless digital menu web app in HTML, CSS, and JavaScript for instant QR code browsing on mobile devices.',
    timeline: '2025 · Web Utility',
    role: 'Frontend Web Developer',
    association: 'Hospitality Web Solution',
    overview:
      'Restaurant QR Digital Menu System is a lightweight, responsive, contactless digital menu web application built with pure HTML, CSS, and JavaScript. Designed specifically for diners scanning table QR codes on mobile devices, it loads instantly without app installs and organizes dishes into clean, fast-filtering categories.',
    keyFeatures: [
      'Instant QR-code-to-menu workflow requiring zero mobile app downloads for restaurant guests.',
      'Categorized menu navigation optimized for thumb-friendly scrolling and quick item discovery.',
      'Zero-dependency HTML, CSS, and JavaScript footprint ensuring rapid loading on cellular networks.',
      'Clean, responsive layout scaling seamlessly across mobile phones and tablet displays.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'QR Code UX', 'Responsive UI'],
    image: '/src/assets/images/project_qr_menu_1796918069885.jpg',
    imageAlt:
      'Restaurant QR Digital Menu System showing contactless mobile menu categories and table QR scanning',
    githubUrl: 'https://github.com/aryanmarghade/restaurant-menu-card-qr-system',
  },
  {
    id: 'grocery-website',
    number: '09',
    logoKey: 'grocery',
    badge: 'E-COMMERCE',
    title: 'Grocery Website',
    tagline: 'TypeScript Online Grocery Storefront & Cart',
    shortSummary:
      'TypeScript-powered online grocery storefront featuring product category browsing, interactive cart management, and a clean, responsive checkout.',
    timeline: '2025 · Frontend E-Commerce',
    role: 'Frontend TypeScript Developer',
    association: 'Independent E-Commerce Build',
    overview:
      'Grocery Website is a TypeScript-powered online grocery storefront engineered for fast everyday shopping. Customers browse fresh produce and pantry categories, add or adjust quantities via interactive cart management with live subtotal calculations, and complete orders through a clean, responsive checkout experience.',
    keyFeatures: [
      'Strongly typed TypeScript product catalog supporting intuitive category browsing and item discovery.',
      'Interactive shopping cart management with real-time quantity controls, item removal, and subtotal updates.',
      'Clean, responsive checkout experience structured for clarity on both desktop and mobile viewports.',
      'Modular frontend architecture keeping catalog state, cart logic, and UI rendering cleanly separated.',
    ],
    techStack: ['TypeScript', 'E-Commerce', 'Cart Management', 'Responsive UI', 'Checkout Flow'],
    image: '/src/assets/images/project_grocery_storefront_1796918070215.jpg',
    imageAlt:
      'Grocery Website TypeScript online storefront featuring categorized produce browsing and interactive cart checkout',
    githubUrl: 'https://github.com/aryanmarghade/grocery-website',
  },
];

export const skillsData: SkillCategoryGroup[] = [
  {
    id: 'programming-languages',
    number: '01',
    title: 'PROGRAMMING LANGUAGES',
    items: [
      { id: 'python', name: 'Python' },
      { id: 'c', name: 'C' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'sql', name: 'SQL' },
      { id: 'html5', name: 'HTML5' },
      { id: 'css3', name: 'CSS3' },
    ],
  },
  {
    id: 'frontend-fullstack',
    number: '02',
    title: 'FRONTEND & FULL STACK',
    items: [
      { id: 'react', name: 'React' },
      { id: 'nextjs', name: 'Next.js' },
      { id: 'fastapi', name: 'FastAPI' },
      { id: 'nodejs', name: 'Node.js' },
    ],
  },
  {
    id: 'backend-databases',
    number: '03',
    title: 'BACKEND & DATABASES',
    items: [
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'mysql', name: 'MySQL' },
      { id: 'sqlite', name: 'SQLite' },
    ],
  },
  {
    id: 'tools-devops',
    number: '04',
    title: 'TOOLS & DEVOPS',
    items: [
      { id: 'docker', name: 'Docker' },
      { id: 'git', name: 'Git' },
      { id: 'github', name: 'GitHub' },
      { id: 'linux', name: 'Linux (EndeavourOS/Kali)' },
      { id: 'vscode', name: 'VS Code' },
      { id: 'playwright', name: 'Playwright' },
    ],
  },
  {
    id: 'hardware-iot',
    number: '05',
    title: 'HARDWARE & IOT',
    items: [
      { id: 'esp32', name: 'ESP32' },
      { id: 'arduino', name: 'Arduino IDE' },
    ],
  },
  {
    id: 'ai-automation',
    number: '06',
    title: 'AI & AUTOMATION',
    items: [
      { id: 'n8n', name: 'n8n' },
      { id: 'ollama', name: 'Ollama' },
      { id: 'gemini', name: 'Gemini' },
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'sit-nagpur-btech',
    degree: 'B.Tech — Computer Science Engineering',
    institution: 'Symbiosis Institute of Technology, Nagpur',
    location: 'Nagpur, Maharashtra, India',
    period: '2025 – 2029',
    status: 'ACTIVE',
    highlights: [
      '2nd-Year Undergraduate focusing on Full-Stack Systems, Database Engineering, Cybersecurity, and Embedded IoT.',
      'Active national hackathon competitor and campus hardware/software prototyper.',
    ],
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Computer Organization & Embedded Systems',
      'Operating Systems & Networking',
      'Object-Oriented Engineering',
    ],
  },
];

export const CERTIFICATION_FILTERS: CertificationCategory[] = [
  'All',
  'Cybersecurity',
  'AI / ML',
  'Development',
  'Programs',
];

export const certificationsData: CertificationItem[] = [
  {
    id: 'cyberverse-3-iit-bombay',
    title: 'CYBERVERSE 3.0 — Cyber Security Workshop',
    issuer: 'Techfest, IIT Bombay · Craw Cyber Security',
    category: 'Cybersecurity',
    issued: 'December 2026',
    credentialId: 'CERT-20261219-90E86641',
    summary:
      'Attended the CYBERVERSE 3.0 Cyber Security Workshop held on 17th December 2026 at Techfest, IIT Bombay, in association with Craw Cyber Security (partners: EC-Council, Red Hat, Cisco, OffSec, CertNexus, CompTIA).',
    skills: ['Cyber Security', 'Techfest IIT Bombay', 'Craw Security', 'OffSec & EC-Council'],
    accentColor: '#38bdf8',
    verifyUrl: '/assets/aistudio/cert-20261219-90e86641_e6839903.pdf',
    imageUrl: '/assets/aistudio/cert-20261219-90e86641-preview.png',
    pdfUrl: '/assets/aistudio/cert-20261219-90e86641_e6839903.pdf',
  },
  {
    id: 'cs50-cybersecurity',
    title: "CS50's Introduction to Cybersecurity",
    issuer: 'HarvardX · Harvard University',
    category: 'Cybersecurity',
    issued: '2026',
    credentialId: 'HARVARDX-CS50CYB-2026',
    summary:
      'Covered threat modeling, cryptographic hashing, authentication defenses, network attacks, and defensive software engineering principles.',
    skills: ['Threat Modeling', 'Cryptography', 'Network Defense', 'Auth Security'],
    accentColor: '#38bdf8',
    verifyUrl: 'https://cs50.harvard.edu/cybersecurity/',
  },
  {
    id: 'mckinsey-forward',
    title: 'McKinsey Forward Program',
    issuer: 'McKinsey & Company',
    category: 'Programs',
    issued: '2025 – 2026',
    credentialId: 'MCKINSEY-FWD-2026',
    summary:
      'Selected global cohort learner mastering structured problem solving, adaptable communication, and high-velocity digital execution.',
    skills: ['Structured Problem Solving', 'Communication', 'Digital Execution'],
    accentColor: '#22d3ee',
    verifyUrl: 'https://www.mckinsey.com/forward/overview',
  },
  {
    id: 'claude-code-action',
    title: 'Claude Code in Action',
    issuer: 'Anthropic Academy',
    category: 'Development',
    issued: '2026',
    credentialId: 'ANTHROPIC-CCIA-2026',
    summary:
      'Hands-on agentic developer workflow engineering covering codebase navigation, automated test verification, MCP tooling, and safe iteration.',
    skills: ['Agentic Workflows', 'CLI Automation', 'Test-Driven Iteration', 'MCP'],
    accentColor: '#38bdf8',
    verifyUrl: 'https://anthropic.skilljar.com/',
  },
  {
    id: 'ibm-skillsbuild-ai',
    title: 'IBM SkillsBuild AI',
    issuer: 'IBM SkillsBuild',
    category: 'AI / ML',
    issued: '2025',
    credentialId: 'IBM-SB-AI-2025',
    summary:
      'Foundational and applied artificial intelligence track spanning machine learning pipelines, NLP architectures, and responsible AI evaluation.',
    skills: ['Applied AI', 'Machine Learning', 'NLP Fundamentals', 'AI Ethics'],
    accentColor: '#60a5fa',
    verifyUrl: 'https://skillsbuild.org/',
  },
];

export const eventsData: EventFeatureItem[] = [
  {
    id: 'cognizance-2026',
    number: '01',
    title: 'Cognizance 2026 — IIT Roorkee',
    subtitle: 'International Coding Challenge & Workshops',
    organization: 'Indian Institute of Technology Roorkee',
    year: '2026',
    type: 'Competition',
    role: 'Competitor · International Coding Challenge & INNOVWAVE',
    description:
      'Competed at IIT Roorkee’s flagship annual technical festival across timed algorithmic challenges in the International Coding Challenge, hands-on systems workshops, and live rapid prototyping in INNOVWAVE.',
    highlights: [
      'Tackled timed multi-stage competitive programming rounds against national finalists.',
      'Participated in intensive systems engineering & hardware/software workshops.',
    ],
    tags: ['IIT Roorkee', 'Algorithms', 'INNOVWAVE', 'Workshops'],
    image: '/src/assets/images/event_iit_roorkee_1796533793111.jpg',
    imageAlt:
      'Engineering auditorium during Cognizance 2026 national coding competition at IIT Roorkee',
  },
  {
    id: 'adobe-university-hackathon',
    number: '02',
    title: 'Adobe University Hackathon',
    subtitle: 'Applied Product & Systems Sprint',
    organization: 'Adobe India',
    year: '2026',
    type: 'Hackathon',
    role: 'Hackathon Builder & Architect',
    description:
      'Engineered an end-to-end software prototype under tight university hackathon constraints, prioritizing clean system boundaries, fast response times, and verifiable live demonstrations.',
    highlights: [
      'Scoped, architected, and shipped a working full-stack build within sprint deadlines.',
      'Focused on crisp UX polish and resilient API error handling under demo load.',
    ],
    tags: ['Adobe India', 'Full-Stack Sprint', 'System Design'],
    image: '/src/assets/images/project_nexusflow_studio_1796487598759.jpg',
    imageAlt:
      'High-craft software architecture interface representing the Adobe University Hackathon build',
  },
  {
    id: 'tcs-codevita-s14',
    number: '03',
    title: 'TCS CodeVita Season 14',
    subtitle: 'Global Competitive Programming Contest',
    organization: 'Tata Consultancy Services',
    year: '2025 – 2026',
    type: 'Competition',
    role: 'Global Contest Participant',
    description:
      'Competed in one of the world’s largest competitive coding contests, solving algorithmic optimization, graph traversal, and edge-case-heavy challenges under strict time and memory budgets.',
    highlights: [
      'Applied dynamic programming, graph theory, and tight complexity analysis.',
      'Validated edge-case correctness across stress-tested custom inputs.',
    ],
    tags: ['DSA', 'Competitive Coding', 'Complexity Analysis'],
    image: '/src/assets/images/project_vission_ai_1796487596936.jpg',
    imageAlt:
      'Analytical code performance metrics visualizing TCS CodeVita algorithmic problem solving',
  },
  {
    id: 'ai-for-bharat-hackathon',
    number: '04',
    title: 'AI for Bharat Hackathon',
    subtitle: 'National Applied AI Engineering Track',
    organization: 'AI for Bharat · National Hackathon',
    year: '2026',
    type: 'Hackathon',
    role: 'AI Systems Engineer',
    description:
      'Built practical, high-impact AI tooling aimed at real-world Indian institutional and developer workflows—combining structured database grounding with low-latency inference pipelines.',
    highlights: [
      'Designed grounded retrieval workflows eliminating hallucinated numeric reporting.',
      'Optimized prompt pipelines for cost-effective and local-first deployment.',
    ],
    tags: ['Applied AI', 'Grounded Pipelines', 'National Track'],
    image: '/src/assets/images/project_techfix_commerce_1796488614779.jpg',
    imageAlt:
      'Applied AI systems engineering bench representing the AI for Bharat Hackathon',
  },
  {
    id: 'suraksha-cyber-hackathon',
    number: '05',
    title: 'SuRaksha Cyber Hackathon 2.0',
    subtitle: 'Defensive Cybersecurity & Threat Detection Sprint',
    organization: 'SuRaksha Cyber Security Initiative',
    year: '2026',
    type: 'Cybersecurity',
    role: 'Security Tooling Engineer',
    description:
      'Developed endpoint and network defense mechanisms targeting phishing proxies, high-entropy malware payloads, and rapid anomaly triage under simulated adversarial scenarios.',
    highlights: [
      'Combined YARA signature matching with behavioral entropy & canary detection.',
      'Stress-tested detection logic against controlled attack simulations.',
    ],
    tags: ['Cybersecurity', 'EDR', 'Threat Detection', 'YARA'],
    image: '/src/assets/images/event_cyber_hackathon_1796533793664.jpg',
    imageAlt:
      'Cybersecurity defense workstation displaying network packet graphs during SuRaksha Cyber Hackathon 2.0',
  },
];

export const eventMarqueeItems: EventMarqueeCard[] = [
  {
    id: 'mq-icc',
    label: 'IIT Roorkee · ICC',
    detail: 'International Coding Challenge',
    year: '2026',
    tag: 'Algorithms',
  },
  {
    id: 'mq-innovwave',
    label: 'Cognizance · INNOVWAVE',
    detail: 'Systems Prototyping Track',
    year: '2026',
    tag: 'Prototyping',
  },
  {
    id: 'mq-adobe',
    label: 'Adobe University Hackathon',
    detail: 'Timed Full-Stack Build',
    year: '2026',
    tag: 'Product',
  },
  {
    id: 'mq-codevita',
    label: 'TCS CodeVita S14',
    detail: 'Global Competitive Coding',
    year: '2026',
    tag: 'DSA',
  },
  {
    id: 'mq-aibharat',
    label: 'AI for Bharat Hackathon',
    detail: 'Grounded AI Engineering',
    year: '2026',
    tag: 'AI / ML',
  },
  {
    id: 'mq-suraksha',
    label: 'SuRaksha Cyber 2.0',
    detail: 'Endpoint & Proxy Defense',
    year: '2026',
    tag: 'Security',
  },
  {
    id: 'mq-mckinsey',
    label: 'McKinsey Forward',
    detail: 'Structured Problem Solving',
    year: '2026',
    tag: 'Leadership',
  },
  {
    id: 'mq-sit',
    label: 'SIT Nagpur Hardware Lab',
    detail: 'ESP32 BLE & Telemetry Builds',
    year: '2025',
    tag: 'IoT',
  },
];
