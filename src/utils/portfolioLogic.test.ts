import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EDUCATION_DATA,
  PROFILE,
  certificationsData,
  eventMarqueeItems,
  eventsData,
  projectsData,
  skillsData,
} from '../data/portfolioData';
import {
  LINKEDIN_ACTIVITY_URL,
  achievementsData,
} from '../data/achievementsData';
import {
  buildCertificateSvgDataUrl,
  computeMagneticPull,
  computeParallaxOffset,
  decodeStatusText,
  filterAchievements,
  filterCertifications,
  filterCommandItems,
  getAchievementCounts,
  getAdjacentAchievementId,
  getAdjacentProjectId,
  getBootProgressState,
  getCertificationCounts,
  getNextRoleIndex,
  hasDeployedLiveUrl,
  hasValidationErrors,
  resolveInitialTheme,
  shouldTriggerSplashEnterKey,
  TERMINAL_BOOT_DURATION_MS,
  TERMINAL_BOOT_STEPS,
  toggleThemeMode,
  validateContactForm,
  type CommandItem,
} from './portfolioLogic';

test('projectsData contains all 9 numbered projects (01-09) with verified GitHub & live URLs and no duplicates', () => {
  assert.equal(projectsData.length, 9);
  assert.deepEqual(
    projectsData.map((p) => p.number),
    ['01', '02', '03', '04', '05', '06', '07', '08', '09']
  );
  assert.deepEqual(
    projectsData.map((p) => p.title),
    [
      'WardenX',
      'Vission Academy',
      'TechFix',
      'BLE Air Mouse',
      'ESP32 IoT Telemetry System',
      'PEHI Feedback & Admin Platform',
      'WebChat',
      'Restaurant QR Digital Menu System',
      'Grocery Website',
    ]
  );

  // Ensure no duplicate IDs or titles
  assert.equal(new Set(projectsData.map((p) => p.id)).size, 9);
  assert.equal(new Set(projectsData.map((p) => p.title)).size, 9);

  const byId = new Map(projectsData.map((p) => [p.id, p]));
  assert.equal(byId.get('vission-academy')?.githubUrl, 'https://github.com/aryanmarghade/student');
  assert.equal(byId.get('techfix')?.githubUrl, 'https://github.com/aryanmarghade/TechFix');
  assert.equal(byId.get('pehi-feedback-platform')?.githubUrl, 'https://github.com/aryanmarghade/ecell');
  assert.equal(byId.get('pehi-feedback-platform')?.liveUrl, 'https://pehi-feedback.vercel.app/');
  assert.equal(byId.get('webchat')?.githubUrl, 'https://github.com/aryanmarghade/webchat');
  assert.equal(
    byId.get('restaurant-qr-menu')?.githubUrl,
    'https://github.com/aryanmarghade/restaurant-menu-card-qr-system'
  );
  assert.equal(byId.get('grocery-website')?.githubUrl, 'https://github.com/aryanmarghade/grocery-website');

  for (const project of projectsData) {
    assert.equal(
      hasDeployedLiveUrl(project),
      project.id === 'pehi-feedback-platform'
    );
  }
  assert.equal(
    hasDeployedLiveUrl({
      liveUrl: 'https://github.com/aryanmarghade',
      githubUrl: 'https://github.com/aryanmarghade',
    }),
    false
  );
});

test('skillsData contains all 6 numbered groups and all 24 technologies', () => {
  assert.equal(skillsData.length, 6);
  const totalSkills = skillsData.reduce((sum, g) => sum + g.items.length, 0);
  assert.equal(totalSkills, 24);
  assert.equal(skillsData[0].title, 'PROGRAMMING LANGUAGES');
  assert.equal(skillsData[5].title, 'AI & AUTOMATION');
});

test('EDUCATION_DATA includes SIT Nagpur B.Tech CSE (2025 – 2029 · ACTIVE) and PROFILE uses attached headshot', () => {
  assert.equal(EDUCATION_DATA.length, 1);
  assert.equal(EDUCATION_DATA[0].status, 'ACTIVE');
  assert.equal(EDUCATION_DATA[0].period, '2025 – 2029');
  assert.equal(PROFILE.portrait, '/assets/aistudio/image_d2b0c661.png');
});

test('certificationsData filtering and category counts match all 5 certificates', () => {
  assert.equal(certificationsData.length, 5);
  assert.equal(filterCertifications(certificationsData, 'All').length, 5);
  assert.equal(filterCertifications(certificationsData, 'Cybersecurity').length, 2);
  assert.equal(filterCertifications(certificationsData, 'AI / ML').length, 1);
  assert.equal(filterCertifications(certificationsData, 'Development').length, 1);
  assert.equal(filterCertifications(certificationsData, 'Programs').length, 1);

  assert.deepEqual(getCertificationCounts(certificationsData), {
    All: 5,
    Cybersecurity: 2,
    'AI / ML': 1,
    Development: 1,
    Programs: 1,
  });

  const cyberverse = certificationsData.find((c) => c.id === 'cyberverse-3-iit-bombay');
  assert.ok(cyberverse);
  assert.equal(cyberverse.credentialId, 'CERT-20261219-90E86641');
  assert.equal(cyberverse.pdfUrl, '/assets/aistudio/cert-20261219-90e86641_e6839903.pdf');
  assert.equal(cyberverse.imageUrl, '/assets/aistudio/cert-20261219-90e86641-preview.png');
  assert.equal(cyberverse.verifyUrl, '/assets/aistudio/cert-20261219-90e86641_e6839903.pdf');
});

test('eventsData includes all 5 major events and marquee items', () => {
  assert.equal(eventsData.length, 5);
  assert.deepEqual(
    eventsData.map((e) => e.id),
    [
      'cognizance-2026',
      'adobe-university-hackathon',
      'tcs-codevita-s14',
      'ai-for-bharat-hackathon',
      'suraksha-cyber-hackathon',
    ]
  );
  assert.ok(eventMarqueeItems.length >= 6);
});

test('computeParallaxOffset clamps portrait parallax within +/-6px', () => {
  assert.deepEqual(computeParallaxOffset(1, -1, 6), { x: 6, y: -6 });
  assert.deepEqual(computeParallaxOffset(-5, 5, 6), { x: -6, y: 6 });
});

test('buildCertificateSvgDataUrl produces a valid SVG data URI containing credential metadata', () => {
  const cs50 = certificationsData.find((c) => c.id === 'cs50-cybersecurity');
  assert.ok(cs50);
  const url = buildCertificateSvgDataUrl(cs50);
  assert.ok(url.startsWith('data:image/svg+xml;charset=utf-8,'));
  const decoded = decodeURIComponent(url.replace('data:image/svg+xml;charset=utf-8,', ''));
  assert.ok(decoded.includes('HARVARDX-CS50CYB-2026'));
  assert.ok(decoded.includes('Aryan Marghade'));
  assert.ok(decoded.includes('#10B981'));
});

test('resolveInitialTheme and toggleThemeMode handle dark default and persistence', () => {
  assert.equal(resolveInitialTheme(null), 'dark');
  assert.equal(resolveInitialTheme('invalid'), 'dark');
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(toggleThemeMode('dark'), 'light');
  assert.equal(toggleThemeMode('light'), 'dark');
});

test('getAdjacentProjectId and filterCommandItems work cleanly', () => {
  assert.equal(getAdjacentProjectId(projectsData, 'wardenx', 'next'), 'vission-academy');
  assert.equal(getAdjacentProjectId(projectsData, 'wardenx', 'prev'), 'grocery-website');

  const commands: CommandItem[] = [
    { id: 'proj-wardenx', label: '02 · WardenX', group: 'Projects', keywords: ['yara', 'scapy'] },
    { id: 'nav-certs', label: 'Certifications', group: 'Navigation', keywords: ['cs50', 'harvard'] },
  ];
  assert.equal(filterCommandItems(commands, 'scapy')[0].id, 'proj-wardenx');
  assert.equal(filterCommandItems(commands, 'harvard')[0].id, 'nav-certs');
});

test('validateContactForm enforces regex email and length rules', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    message: 'too short',
  });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.name && invalid.email && invalid.message);

  const valid = validateContactForm({
    name: 'Riya Deshmukh',
    email: 'riya@engineering.dev',
    message: 'Looking forward to discussing SWE and AI internship opportunities.',
  });
  assert.equal(hasValidationErrors(valid), false);
});

test('shouldTriggerSplashEnterKey fires on plain Enter and avoids hijacking other buttons', () => {
  assert.equal(
    shouldTriggerSplashEnterKey({ key: 'Enter', activeTagName: 'BODY' }),
    true
  );
  assert.equal(
    shouldTriggerSplashEnterKey({
      key: 'Enter',
      activeTagName: 'BUTTON',
      activeTestId: 'enter-portfolio-btn',
    }),
    true
  );
  assert.equal(
    shouldTriggerSplashEnterKey({
      key: 'Enter',
      activeTagName: 'BUTTON',
      activeTestId: 'splash-theme-toggle',
    }),
    false
  );
  assert.equal(
    shouldTriggerSplashEnterKey({ key: 'Enter', repeat: true }),
    false
  );
  assert.equal(
    shouldTriggerSplashEnterKey({ key: 'Enter', ctrlKey: true }),
    false
  );
  assert.equal(shouldTriggerSplashEnterKey({ key: 'Space' }), false);
});

test('decodeStatusText preserves structure mid-decode and resolves cleanly at progress=1', () => {
  const target = 'SYSTEM ONLINE • OPEN';
  const mid = decodeStatusText(target, 0.5, 2);
  assert.equal(mid.length, target.length);
  assert.equal(mid[6], ' ');
  assert.equal(mid[14], '•');
  assert.equal(decodeStatusText(target, 1, 5), target);
});

test('computeMagneticPull centers at zero and clamps cleanly within maxPx', () => {
  const rect = { left: 100, top: 200, width: 200, height: 50 };
  assert.deepEqual(computeMagneticPull(200, 225, rect, 7), { x: 0, y: 0 });
  assert.deepEqual(computeMagneticPull(500, 500, rect, 7), { x: 7, y: 7 });
  assert.deepEqual(computeMagneticPull(-50, 0, rect, 7), { x: -7, y: -7 });
});

test('getNextRoleIndex cycles cleanly across role items', () => {
  assert.equal(getNextRoleIndex(0, 3), 1);
  assert.equal(getNextRoleIndex(1, 3), 2);
  assert.equal(getNextRoleIndex(2, 3), 0);
});

test('getBootProgressState computes 4-second terminal loading milestones deterministically', () => {
  assert.equal(TERMINAL_BOOT_DURATION_MS, 4000);
  const start = getBootProgressState(0);
  assert.equal(start.percent, 0);
  assert.equal(start.visibleCount, 0);
  assert.equal(start.isComplete, false);

  const mid = getBootProgressState(2000);
  assert.equal(mid.percent, 50);
  assert.equal(mid.visibleCount, 4);
  assert.equal(mid.isComplete, false);

  const done = getBootProgressState(4000);
  assert.equal(done.percent, 100);
  assert.equal(done.visibleCount, TERMINAL_BOOT_STEPS.length);
  assert.equal(done.isComplete, true);
});

test('achievementsData filtering, counts, hyperlinks, and adjacent stepping cover all 12 verified LinkedIn items', () => {
  assert.equal(LINKEDIN_ACTIVITY_URL, 'https://www.linkedin.com/in/aryan-marghade/');
  assert.equal(achievementsData.length, 12);
  assert.deepEqual(getAchievementCounts(achievementsData), {
    All: 12,
    Certifications: 3,
    Hackathons: 5,
    'Events & Workshops': 4,
  });

  assert.equal(filterAchievements(achievementsData, 'All').length, 12);
  assert.equal(filterAchievements(achievementsData, 'Certifications').length, 3);
  assert.equal(filterAchievements(achievementsData, 'Hackathons').length, 5);
  assert.equal(filterAchievements(achievementsData, 'Events & Workshops').length, 4);

  for (const item of achievementsData) {
    assert.ok(item.link.startsWith('https://www.linkedin.com/'), `Invalid link for ${item.id}`);
    assert.ok(item.linkLabel.length > 0, `Missing linkLabel for ${item.id}`);
    assert.ok(item.issuer.length > 0, `Missing issuer for ${item.id}`);
    assert.ok(item.date.length > 0, `Missing date for ${item.id}`);
  }

  const aws = achievementsData.find((item) => item.id === 'aws-academy-cloud-security');
  assert.equal(
    aws?.link,
    'https://www.linkedin.com/feed/update/urn:li:activity:7504112038366081024/'
  );
  assert.equal(aws?.linkLabel, 'View Credential Post');

  const redHat = achievementsData.find((item) => item.id === 'red-hat-python-ad141');
  assert.equal(redHat?.credentialCode, 'AD141-RHD');
  assert.equal(redHat?.date, 'February 2026');

  const imitation = achievementsData.find((item) => item.id === 'imitation-game-ctf');
  assert.equal(imitation?.issuer, 'GGSIP University – USICT & ACM Student Chapter');
  assert.equal(imitation?.role, 'Solo Competitor ("Team CodeSit")');
  assert.equal(
    imitation?.link,
    'https://www.linkedin.com/feed/update/urn:li:activity:7405136410296451072/'
  );

  assert.equal(
    getAdjacentAchievementId(achievementsData, 'aws-academy-cloud-security', 'next'),
    'red-hat-python-ad141'
  );
  assert.equal(
    getAdjacentAchievementId(achievementsData, 'aws-academy-cloud-security', 'prev'),
    'aagman-2025-societies'
  );
});
