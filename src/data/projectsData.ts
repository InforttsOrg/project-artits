export interface ProjectData {
  id: string;
  slug: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  hookQuestion: string;
  role: string;
  timeline: string;
  organization: string;
  companyUrl?: string;
  companyLogo?: string;
  keyMetric: string;
  secondaryMetric: string;
  summary: string;
  tags: string[];
  challenge: {
    context: string;
    bottleneck: string;
    whyExistingFailed: string[];
  };
  architecture: {
    overview: string;
    steps: {
      title: string;
      description: string;
      tech: string;
    }[];
  };
  metrics: {
    label: string;
    value: string;
    detail: string;
  }[];
  nextProject: {
    slug: string;
    title: string;
  };
  prevProject: {
    slug: string;
    title: string;
  };
}

export const PROJECTS_DATA: Record<string, ProjectData> = {
  mitochondria: {
    id: 'mitochondria',
    slug: 'mitochondria',
    number: '01',
    title: 'MITOCHONDRIA',
    tagline: 'Automated Trading Infrastructure & Containerized Execution Engine',
    category: 'FINANCIAL SYSTEMS & CLOUD INFRASTRUCTURE',
    hookQuestion: 'How do you run automated trading strategies in containerized Linux environments without exposing databases to the public internet, while strictly enforcing pre-trade risk controls?',
    role: 'Systems Architect & Engineer',
    timeline: '2023 - Present',
    organization: 'Infortts Inc.',
    companyUrl: 'https://infortts.site',
    keyMetric: 'Headless MT5 Engine',
    secondaryMetric: 'Private Container Network',
    summary: 'High-performance automated trading system interfacing directly with MetaTrader 5 (MT5). Containerized MT5 inside headless Linux environments to eliminate expensive Windows VM licensing, isolated PostgreSQL and vector databases within a private Docker bridge network isolated from public ingress, and built a cross-platform Flutter workstation deployed to Google Play.',
    tags: ['MetaTrader 5', 'Linux Containers', 'NATS Messaging', 'PostgreSQL (Isolated)', 'Python FastAPI', 'Flutter Desktop/Web', 'Fastlane CI/CD', 'Qdrant Vector DB'],
    challenge: {
      context: 'Automated trading algorithms for currency pairs and commodities require low-latency execution reliability, continuous uptime, and strict account risk protection. Typical retail setups run on unmanaged Windows desktops and expose database ports directly to the internet, creating severe stability and security vulnerabilities.',
      bottleneck: 'Running multiple strategy instances on standard Windows machines requires manual GUI maintenance and lacks containerized orchestration. Additionally, direct database access from trading bots creates risks of balance over-drawdown during unexpected market volatility.',
      whyExistingFailed: [
        'Traditional MT5 setups depend on manual Windows GUI sessions, preventing automated cloud deployments and orchestration.',
        'Exposing database ports on cloud virtual machines creates critical security risks for sensitive broker credentials and financial transactions.',
        'Unconstrained automated order scripts without mandatory pre-trade risk checks can cause rapid account drawdowns during flash volatility.'
      ]
    },
    architecture: {
      overview: 'Designed a secure two-tier architecture: an isolated private container network hosting databases and message brokers on a private network isolated from public ingress, fronted by a headless containerized MT5 execution engine and an internal RPC proxy.',
      steps: [
        {
          title: 'Headless Containerized MT5 Engine',
          description: 'Packaged MetaTrader 5 inside lightweight Linux containers with isolated VNC access, enabling headless execution in cloud environments without Windows VM licensing costs.',
          tech: 'Linux / Docker / MT5 Bridge'
        },
        {
          title: 'Isolated Database Proxy & Messaging',
          description: 'Internal services communicate via typed RPC over NATS JetStream. Raw external SQL access is disabled, keeping PostgreSQL and vector stores on a private container network isolated from public ingress.',
          tech: 'NATS JetStream / PostgreSQL / Qdrant'
        },
        {
          title: 'Automated Pre-Trade Risk Management',
          description: 'Every trade is evaluated against strict real-time risk policies—including maximum lot sizing, maximum daily loss, and equity drawdown thresholds—before being dispatched to the broker bridge.',
          tech: 'Python FastAPI / Risk Engine / Invariant Checks'
        },
        {
          title: 'Cross-Platform Trading Workstation (Flutter)',
          description: 'Developed a unified desktop and mobile interface for live market feeds, position tracking, and risk controls, with an automated Fastlane release pipeline.',
          tech: 'Flutter Desktop/Mobile / Fastlane / Google Play'
        }
      ]
    },
    metrics: [
      { label: 'Execution Bridge', value: 'MT5', detail: 'Headless Linux container with internal RPC bridge' },
      { label: 'Database Isolation', value: 'Private', detail: 'PostgreSQL and Qdrant kept off public ingress' },
      { label: 'Risk Policy Enforcement', value: 'Pre-Trade Checks', detail: 'Automated checks on drawdown limits and position sizing' },
      { label: 'Service Communication', value: 'Typed RPC', detail: 'NATS JetStream messaging with private database access' }
    ],
    nextProject: { slug: 'meeseeks', title: 'MEESEEKS' },
    prevProject: { slug: 'naibooking', title: 'NAIBOOKING' }
  },

  // Alias for backward compatibility if /work/zenith is accessed
  zenith: {
    id: 'mitochondria',
    slug: 'mitochondria',
    number: '01',
    title: 'MITOCHONDRIA',
    tagline: 'Automated Trading Infrastructure & Containerized Execution Engine',
    category: 'FINANCIAL SYSTEMS & CLOUD INFRASTRUCTURE',
    hookQuestion: 'How do you run automated trading strategies in containerized Linux environments without exposing databases to the public internet, while strictly enforcing pre-trade risk controls?',
    role: 'Systems Architect & Engineer',
    timeline: '2023 - Present',
    organization: 'Infortts Inc.',
    companyUrl: 'https://infortts.site',
    keyMetric: 'Headless MT5 Engine',
    secondaryMetric: 'Private Container Network',
    summary: 'High-performance automated trading system interfacing directly with MetaTrader 5 (MT5). Containerized MT5 inside headless Linux environments to eliminate expensive Windows VM licensing, isolated PostgreSQL and vector databases within a private Docker bridge network isolated from public ingress, and built a cross-platform Flutter workstation deployed to Google Play.',
    tags: ['MetaTrader 5', 'Linux Containers', 'NATS Messaging', 'PostgreSQL (Isolated)', 'Python FastAPI', 'Flutter Desktop/Web', 'Fastlane CI/CD', 'Qdrant Vector DB'],
    challenge: {
      context: 'Automated trading algorithms for currency pairs and commodities require low-latency execution reliability, continuous uptime, and strict account risk protection. Typical retail setups run on unmanaged Windows desktops and expose database ports directly to the internet, creating severe stability and security vulnerabilities.',
      bottleneck: 'Running multiple strategy instances on standard Windows machines requires manual GUI maintenance and lacks containerized orchestration. Additionally, direct database access from trading bots creates risks of balance over-drawdown during unexpected market volatility.',
      whyExistingFailed: [
        'Traditional MT5 setups depend on manual Windows GUI sessions, preventing automated cloud deployments and orchestration.',
        'Exposing database ports on cloud virtual machines creates critical security risks for sensitive broker credentials and financial transactions.',
        'Unconstrained automated order scripts without mandatory pre-trade risk checks can cause rapid account drawdowns during flash volatility.'
      ]
    },
    architecture: {
      overview: 'Designed a secure two-tier architecture: an isolated private container network hosting databases and message brokers on a private network isolated from public ingress, fronted by a headless containerized MT5 execution engine and an internal RPC proxy.',
      steps: [
        {
          title: 'Headless Containerized MT5 Engine',
          description: 'Packaged MetaTrader 5 inside lightweight Linux containers with isolated VNC access, enabling headless execution in cloud environments without Windows VM licensing costs.',
          tech: 'Linux / Docker / MT5 Bridge'
        },
        {
          title: 'Isolated Database Proxy & Messaging',
          description: 'Internal services communicate via typed RPC over NATS JetStream. Raw external SQL access is disabled, keeping PostgreSQL and vector stores on a private container network isolated from public ingress.',
          tech: 'NATS JetStream / PostgreSQL / Qdrant'
        },
        {
          title: 'Automated Pre-Trade Risk Management',
          description: 'Every trade is evaluated against strict real-time risk policies—including maximum lot sizing, maximum daily loss, and equity drawdown thresholds—before being dispatched to the broker bridge.',
          tech: 'Python FastAPI / Risk Engine / Invariant Checks'
        },
        {
          title: 'Cross-Platform Trading Workstation (Flutter)',
          description: 'Developed a unified desktop and mobile interface for live market feeds, position tracking, and risk controls, with an automated Fastlane release pipeline.',
          tech: 'Flutter Desktop/Mobile / Fastlane / Google Play'
        }
      ]
    },
    metrics: [
      { label: 'Execution Bridge', value: 'MT5', detail: 'Headless Linux container with internal RPC bridge' },
      { label: 'Database Isolation', value: 'Private', detail: 'PostgreSQL and Qdrant kept off public ingress' },
      { label: 'Risk Policy Enforcement', value: 'Pre-Trade Checks', detail: 'Automated checks on drawdown limits and position sizing' },
      { label: 'Service Communication', value: 'Typed RPC', detail: 'NATS JetStream messaging with private database access' }
    ],
    nextProject: { slug: 'meeseeks', title: 'MEESEEKS' },
    prevProject: { slug: 'naibooking', title: 'NAIBOOKING' }
  },

  meeseeks: {
    id: 'meeseeks',
    slug: 'meeseeks',
    number: '02',
    title: 'MEESEEKS',
    tagline: 'Multi-Agent AI Orchestration Framework for Automated Code Refactoring',
    category: 'AUTONOMOUS AI SYSTEMS & DEVELOPER TOOLING',
    hookQuestion: 'How can an orchestrator AI coordinate specialized code agents to refactor complex codebases without context window explosion, hallucination loops, or broken syntax?',
    role: 'AI Systems Engineer',
    timeline: '2024 - Present',
    organization: 'Orealfit & Infortts Org',
    companyUrl: 'https://orealfit.com',
    keyMetric: 'AST-Guided Context',
    secondaryMetric: 'Verification-Gated Loop',
    summary: 'Developed an automated multi-agent framework designed to handle repository-scale code refactoring and developer tooling tasks. Designed a hierarchical planner that decomposes user goals into structured dependency graphs, parses code Abstract Syntax Trees (ASTs) to prune unnecessary tokens, and validates generated changes inside isolated Docker test containers before git commits.',
    tags: ['Python', 'Multi-Agent Orchestration', 'Playwright', 'Model Context Protocol (MCP)', 'Docker Sandboxes', 'Tree-sitter AST'],
    challenge: {
      context: 'Language models often hallucinate or produce syntax errors when tasked with large repository refactors because entire files overwhelm context limits, leading to high API costs and unreliable output.',
      bottleneck: 'Injecting raw repositories into prompts causes quadratic token cost spikes, rate limit exhaustion, and broken architectural patterns.',
      whyExistingFailed: [
        'Naive text chunking retrieves fragmented snippets without understanding type hierarchies or module scope.',
        'Ungoverned recursive agent loops burn excessive API tokens without converging on verified solutions.',
        'Running generated code on the host machine poses security risks and risks corrupting local configuration.'
      ]
    },
    architecture: {
      overview: 'Separates planning from code execution using a Directed Acyclic Graph (DAG) state machine backed by isolated compiler and linter verification gates.',
      steps: [
        {
          title: 'Hierarchical Task Decomposition',
          description: 'The root orchestrator breaks complex refactoring goals into isolated, sequential subtasks with explicit dependencies.',
          tech: 'Orchestrated Task Graph'
        },
        {
          title: 'AST-Based Context Optimization',
          description: 'Parses Abstract Syntax Trees to extract only relevant interfaces, symbols, and type definitions to keep prompts focused on relevant code.',
          tech: 'Tree-sitter / Python AST'
        },
        {
          title: 'Standardized Tool Calling (MCP)',
          description: 'Equipped subagents with verified Model Context Protocol tools for headless browser testing, database queries, and git operations.',
          tech: 'Model Context Protocol (MCP)'
        },
        {
          title: 'Automated Container Test Verification',
          description: 'Runs static analysis (mypy, eslint) and unit tests inside isolated Docker containers, automatically feeding compiler errors back to the model for self-correction.',
          tech: 'Docker Engine / Podman'
        }
      ]
    },
    metrics: [
      { label: 'Context Pruning', value: 'AST-Guided', detail: 'Tree-sitter parsing trims retrieved code context' },
      { label: 'Change Validation', value: 'Automated', detail: 'Compiler and test gates validate generated changes' },
      { label: 'Task Planning', value: 'Dependency Graph', detail: 'Planner decomposes work into dependent subtasks' },
      { label: 'Execution Isolation', value: 'Docker Sandboxes', detail: 'Generated changes run inside isolated Docker containers' }
    ],
    nextProject: { slug: 'roost', title: 'ROOST' },
    prevProject: { slug: 'mitochondria', title: 'MITOCHONDRIA' }
  },

  roost: {
    id: 'roost',
    slug: 'roost',
    number: '03',
    title: 'ROOST / RENT1ST',
    tagline: 'Multi-Tenant Property Management SaaS & Financial Escrow System',
    category: 'FINTECH SAAS & DISTRIBUTED LEDGERS',
    hookQuestion: 'How do you maintain financial consistency across high-concurrency rental transactions using Go microservices?',
    role: 'Backend Engineer',
    timeline: '2023 - 2025',
    organization: 'Roost / Rent1st India',
    companyUrl: 'https://rent1st.in',
    companyLogo: '/companies/rent1st.png',
    keyMetric: 'Double-Entry Ledger',
    secondaryMetric: 'Idempotent Payments',
    summary: 'Architected and built a multi-tenant rental management and escrow platform handling high-volume rent collections and owner payouts. Engineered concurrent Go backend services with strict double-entry ledger bookkeeping, PostgreSQL advisory locks for race-condition prevention, and automated GST reconciliation.',
    tags: ['Go (Golang)', 'PostgreSQL', 'Flutter', 'Redis', 'Google Cloud Platform', 'Docker', 'Razorpay / Stripe API'],
    challenge: {
      context: 'Multi-tenant commercial and residential property management systems experience massive concurrent payment surges during month-end rent collection periods.',
      bottleneck: 'Delayed payment gateway webhooks and tenant payment retries frequently create race conditions, risking duplicate balance credits and balance discrepancies.',
      whyExistingFailed: [
        'Single-entry accounting designs fail audit compliance when handling refunds, partial payments, and security deposit deductions.',
        'Out-of-order webhook delivery from third-party payment gateways causes corrupted account balances.',
        'High database connection churn caused database saturation during morning clearing cycles.'
      ]
    },
    architecture: {
      overview: 'Engineered an event-driven double-entry accounting ledger where money transfers are recorded as immutable debit/credit journal entries with strict transactional semantics.',
      steps: [
        {
          title: 'Idempotent Payment Processing',
          description: 'Every checkout and webhook event requires a cryptographically validated idempotency key cached in Redis to eliminate duplicate transaction processing.',
          tech: 'Redis Sharded Cluster'
        },
        {
          title: 'Concurrency Control via Advisory Locks',
          description: 'Utilized PostgreSQL session-level advisory locks to serialize concurrent balance updates for individual tenant accounts without blocking unrelated users.',
          tech: 'PostgreSQL pg_locks'
        },
        {
          title: 'Double-Entry Accounting Engine',
          description: 'Every financial transfer produces matching balanced DEBIT and CREDIT journal records verified by database constraints before commit.',
          tech: 'Go / PostgreSQL Transactions'
        },
        {
          title: 'Automated Tax & Invoicing Pipeline',
          description: 'Asynchronous event workers calculate multi-state GST splits and generate digital PDF invoices sent automatically to owners and tenants.',
          tech: 'Go Microservices / Google Cloud PubSub'
        }
      ]
    },
    metrics: [
      { label: 'Multi-Tenant Design', value: 'Tenant Isolation', detail: 'One platform serving many property owners and tenants' },
      { label: 'Ledger Integrity', value: 'Balanced Journals', detail: 'Every transfer writes matching DEBIT and CREDIT entries' },
      { label: 'Webhook Deduplication', value: 'Idempotency Keys', detail: 'Cached in Redis to deduplicate checkout and webhook events' },
      { label: 'Automated Billing', value: 'Async Workers', detail: 'GST splits and PDF invoices generated by background workers' }
    ],
    nextProject: { slug: 'bighit', title: 'BIGHIT SPORTZ' },
    prevProject: { slug: 'meeseeks', title: 'MEESEEKS' }
  },

  bighit: {
    id: 'bighit',
    slug: 'bighit',
    number: '04',
    title: 'BIGHIT SPORTZ',
    tagline: 'Scalable Cloud Infrastructure & Youth Sports Scouting Platform',
    category: 'CLOUD INFRASTRUCTURE & SCALABLE BACKENDS',
    hookQuestion: 'How do you improve mobile and backend performance for a nationwide sports scouting platform during live tournament spikes?',
    role: 'Full Stack Engineer',
    timeline: '2022 - 2024',
    organization: 'BigHit Pvt Ltd (BigHit Sportz)',
    companyUrl: 'https://bighit.pro',
    companyLogo: '/companies/bighit.svg',
    keyMetric: '-80% App Bundle Size',
    secondaryMetric: '+60% Server Efficiency',
    summary: 'Led mobile performance optimization and backend cloud infrastructure modernization for India’s premier youth sports scouting platform (official partner of FC Bayern Youth Cup and Bundesliga Dream). Modernized backend services using AWS Lambda, API Gateway, Step Functions, DynamoDB, S3, Amazon Neptune and OpenSearch, and optimized React Native mobile applications.',
    tags: ['Kubernetes', 'AWS (Lambda, DynamoDB, S3, Neptune)', 'AWS IaC', 'OpenSearch', 'Docker', 'CI/CD', 'TypeScript', 'React Native'],
    challenge: {
      context: 'Legacy architecture suffered from high cloud hosting costs, bloated app bundles that were slow to download on cellular networks, and database timeouts during regional tournament registrations.',
      bottleneck: 'Complex relational database queries across player records, coaches, tournament fixtures, and match videos struggled under tournament traffic spikes.',
      whyExistingFailed: [
        'Static infrastructure was provisioned for peak tournament traffic and underutilized between events.',
        'React Native mobile bundle contained duplicate native dependencies and uncompressed assets.',
        'Relational joins could not efficiently traverse multi-degree sports networking connections between players and scouts.'
      ]
    },
    architecture: {
      overview: 'Modernized backend services on AWS using Amazon Neptune graph databases for athlete connections and OpenSearch for talent scouting, alongside containerized services on Kubernetes.',
      steps: [
        {
          title: 'Graph Database Networking (Amazon Neptune)',
          description: 'Modeled athletes, scouts, clubs, and tournament fixtures as nodes and edges in Amazon Neptune for relationship queries.',
          tech: 'AWS Neptune (Gremlin)'
        },
        {
          title: 'Talent Discovery Search (OpenSearch)',
          description: 'Indexed athlete statistics, athletic metrics, and video transcripts into OpenSearch for multi-attribute talent discovery.',
          tech: 'AWS OpenSearch Service'
        },
        {
          title: 'Containerized Services on Kubernetes',
          description: 'Ran containerized services with Docker and Kubernetes alongside AWS Lambda, API Gateway and Step Functions.',
          tech: 'Docker / Kubernetes / AWS IaC'
        },
        {
          title: 'Mobile Performance & Bundle Optimization',
          description: 'Re-engineered the mobile build pipeline with module and asset optimizations, reducing app bundle size by ~80%.',
          tech: 'TypeScript / React Native / CI/CD'
        }
      ]
    },
    metrics: [
      { label: 'Mobile App Size', value: '~ -80%', detail: 'Reduced app bundle size for faster downloads' },
      { label: 'Server Efficiency', value: '~ +60%', detail: 'Modernized mobile and backend infrastructure' },
      { label: 'Search', value: 'OpenSearch', detail: 'Full-text search over athlete and tournament data' },
      { label: 'Deployment', value: 'CI/CD', detail: 'Automated build and deployment workflows' }
    ],
    nextProject: { slug: 'naibooking', title: 'NAIBOOKING' },
    prevProject: { slug: 'roost', title: 'ROOST' }
  },

  naibooking: {
    id: 'naibooking',
    slug: 'naibooking',
    number: '05',
    title: 'NAIBOOKING',
    tagline: 'Multi-Country Salon & Spa Booking Platform',
    category: 'MULTI-TENANT SAAS & BOOKING PLATFORMS',
    hookQuestion: 'How do you run one booking platform across multiple countries — currencies, timezones and per-country rules — without forking the codebase or losing money to duplicated payouts?',
    role: 'Software Engineer — Platform & Backend',
    timeline: 'Aug 2026 – Present',
    organization: 'NaiBooking',
    keyMetric: 'Multi-Tenant, Multi-Country',
    secondaryMetric: 'Single Codebase',
    summary: 'NaiBooking is a multi-country salon and spa booking platform with a Next.js web client, a React Native (Expo) mobile app and a Node.js backend. I work across the multi-tenant architecture, the transaction ledgers that record bookings and payouts, and the AWS infrastructure provisioned with Terraform. Money movement runs through Razorpay on top of MongoDB and PostgreSQL — PostgreSQL holds the transaction ledgers, using advisory locking and idempotent payout handling so a retried or out-of-order payment event can never pay an owner twice. An in-progress globalisation effort moves currency and timezone behaviour into per-country runtime configuration so every market is served by a single codebase instead of a fork.',
    tags: ['Next.js', 'React Native (Expo)', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Redis', 'AWS', 'Terraform', 'Razorpay', 'GitHub Actions', 'PM2'],
    challenge: {
      context: 'Salon and spa businesses book staff, rooms and equipment in fixed time slots, so two customers can attempt the same slot at the same moment. Once the platform serves more than one country, the same booking also has to be correct in the local currency and the local timezone.',
      bottleneck: 'Payment webhooks retry and arrive out of order, and payout runs are triggered from more than one path. Without a strict ledger, a retry can credit or pay out twice. Copying the application per country fixes currency and timezone quickly but multiplies every future change across markets.',
      whyExistingFailed: [
        'Booking writes that check availability and then insert in separate steps let concurrent requests double-book the same slot.',
        'Payout logic driven by webhook handlers instead of a ledger cannot tell a retry from a genuinely new payment.',
        'Per-country forks of the codebase drift apart, so a fix in one market silently misses the others.',
        'Currency and timezone values hardcoded in the application layer break as soon as a new market is added.'
      ]
    },
    architecture: {
      overview: 'A single Node.js backend serves every country: tenants and their branches are isolated in the data model, booking writes are serialised against a PostgreSQL ledger with advisory locking, payouts are idempotent by key, and currency/timezone behaviour is resolved per country at runtime. Next.js serves the web client and a React Native (Expo) app serves mobile against the same API.',
      steps: [
        {
          title: 'Multi-Tenant Booking Core',
          description: 'Tenants, branches, staff and services are modelled as isolated records so one deployment serves many businesses, while availability and booking writes stay scoped to the owning tenant.',
          tech: 'Node.js / MongoDB'
        },
        {
          title: 'Transaction Ledger with Advisory Locking',
          description: 'Bookings, payments and payouts are recorded as ledger entries in PostgreSQL. Advisory locks serialise writes for a given account or slot, so concurrent requests cannot double-book a slot or interleave a balance update.',
          tech: 'PostgreSQL / Advisory Locks'
        },
        {
          title: 'Idempotent Payouts via Razorpay',
          description: 'Every payment and payout carries an idempotency key, so a retried webhook or a re-triggered payout resolves to the existing record instead of moving money twice. Razorpay handles collection; the ledger remains the source of truth.',
          tech: 'Razorpay / Idempotency Keys / Redis'
        },
        {
          title: 'Cross-Platform Clients',
          description: 'One Next.js web client and one React Native (Expo) mobile app consume the same backend API, keeping the booking and payment flows consistent across web and mobile.',
          tech: 'Next.js / React Native (Expo)'
        },
        {
          title: 'Globalisation: Per-Country Runtime Config',
          description: 'In progress: currency, timezone and per-country behaviour are resolved from runtime configuration rather than compiled per market, so new countries ship without forking the codebase.',
          tech: 'Runtime Config / Multi-Currency / Timezones'
        },
        {
          title: 'Infrastructure & Delivery',
          description: 'AWS infrastructure is provisioned with Terraform, and GitHub Actions pipelines build and deploy the Node.js services to EC2, kept running and restarted under PM2.',
          tech: 'Terraform / AWS EC2 / GitHub Actions / PM2'
        }
      ]
    },
    metrics: [
      { label: 'Payment Integrity', value: 'Idempotent', detail: 'Retried or out-of-order payment events resolve to the existing ledger entry instead of a duplicate payout' },
      { label: 'Concurrency Control', value: 'Advisory Locking', detail: 'PostgreSQL advisory locks serialise ledger writes for a slot or account during concurrent bookings' },
      { label: 'Data Layer', value: 'MongoDB + PostgreSQL', detail: 'MongoDB for application and catalogue data, PostgreSQL for transaction ledgers and payouts' },
      { label: 'Delivery', value: 'Terraform + GitHub Actions', detail: 'AWS infrastructure as code, deployed to EC2 with PM2 process management' },
      { label: 'Globalisation', value: 'In Progress', detail: 'Per-country runtime configuration for currency and timezone on a single codebase' }
    ],
    nextProject: { slug: 'mitochondria', title: 'MITOCHONDRIA' },
    prevProject: { slug: 'bighit', title: 'BIGHIT SPORTZ' }
  }
};

