export type AchievementCategory =
  | 'All'
  | 'Certifications'
  | 'Hackathons'
  | 'Events & Workshops';

export type AchievementRecordCategory = Exclude<AchievementCategory, 'All'>;

export interface AchievementItem {
  id: string;
  category: AchievementRecordCategory;
  title: string;
  issuer: string;
  issuerLabel: 'Issuer' | 'Organizer';
  date: string;
  role?: string;
  credentialCode?: string;
  details: string;
  tags: string[];
  link: string;
  linkLabel: string;
  /** Optional future-proof field for adding certificate images later */
  certificateImage?: string;
}

export const LINKEDIN_ACTIVITY_URL =
  'https://www.linkedin.com/in/aryan-marghade/';

export const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  'All',
  'Certifications',
  'Hackathons',
  'Events & Workshops',
];

/**
 * Structured registry of verified LinkedIn Certifications, Hackathons,
 * Conferences & Workshops with direct LinkedIn post hyperlinks.
 */
export const achievementsData: AchievementItem[] = [
  // 1. Certifications
  {
    id: 'aws-academy-cloud-security',
    category: 'Certifications',
    title: 'AWS Academy Graduate – Cloud Security Foundations',
    issuer: 'Amazon Web Services (AWS Academy)',
    issuerLabel: 'Issuer',
    date: 'October 2026',
    details:
      'Completed the 20-hour intensive training program covering cloud security architecture, identity and access management (IAM), data protection, and securing cloud environments.',
    tags: ['Cloud Security', 'AWS', 'IAM', 'Infrastructure'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7504112038366081024/',
    linkLabel: 'View Credential Post',
  },
  {
    id: 'red-hat-python-ad141',
    category: 'Certifications',
    title: 'Red Hat Certificate in Python Programming (AD141-RHD)',
    issuer: 'Red Hat',
    issuerLabel: 'Issuer',
    date: 'February 2026',
    credentialCode: 'AD141-RHD',
    details:
      'Certified in Python programming fundamentals, scripting, data structures, and real-world automation/development on Linux environments.',
    tags: ['Python', 'Red Hat', 'Linux', 'Scripting'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7419080051230683138/',
    linkLabel: 'View Credential Post',
  },
  {
    id: 'sit-professional-exposure',
    category: 'Certifications',
    title: 'Certificate of Professional Exposure',
    issuer: 'Symbiosis Institute of Technology (SIT), Nagpur',
    issuerLabel: 'Issuer',
    date: 'May 2026',
    details:
      'Recognized for industry readiness, career planning, and professional exposure workshops during B.Tech CSE training.',
    tags: ['Professional Development', 'Industry Exposure'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7455284867455590402/',
    linkLabel: 'View Post',
  },

  // 2. Hackathons & Competitions
  {
    id: 'sih-internal-qualifier',
    category: 'Hackathons',
    title: 'Smart India Hackathon (SIH) – Internal Round Qualifier',
    issuer: 'Symbiosis Institute of Technology, Nagpur',
    issuerLabel: 'Organizer',
    role: 'Participant / Developer',
    date: 'December 2025',
    details:
      'Cleared the internal college selection round as a first-year engineering team, architecting and pitching a technical solution under competitive constraints.',
    tags: ['SIH', 'Problem Solving', 'Team Collaboration'],
    link: 'https://www.linkedin.com/in/aryan-marghade/recent-activity/all/',
    linkLabel: 'View Post',
  },
  {
    id: 'abhyudaya-25-iiitn',
    category: 'Hackathons',
    title: 'Abhyudaya 25.0 Hackathon ("From Idea to Innovation")',
    issuer: 'Indian Institute of Information Technology, Nagpur (IIITN)',
    issuerLabel: 'Organizer',
    role: 'Team Leader (Idea & Core Coding)',
    date: 'March 2026',
    details:
      'Led a 5-member team to build an accessible placement status tracking and student assessment platform. Integrated a live testing module after judge feedback and debugged runtime issues under deadline pressure.',
    tags: ['Team Lead', 'Full-Stack', 'IIIT Nagpur', 'Hackathon'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7427031491827785729/',
    linkLabel: 'View Post',
  },
  {
    id: 'code-clash-iith-2026',
    category: 'Hackathons',
    title: 'Code Clash – Elan & nVision 2026',
    issuer: 'IIT Hyderabad',
    issuerLabel: 'Organizer',
    role: 'Competitive Programmer',
    date: 'February 2026',
    details:
      "Competed in algorithmic problem-solving and competitive coding challenges during IIT Hyderabad's annual techno-cultural fest.",
    tags: ['Competitive Programming', 'DSA', 'IIT Hyderabad'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7422205016763097088/',
    linkLabel: 'View Post',
  },
  {
    id: 'hack-o-week-sit',
    category: 'Hackathons',
    title: 'Hack-O-Week (Multi-Week Build Challenge)',
    issuer: 'Symbiosis Institute of Technology, Nagpur',
    issuerLabel: 'Organizer',
    role: 'Solo / Team Builder',
    date: 'December 2025 – February 2026',
    details:
      'Built and shipped weekly functional prototypes, including a QR Code Scanning Restaurant Menu & Ordering System using HTML, CSS, and JavaScript.',
    tags: ['Rapid Prototyping', 'HTML/CSS/JS', 'Web Dev'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7400390295680634881/',
    linkLabel: 'View Post',
  },
  {
    id: 'imitation-game-ctf',
    category: 'Hackathons',
    title: 'The Imitation Game – Code Breaking Challenge',
    issuer: 'GGSIP University – USICT & ACM Student Chapter',
    issuerLabel: 'Organizer',
    role: 'Solo Competitor ("Team CodeSit")',
    date: 'November 2025',
    details:
      'Competed solo against 157 teams, securing Rank 19 in Round 1 to qualify for Round 2 and solving cryptography and CTF challenges.',
    tags: ['Cryptography', 'CTF', 'ACM', 'Rank 19'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7405136410296451072/',
    linkLabel: 'View Post',
  },

  // 3. Events, Conferences & Workshops
  {
    id: 'icsit-2026-conference',
    category: 'Events & Workshops',
    title:
      'ICSIT 2026 (International Conference on Sustainability, Innovation & Technology)',
    issuer: 'Symbiosis Institute of Technology, Nagpur',
    issuerLabel: 'Organizer',
    date: 'September – October 2026',
    details:
      'Attended academic sessions and industry panels exploring emerging technologies, sustainable engineering, and applied research.',
    tags: ['International Conference', 'Research', 'Emerging Tech'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7509839854583644160/',
    linkLabel: 'View Post',
  },
  {
    id: 'district-product-design-iitr',
    category: 'Events & Workshops',
    title: 'Product Design Workshop by District – Cognizance 2026',
    issuer: 'IIT Roorkee',
    issuerLabel: 'Organizer',
    date: 'April 2026',
    details:
      'Participated in hands-on product thinking, user-centric UI/UX design, and real-world problem-solving sprints conducted by District.',
    tags: ['Product Design', 'UI/UX', 'IIT Roorkee'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7447895394707259393/',
    linkLabel: 'View Post',
  },
  {
    id: 'sitank-boardroom-battle',
    category: 'Events & Workshops',
    title: 'Sitank Boardroom Battle (Startup Pitch Event)',
    issuer: 'E-Cell, Symbiosis Institute of Technology, Nagpur',
    issuerLabel: 'Organizer',
    date: 'March 2026',
    details:
      'Pitched an early-stage SaaS platform connecting students, startups, and companies to a panel of founders, industry leaders, and faculty mentors.',
    tags: ['Entrepreneurship', 'SaaS', 'Startup Pitch', 'E-Cell'],
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7433764200939720704/',
    linkLabel: 'View Post',
  },
  {
    id: 'aagman-2025-societies',
    category: 'Events & Workshops',
    title: 'AAGMAN 2025 Immersion & Technical Societies (ACM, CSI, E-Cell)',
    issuer: 'Symbiosis Institute of Technology, Nagpur',
    issuerLabel: 'Organizer',
    date: 'July – December 2025',
    details:
      'Completed the 15-day engineering immersion program and actively participated in ACM, CSI, and cybersecurity/CTF workshops.',
    tags: ['ACM', 'CSI', 'Cybersecurity Workshops'],
    link: 'https://www.linkedin.com/in/aryan-marghade/recent-activity/all/',
    linkLabel: 'View Profile Activity',
  },
];
