export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  stack: string[];
  status: 'Active' | 'Completed' | 'Slot';
  href?: string;
  repoUrl?: string;
  year: string;
  course?: string;
}

/**
 * Featured engineering and coursework projects.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'umips-cpu',
    code: 'SYS-01',
    course: 'CS0447',
    title: 'µMIPS 16-bit Micro CPU',
    summary:
      'Single-cycle 16-bit MIPS-inspired processor designed in Logisim with custom instruction decoder, 8-register file, multi-op ALU, HI/LO registers, 14 control signals, and 23 supported instructions.',
    stack: ['Logisim', 'Computer Arch', '16-bit ISA', 'ALU & Control'],
    status: 'Completed',
    href: '/projects/umips-cpu',
    year: '2026',
  },
  {
    id: 'mips-snake',
    code: 'SYS-02',
    course: 'CS0447',
    title: 'MIPS Assembly Snake',
    summary:
      'Interactive 64×64 LED matrix Snake game written in MIPS assembly with MMIO display/keyboard I/O, 3 level maps, grid collision checks, good/bad apples, and frame-paced game loop.',
    stack: ['MIPS ASM', 'MMIO', 'Game Loop', 'Collision'],
    status: 'Completed',
    href: '/projects/mips-snake',
    year: '2026',
  },
  {
    id: 'cs0445-data-structures',
    code: 'SYS-03',
    course: 'CS0445',
    title: 'HashMap Search & Maze Solver',
    summary:
      'From-scratch Java data structures powering a multi-index GoodReads book search engine (prime-sized MyHashMap) and a stepwise DFS/BFS Maze Solver built on custom Stack & Queue.',
    stack: ['Java', 'HashMap', 'DFS / BFS', 'JUnit Tests'],
    status: 'Completed',
    href: '/projects/cs0445-data-structures',
    year: '2025',
  },
  {
    id: 'vicord24-site',
    code: 'SYS-04',
    title: 'vicord24 Personal Site',
    summary:
      'Redesigned from VitePress into Astro with a restrained Aincrad-inspired frosted glass UI, View Transitions, dark/light HUD themes, and automated image optimization.',
    stack: ['Astro', 'TypeScript', 'View Transitions', 'GitHub Pages'],
    status: 'Active',
    repoUrl: 'https://github.com/vicord24/vicord24',
    year: '2026',
  },
];
