export type ProjectCategory = 'all' | 'ai' | 'fullstack' | 'systems' | 'protocols';

export interface ProjectItem {
  id: string;
  moduleId: string;
  title: string;
  codeTag?: string;
  year: string;
  summary: string;
  highlights: string[];
  badges: { label: string; tone?: 'cobalt' | 'amber' | 'charcoal' }[];
  categories: Exclude<ProjectCategory, 'all'>[];
  featured?: boolean;
  githubUrl?: string;
  explorerUrl?: string;
  statusNote?: string;
  spec: {
    domain: string;
    subtitle: string;
    overview: string;
    metrics: { label: string; value: string }[];
    snippet: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  companyUrl?: string;
  bullets: string[];
  tags: string[];
}

export interface StackGroup {
  title: string;
  items: string[];
}

export const PROFILE = {
  name: 'Manoj Kumar Lakkala',
  handle: '@ohbyte_',
  githubHandle: 'Manojkumar132006',
  email: 'manojkumar132006@gmail.com',
  location: 'Hyderabad, India',
  education: {
    school: 'VNR Vignana Jyothi Institute of Engineering and Technology',
    degree: 'B.Tech. in Information Technology',
    period: '2024 to 2028',
    location: 'Hyderabad, India',
  },
  links: {
    github: 'https://github.com/Manojkumar132006',
    linkedin: 'https://linkedin.com/in/manojkumarlakkala',
    x: 'https://x.com/ohbyte_',
    bandiwala: 'https://bandiwala.co.in',
  },
};

export const TELEMETRY_METRICS = [
  { value: '1,700+', label: 'Play Store Downloads', detail: '4.7 stars across 6 zones in <2 mos' },
  { value: '90%+', label: 'AI Token Savings', detail: 'Lattice Tree-sitter MCP skeletons' },
  { value: '3 Platforms', label: 'Insurance Microservices', detail: 'Upsure AI · RBAC, JSONB & GLiNER' },
  { value: 'IEEE 2026', label: 'Published Research', detail: 'ICMACC peer-reviewed paper' },
];

export const TERMINAL_MODES = [
  {
    id: 'lattice',
    label: 'lattice',
    cwd: '~/work/lattice',
    lines: [
      { type: 'cmd', text: '$ lt skeleton src/main.rs' },
      { type: 'info', text: '1,420 -> 118 tokens (-91.7%)' },
      { type: 'cmd', text: '$ lt diff --semantic' },
      { type: 'ok', text: '2 AST nodes changed · 0 fmt noise' },
    ],
  },
  {
    id: 'spindle',
    label: 'spindle',
    cwd: '~/work/spindle',
    lines: [
      { type: 'cmd', text: '$ pytest backend/tests' },
      { type: 'info', text: '8-agent LangGraph + pgvector sync' },
      { type: 'cmd', text: '$ spindle validate --vault ./canon' },
      { type: 'ok', text: '50/50 tests passed · 0 hallucinations' },
    ],
  },
  {
    id: 'sieve',
    label: 'sieve',
    cwd: '~/work/sieve',
    lines: [
      { type: 'cmd', text: '$ sieve scan ./services --docker' },
      { type: 'info', text: 'GLiNER NER + pgvector match active' },
      { type: 'cmd', text: '$ sieve verify --hmac-sha256' },
      { type: 'ok', text: 'masked locally · 0 raw leaks sent' },
    ],
  },
];

export const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Modules' },
  { id: 'ai', label: 'AI & Tooling' },
  { id: 'fullstack', label: 'Product & Full-Stack' },
  { id: 'systems', label: 'Systems & CLI' },
  { id: 'protocols', label: 'Research & Protocols' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lattice',
    moduleId: 'lt-mcp',
    title: 'Lattice',
    codeTag: 'lt',
    year: '2026',
    featured: true,
    categories: ['ai', 'systems'],
    badges: [
      { label: 'Rust', tone: 'cobalt' },
      { label: 'Tree-sitter' },
      { label: 'MCP' },
      { label: 'Git' },
    ],
    summary:
      'Git-compatible, AI-native version control meta-harness and context layer for coding agents. Stores code as Token Trees to cut LLM token consumption by 90%+ and separate true logic changes from formatting churn.',
    highlights: [
      'Embedded stdio MCP server (lt mcp) serving Tree-sitter symbol skeletons',
      'Semantic Diff & AST logic hashing ignoring comments and formatting noise',
      'Zero-dependency single binary co-located alongside .git/',
    ],
    githubUrl: 'https://github.com/Manojkumar132006/lattice',
    spec: {
      domain: 'AI Infrastructure & Developer Tooling',
      subtitle: 'Git-compatible Token Tree context engine',
      overview:
        'Co-located with standard .git/ repositories (inspired by Jujutsu jj). Eliminates prompt context bloat and superficial line-diff churn by parsing source files into Tree-sitter Token Trees and exposing Symbol Skeletons over an embedded stdio MCP server.',
      metrics: [
        { label: 'Implementation', value: 'Rust (Single Binary)' },
        { label: 'Token Savings', value: '90%+ Token Cut' },
        { label: 'Agent Interface', value: 'Embedded MCP (stdio)' },
        { label: 'Repository', value: 'github.com/Manojkumar132006/lattice' },
      ],
      snippet: `$ lt init                    # Co-locate alongside .git/\n$ lt skeleton src/main.rs    # Emit signatures without function bodies\n$ lt diff                    # Semantic AST logic diff (ignores comments)\n$ lt mcp                     # Start stdio MCP server for coding agents`,
    },
  },
  {
    id: 'spindle',
    moduleId: 'spindle-ai',
    title: 'Spindle',
    year: '2026',
    featured: true,
    categories: ['ai', 'fullstack'],
    badges: [
      { label: 'Python', tone: 'cobalt' },
      { label: 'LangGraph' },
      { label: 'pgvector' },
      { label: 'Obsidian TS' },
    ],
    summary:
      'Constraint-driven narrative intelligence platform for fiction authors integrating directly with Obsidian vaults, building a provenance knowledge graph and exploring divergent plot branches without hallucinating canon.',
    highlights: [
      '8-agent LangGraph workflow bounded by deterministic Python validators',
      'SHA-256 vault sync, Wikilink AST ingestion & PostgreSQL 16 + pgvector',
      '50-test backend suite paired with native TypeScript Obsidian plugin',
    ],
    githubUrl: 'https://github.com/Manojkumar132006/spindle',
    spec: {
      domain: 'AI Agents & Product Engineering',
      subtitle: 'Deterministic canon-preserving story engine',
      overview:
        'Connects to Obsidian vaults using SHA-256 change detection and a Markdown/Wikilink AST parser. Hard constraints (chronology, character mortality, epistemic bounds) are enforced by deterministic Python validators before any plot branch is proposed.',
      metrics: [
        { label: 'Cognitive Pipeline', value: '8-Agent LangGraph Workflow' },
        { label: 'Database', value: 'PostgreSQL 16 + pgvector' },
        { label: 'Desktop Client', value: 'Native TypeScript Obsidian Plugin' },
        { label: 'Test Coverage', value: '50 Backend Tests' },
      ],
      snippet: `spindle/backend/core/        # Constraint validators & canon commit service\nspindle/backend/ingestion/   # Wikilink AST, SHA-256 sync, ghost pruning\nspindle/obsidian-plugin/     # Desktop plugin, modals & vault scaffolder`,
    },
  },
  {
    id: 'sieve',
    moduleId: 'sieve-sec',
    title: 'Sieve',
    year: '2026',
    featured: true,
    categories: ['ai', 'systems', 'fullstack'],
    badges: [
      { label: 'Rust CLI/TUI', tone: 'cobalt' },
      { label: 'FastAPI' },
      { label: 'GLiNER' },
      { label: 'pgvector' },
    ],
    summary:
      'End-to-end sensitive-data-exposure scanner pairing an async Rust CLI & TUI crawler with a Python/FastAPI detection server powered by GLiNER NER and pgvector similarity search.',
    highlights: [
      'Crawls local folders, Docker image layers, and web targets concurrently',
      'HMAC-SHA256 signed CLI/server request and response authentication',
      'Local secret masking prior to transmission so raw secrets never leak',
    ],
    githubUrl: 'https://github.com/Manojkumar132006/sieve',
    spec: {
      domain: 'AI Security & Backend Tooling',
      subtitle: 'Zero-trust credential & PII scanner',
      overview:
        'Combines a high-concurrency async Rust CLI and TUI scanner with a FastAPI detection service using GLiNER named-entity recognition and pgvector similarity matching. Sensitive matches are masked locally before crossing the wire.',
      metrics: [
        { label: 'Scanner Client', value: 'Async Rust CLI + TUI' },
        { label: 'Detection Engine', value: 'FastAPI + GLiNER + pgvector' },
        { label: 'Protocol Security', value: 'HMAC-SHA256 Signed' },
        { label: 'Data Protection', value: 'Local Masking' },
      ],
      snippet: `[Rust CLI/TUI] --(local masking + HMAC-SHA256)--> [FastAPI + GLiNER + pgvector]\nNo raw secret crosses the network unmasked.`,
    },
  },
  {
    id: 'campus',
    moduleId: 'campus-nav',
    title: 'Campus Navigation',
    year: '2025',
    categories: ['fullstack'],
    badges: [{ label: 'Next.js', tone: 'cobalt' }, { label: 'TypeScript' }, { label: 'Tailwind' }],
    summary:
      'Responsive interactive SVG campus map with BFS pathfinding, category filtering, and a Hoodmaps-inspired visual toggle for discovering buildings, clubs, and rooms.',
    highlights: [
      'Client-side BFS shortest-path routing across campus buildings',
      'Static export Next.js architecture with club and room search',
    ],
    githubUrl: 'https://github.com/Manojkumar132006/campus-navigation',
    spec: {
      domain: 'Product & Full-Stack Web',
      subtitle: 'Interactive SVG map & BFS pathfinder',
      overview:
        'Static-exported Next.js & TypeScript campus map featuring BFS shortest-path routing across campus buildings, searchable club/room labeling, category filters, and a Hoodmaps-inspired visual mode toggle.',
      metrics: [
        { label: 'Framework', value: 'Next.js + TypeScript + Tailwind' },
        { label: 'Routing', value: 'Client-side BFS' },
        { label: 'Renderer', value: 'Interactive SVG' },
        { label: 'Repository', value: 'github.com/Manojkumar132006/campus-navigation' },
      ],
      snippet: `Features: Classic <-> Hoodmaps View Toggle | Club Room Search | Static Export`,
    },
  },
  {
    id: 'medchain',
    moduleId: 'medchain-ieee',
    title: 'MedChain',
    year: '2026',
    categories: ['protocols'],
    badges: [
      { label: 'IEEE ICMACC 2026', tone: 'amber' },
      { label: 'Solidity' },
      { label: 'Hardhat' },
      { label: 'Ethers.js' },
    ],
    summary:
      'Peer-reviewed decentralized insurance and secure health record framework built with IIIT Hyderabad. Replaces central claim authorities with proof-of-authority adjudication and tamper-proof verification.',
    highlights: [
      'Co-authored & presented at IEEE ICMACC 2026',
      'Tamper-proof medical record verification & claim lifecycle',
      'Eliminates single-point trust bottlenecks in claim adjudication',
    ],
    statusNote: 'Peer-Reviewed Paper',
    spec: {
      domain: 'IEEE Research',
      subtitle: 'Tamper-proof health record & claim framework',
      overview:
        'Co-authored and presented at IEEE ICMACC 2026 in collaboration with IIIT Hyderabad. Combines tamper-proof health record verification with decentralized proof-of-authority claim adjudication.',
      metrics: [
        { label: 'Conference', value: 'IEEE ICMACC 2026' },
        { label: 'Stack', value: 'Solidity + Hardhat + Ethers.js' },
        { label: 'Adjudication', value: 'DAO + PoA Quorum' },
        { label: 'Collaboration', value: 'IIIT Hyderabad' },
      ],
      snippet: `Paper: "MedChain: A Blockchain-Based Decentralized Framework for Secure Health\nRecord Management and DAO-Governed Insurance Claim Adjudication"`,
    },
  },
  {
    id: 'vada',
    moduleId: 'vada-cli',
    title: 'Vada',
    year: '2025',
    categories: ['systems', 'fullstack'],
    badges: [{ label: 'Go', tone: 'cobalt' }, { label: 'CLI' }, { label: 'Foundry' }],
    summary:
      'Interactive Go CLI wrapper streamlining smart contract build, test, and multi-environment deployment workflows with menu-driven inspection and session state.',
    highlights: [
      'Supports local Anvil, testnets, mainnet, and custom RPC endpoints',
      'Automated ABI inspection and key-index workflow management',
    ],
    githubUrl: 'https://github.com/Manojkumar132006/Vada',
    spec: {
      domain: 'Go Developer Tooling',
      subtitle: 'Interactive workflow CLI',
      overview:
        'Menu-driven Go wrapper over Foundry (forge, cast, anvil) supporting local Anvil, Sepolia, Mainnet, and custom RPCs, ABI function inspection, indexed key management, and guided deployment.',
      metrics: [
        { label: 'Language', value: 'Go 1.21+' },
        { label: 'Toolchain', value: 'Foundry (forge / cast / anvil)' },
        { label: 'Environments', value: 'Local, Testnet, Custom RPC' },
        { label: 'Repository', value: 'github.com/Manojkumar132006/Vada' },
      ],
      snippet: `go build -o vada .\n./vada   # Guided network setup, ABI inspection & deployment`,
    },
  },
  {
    id: 'doppio',
    moduleId: 'doppio-svm',
    title: 'Doppio',
    year: '2026',
    categories: ['systems', 'protocols'],
    badges: [
      { label: 'Rust', tone: 'cobalt' },
      { label: 'Pinocchio' },
      { label: 'LiteSVM' },
      { label: '<20KB Binary' },
    ],
    summary:
      'Zero-copy systems protocol engineered in Rust and Pinocchio under a 20KB binary footprint, enforcing strict 70% LTV invariants and verified by a 28-test LiteSVM integration suite.',
    highlights: [
      'Zero-copy Pinocchio 0.8.4 program compiled under 20KB SBF binary',
      '28-test LiteSVM integration suite (100% passing) on boundary math',
      'Every instruction path manually audited before deployment',
    ],
    githubUrl: 'https://github.com/Manojkumar132006/doppio',
    explorerUrl:
      'https://explorer.solana.com/address/4xu1Gz6G3zoEYqRffUNXcsfo4b4dDgEH5bRAm4UXmc3F?cluster=devnet',
    spec: {
      domain: 'Low-Level Rust & Verification',
      subtitle: 'Zero-copy credit amortization engine',
      overview:
        'Written in Pinocchio 0.8.4 with zero external dependencies and zero-copy deserialization. Enforces hard 70% loan-to-value invariants and automated epoch-based amortization, verified with 28 integration tests.',
      metrics: [
        { label: 'Program ID (Devnet)', value: '4xu1Gz6G3zoEYqRffUNXcsfo4b4dDgEH5bRAm4UXmc3F' },
        { label: 'Binary Footprint', value: '<20KB SBF Binary' },
        { label: 'Verification', value: '28/28 LiteSVM Tests' },
        { label: 'Account Layout', value: '72B Vault / 64B Config' },
      ],
      snippet: `# 1. Lock yield-bearing collateral\n# 2. Enforce 70% LTV boundary invariants (Tag 4)\n# 3. Automated epoch amortization (Tag 5)\ncargo test --test litesvm_suite`,
    },
  },
  {
    id: 'fort',
    moduleId: 'fort-id',
    title: 'Fort',
    year: '2026',
    categories: ['systems', 'protocols'],
    badges: [
      { label: 'Rust', tone: 'cobalt' },
      { label: 'Zero-PII' },
      { label: '57 Tests' },
    ],
    summary:
      'Enterprise identity, cryptographic asset provenance, and 64-bit role-based access control architecture featuring biometric key derivation and guardian key recovery.',
    highlights: [
      '64-bit team permission bitmasks, quorum consensus & guardian recovery',
      'Sequential provenance records for verifiable asset chain of custody',
      '57 passing tests and GDPR / DPDP zero-PII alignment',
    ],
    githubUrl: 'https://github.com/Manojkumar132006/2026PS125',
    explorerUrl:
      'https://explorer.solana.com/address/FPMb6CKZ6hnpjSZ1WgkVToZAExe5hisjJ3VjYyDnaZ6M?cluster=devnet',
    spec: {
      domain: 'Identity & Access Control Systems',
      subtitle: 'Zero-PII provenance & RBAC architecture',
      overview:
        'Provides biometric device key derivation (eliminating seed phrases), sequential provenance chains, 64-bit team role inheritance, multi-sig quorum consensus, and guardian key rotation with 57 passing tests.',
      metrics: [
        { label: 'Program ID (Devnet)', value: 'FPMb6CKZ6hnpjSZ1WgkVToZAExe5hisjJ3VjYyDnaZ6M' },
        { label: 'Test Suite', value: '57 Passing Tests' },
        { label: 'Privacy Posture', value: 'Zero-PII (GDPR / DPDP)' },
        { label: 'Access Model', value: '64-Bit Team Role Bitmasks' },
      ],
      snippet: `Identity Record   : [b"identity", controller.key()]\nAsset Provenance  : Sequential OwnershipRecord chain (seq = 0..n)\nAccess Control    : 64-bit Team Role Permission Bitmasks`,
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'upsure',
    role: 'Product Engineer',
    company: 'Upsure AI',
    location: 'Hyderabad, India',
    period: 'Jun 2026 to Aug 2026',
    current: true,
    bullets: [
      'Shipped production backend microservices across 3 insurance platforms (AMI, AMLI, IE) covering product configuration, premium rating, proposals, channels, and rules engines, with audit trails, RBAC, and field-level encryption on fault-tolerant PostgreSQL (relational + JSONB).',
      'Collaborated across multiple codebases via pull requests, rebases, and merges, integrating peer feature branches (service-request handling, SM/RM mapping logic) and resolving regressions.',
      'Built and shipped a full-stack Chrome extension automating LinkedIn outreach (decision-maker identification, contact extraction, outbound workflows) end-to-end from research to production release.',
      'Designed an AI-powered document-extraction pipeline (GLiNER NER, zero-shot learning, message queues, self-learning ingestion loop) automating structured onboarding into a centralized product library.',
    ],
    tags: ['Microservices', 'PostgreSQL JSONB', 'RBAC & Encryption', 'GLiNER NER', 'Chrome Extension'],
  },
  {
    id: 'bandiwala-cto',
    role: 'Chief Technology Officer',
    company: 'BandiWala Food Tech Pvt. Ltd.',
    companyUrl: 'https://bandiwala.co.in',
    location: 'Hyderabad, India',
    period: 'Dec 2025 to Sep 2026',
    bullets: [
      'Took a production Play Store mobile app from zero to a 4.7-star rating with 1,700+ downloads across 6 service zones in under 2 months by solo-architecting and shipping the full stack (Flutter frontend, Firebase backend, real-time order and vendor-management systems).',
      'Grew active vendor supply to 14 onboarded vendors with reduced funnel drop-off through direct field discovery and iterative onboarding UX refinement.',
    ],
    tags: ['Flutter', 'Firebase', 'Real-Time Orders', '0-to-1 Launch', 'Play Store'],
  },
  {
    id: 'bandiwala-intern',
    role: 'Founding Intern',
    company: 'BandiWala Food Tech Pvt. Ltd.',
    location: 'Hyderabad, India',
    period: 'Mar 2025 to Dec 2025',
    bullets: [
      'Defined BandiWala core market positioning by analyzing 7 competitors, identifying that incumbents impose restaurant-grade compliance on micro-vendors, the gap the product was built to close.',
    ],
    tags: ['Market Discovery', 'Product Strategy', 'Competitive Analysis'],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    title: 'Product & Full-Stack',
    items: [
      'TypeScript',
      'JavaScript',
      'React.js',
      'Next.js',
      'Flutter',
      'Node.js',
      'NestJS',
      'Express.js',
      'FastAPI',
      'Dart',
    ],
  },
  {
    title: 'AI & Developer Tooling',
    items: [
      'Python',
      'Rust',
      'LangGraph',
      'GLiNER NER',
      'Tree-sitter',
      'MCP',
      'pgvector',
      'Zero-Shot Extraction',
      'Message Queues',
    ],
  },
  {
    title: 'Backend, Data & Security',
    items: [
      'PostgreSQL (JSONB)',
      'MongoDB',
      'Firebase',
      'REST APIs',
      'Microservices',
      'RBAC',
      'Field-Level Encryption',
      'Audit Logging',
      'HMAC-SHA256',
    ],
  },
  {
    title: 'Engineering & Systems',
    items: [
      'Git (Rebase/Merge)',
      'Docker',
      'CI/CD',
      'Unit & Integration Testing',
      'Java',
      'C',
      'Go',
      'Solidity',
      'Pinocchio / Anchor',
    ],
  },
];
