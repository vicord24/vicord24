export const SITE = {
  title: 'VICORD',
  fullTitle: 'Vicord — CS Junior at Emory',
  description:
    'Personal site of @vicord24: Computer Science junior at Emory University, with past exchange study at NUS (Sophomore Fall).',
  handle: '@vicord24',
  email: 'jiayingye05@gmail.com',
  githubUrl: 'https://github.com/vicord24',
  repoUrl: 'https://github.com/vicord24/vicord24',
  role: 'CS Junior · Emory',
  focus: 'Game & Mod Development',
  exchange: 'NUS (Soph. Fall)',
  interest: 'Formula 1',
  status: 'Open to Internships',
} as const;

export const NAV_ITEMS = [
  { label: 'Overview', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Notes', href: '/notes' },
  { label: 'Life', href: '/life' },
  { label: 'About', href: '/about' },
] as const;

export const SKILLS = {
  languages: ['Java', 'Python', 'C', 'MIPS', 'TypeScript', 'HTML / CSS'],
  interests: ['Game Development', 'Mod Development', 'Systems', 'Web Architecture', 'Discrete Math'],
  tools: ['Git / GitHub', 'Astro', 'Node.js', 'pnpm', 'GitHub Actions'],
} as const;
