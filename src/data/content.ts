/**
 * All facts for the site live here, taken from the CV (December 2026) and
 * checked against each project's repo.
 */

export type View = 'full' | 'skim';

export const PROFILE = {
  name: 'Manoj Kumar Lakkala',
  role: 'AI, software and product engineer',
  location: 'Hyderabad',
  email: 'manojkumar132006@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/Manojkumar132006' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/manojkumarlakkala' },
    { label: 'X', href: 'https://x.com/ohbyte_' },
    { label: 'YouTube', href: 'https://www.youtube.com/@ohbyte' },
  ],
};

export const NAV = [
  { label: 'Projects', id: 'ai-systems' },
  { label: 'Work', id: 'shipped-work' },
  { label: 'Research', id: 'broadcast' },
  { label: 'Contact', id: 'contact' },
];

export interface Entry {
  /** Anchor id. `ai-systems`, `shipped-work` and `broadcast` predate this design and are linked from elsewhere. */
  id: string;
  name: string;
  /** One line. Used on its own in the skim view. */
  line: string;
  stack: string;
  links: { label: string; href: string }[];
}

const gh = (repo: string) => `https://github.com/Manojkumar132006/${repo}`;
const devnet = (address: string) => `https://explorer.solana.com/address/${address}?cluster=devnet`;

export const LATTICE: Entry = {
  id: 'ai-systems',
  name: 'Lattice',
  line: 'Version control for AI coding agents. Cuts the code tokens they read by 77%.',
  stack: 'Rust, Tree-sitter, MCP',
  links: [
    { label: 'Read the docs', href: 'https://manojkumarlakkala.me/lattice/' },
    { label: 'Benchmark', href: `${gh('lattice')}#benchmarks` },
    { label: 'Source', href: gh('lattice') },
  ],
};

export const FORT: Entry = {
  id: 'fort',
  name: 'Fort',
  line: 'Digital identity with no seed phrase to lose. Trusted people can restore a key.',
  stack: 'Rust, Anchor, Flutter',
  links: [
    { label: 'Source', href: gh('2026PS125') },
    { label: 'Live on devnet', href: devnet('FPMb6CKZ6hnpjSZ1WgkVToZAExe5hisjJ3VjYyDnaZ6M') },
  ],
};

export const TRADING: Entry = {
  id: 'trading',
  name: 'Trading research',
  line: 'Systematic strategies on US indices, backtested over 1,305 trades.',
  stack: 'Python, NumPy, pandas, scikit-learn',
  links: [],
};

export const SIEVE: Entry = {
  id: 'sieve',
  name: 'Sieve',
  line: 'Finds leaked passwords and keys. Won the TCS Tech Hackathon 2026.',
  stack: 'Rust, FastAPI, GLiNER',
  links: [{ label: 'Source', href: gh('sieve') }],
};

export const DOPPIO: Entry = {
  id: 'doppio',
  name: 'Doppio',
  line: 'A loan against crypto that repays itself from staking yield.',
  stack: 'Rust, Pinocchio, LiteSVM',
  links: [
    { label: 'Source', href: gh('doppio') },
    { label: 'Live on devnet', href: devnet('4xu1Gz6G3zoEYqRffUNXcsfo4b4dDgEH5bRAm4UXmc3F') },
  ],
};

export const SPINDLE: Entry = {
  id: 'spindle',
  name: 'Spindle',
  line: 'Suggests plot ideas to novelists and rejects any that break their story.',
  stack: 'Python, LangGraph, pgvector',
  links: [{ label: 'Source', href: gh('spindle') }],
};

export const BLIP: Entry = {
  id: 'blip',
  name: 'Blip',
  line: 'A campus app that gets people to meet in person.',
  stack: 'Flutter, FastAPI, MongoDB, Socket.IO',
  links: [],
};

export const MEDCHAIN: Entry = {
  id: 'broadcast',
  name: 'MedChain',
  line: 'Paper on health records and insurance claims, presented at ICMACC 2026 (IEEE).',
  stack: 'Solidity, Hardhat',
  links: [{ label: 'The conference', href: 'https://icmacc.org/' }],
};

export const VADA: Entry = {
  id: 'vada',
  name: 'Vada',
  line: 'Menus for Foundry, so nobody has to remember its flags.',
  stack: 'Go, Foundry',
  links: [{ label: 'Source', href: gh('Vada') }],
};

export const UPSURE: Entry = {
  id: 'upsure',
  name: 'Upsure AI',
  line: 'Product engineering intern. Turned insurance PDFs into data people can query.',
  stack: 'Python, PostgreSQL, GLiNER, NestJS',
  links: [],
};

export const BANDIWALA: Entry = {
  id: 'bandiwala',
  name: 'BandiWala',
  line: 'Founding intern, then CTO. Launched in under two months, 1,700+ downloads.',
  stack: 'Flutter, Firebase',
  links: [
    {
      label: 'Play Store',
      href: 'https://play.google.com/store/apps/details?id=com.bandiwala.user',
    },
    { label: 'Website', href: 'https://www.bandiwala.co.in/' },
  ],
};

export const VJ: Entry = {
  id: 'people',
  name: 'VJ Startups',
  line: 'President of my college startup club.',
  stack: 'About 60 people',
  links: [],
};

/** First month on the range grid. */
export const RANGE_START = { year: 2025, month: 3 };
export const RANGE_MONTHS = 22;

export interface Field {
  field: string;
  work: string;
  href: string;
  /** Inclusive month spans, counted from RANGE_START (0 is March 2025, 21 is December 2026). */
  spans: [number, number][];
}

/**
 * A month counts when Manoj committed code to that project, held the role, or
 * gave the talk. Trading has no repo, so its month comes from the dates on its
 * strategy files. Newest field first.
 */
export const FIELDS: Field[] = [
  { field: 'Markets', work: 'Trading research', href: 'trading', spans: [[21, 21]] },
  { field: 'AI agents', work: 'Lattice', href: 'ai-systems', spans: [[20, 21]] },
  { field: 'Fiction', work: 'Spindle', href: 'spindle', spans: [[20, 20]] },
  { field: 'Lending', work: 'Doppio', href: 'doppio', spans: [[19, 19]] },
  { field: 'Identity', work: 'Fort', href: 'fort', spans: [[18, 18]] },
  { field: 'Security', work: 'Sieve', href: 'sieve', spans: [[17, 17]] },
  { field: 'Insurance', work: 'Upsure AI', href: 'upsure', spans: [[15, 17]] },
  { field: 'Healthcare', work: 'MedChain', href: 'broadcast', spans: [[9, 11], [20, 20]] },
  { field: 'Startups', work: 'VJ Startups', href: 'people', spans: [[7, 21]] },
  { field: 'Campus life', work: 'Blip', href: 'blip', spans: [[4, 6], [9, 11]] },
  { field: 'Street food', work: 'BandiWala', href: 'bandiwala', spans: [[0, 18]] },
];

export const JOBS = [
  {
    entry: UPSURE,
    roles: [
      {
        title: 'Product engineering intern',
        dates: 'June to August 2026',
        text: 'Insurance policies arrive as PDFs. I built the pipeline that turns them into structured records, with a person checking the result, and search that answers questions from those documents. I also added audit trails, roles and encryption across three platforms.',
      },
    ],
  },
  {
    entry: BANDIWALA,
    roles: [
      {
        title: 'CTO',
        dates: 'December 2025 to September 2026',
        text: 'Led a team of three and launched a street food ordering app in under two months: three Flutter apps, six zones, 1,700+ downloads, rated 4.7. I signed up 14 vendors in person.',
      },
      {
        title: 'Founding intern',
        dates: 'March to December 2025',
        text: 'Studied seven competitors and built the website.',
      },
    ],
  },
];

export const REST = [
  {
    label: 'VJ Startups',
    text: 'President of my college startup club, about 60 people. I set one plan for the season: internships with 10 startup teams, a problem hunt, a 36 hour ideathon and monthly meetups.',
  },
  {
    label: 'Hackathons',
    text: 'First of 60 finalist teams at Convergence 2K25, a national symposium, in a team of three. Then the TCS Tech Hackathon 2026, with Sieve.',
  },
  {
    label: 'ACM Student Chapter',
    text: 'Lead contributor to the system that checked in 360 people across two events.',
  },
  {
    label: 'Solana School',
    text: 'A token vault, a time locked escrow and a transfer rate limiter, built on the Solana Foundation course.',
  },
  {
    label: 'Degree',
    text: 'B.Tech in Information Technology at VNR VJIET, Hyderabad, 2024 to 2028.',
  },
  {
    label: 'Off the clock',
    text: 'Kickboxing at state level for Telangana, guitar, singing, and four languages: English, Telugu, Hindi and Kannada.',
  },
];

export const TOOLBOX = [
  { label: 'Languages', items: 'Python, Rust, TypeScript, Dart, SQL, Solidity, Java, C++' },
  { label: 'Web and mobile', items: 'FastAPI, NestJS, React, Next.js, Flutter, PostgreSQL, MongoDB' },
  { label: 'AI', items: 'RAG, LangGraph, pgvector, scikit-learn, pandas, MCP' },
  { label: 'Blockchain', items: 'Solana, Anchor, Pinocchio, LiteSVM, Hardhat' },
  { label: 'Trading', items: 'Backtesting, walk-forward validation, risk, slippage modelling' },
];

/** VaultPosition account layout, from the Doppio README. */
export const VAULT_FIELDS = [
  { name: 'discriminator', type: '[u8; 8]', start: 0, end: 8, note: 'Marks the account as a vault: "dop_vpos".' },
  { name: 'owner', type: 'Pubkey', start: 8, end: 40, note: 'The wallet that owns this vault.' },
  { name: 'collateral', type: 'u64', start: 40, end: 48, note: 'Staked tokens deposited, in lamports.' },
  { name: 'debt', type: 'u64', start: 48, end: 56, note: 'Credit drawn so far, in millionths of a dollar.' },
  { name: 'rate', type: 'u64', start: 56, end: 64, note: 'Exchange rate at the last harvest. Yield is measured from here.' },
  { name: 'bump', type: 'u8', start: 64, end: 65, note: 'Seed that makes the account address valid.' },
  { name: '_reserved', type: '[u8; 7]', start: 65, end: 72, note: 'Padding, so every field stays aligned to 8 bytes.' },
];
