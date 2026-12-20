import type { AdditionalProject, FeaturedProject } from "./types";

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "getarole",
    number: "01",
    name: "getArole.in",
    category: "AI-Powered Career Technology",
    status: "Live",
    duration: "August 2026 – Present",
    role: "Creator & Full-Stack AI Engineer",
    shortDescription:
      "A talent-discovery and candidate-evaluation platform combining local FastEmbed ONNX vector matching with a Two-Pass NVIDIA NIM evaluation pipeline.",
    screenshot: "/projects/getarole.png",
    screenshotAlt: "Live interface of getArole.in showing candidate skill alignment and ranked job matches",
    liveUrl: "https://getarole.in",
    githubUrl: "https://github.com/hemasaivattikuti25/getArole",
    stack: [
      "Next.js 16",
      "React 19",
      "FastAPI",
      "PyMuPDF",
      "FastEmbed ONNX",
      "NumPy",
      "Supabase",
      "pgvector (HNSW)",
      "NVIDIA NIM (Llama 3.1 70B)"
    ],
    challenge:
      "Avoiding paid per-query cloud embedding APIs and fragile single-prompt LLM screening while aggregating multi-board ATS listings across heterogeneous portals.",
    decisions: [
      "Runs BAAI/bge-small-en-v1.5 (384-dimensional vectors) locally via FastEmbed ONNX Runtime and PyMuPDF PDF extraction, removing external embedding API calls (documented target: sub-15ms embedding latency and <200 MB RAM).",
      "Implements a Two-Pass Drafter–Reviewer workflow on NVIDIA NIM (Llama 3.1 70B) with a five-dimensional rubric (Skills Match 30%, Experience Alignment 25%, Culture Fit 15%, Location Synergy 15%, Career Growth 15%) and 0.4 vector / 0.6 LLM screener blend.",
      "Protects endpoints and scrapers with AsyncCircuitBreaker (5 failures / 20s) + algorithmic Jaccard fallback, _USER_LOCKS per-user async mutex (LRU max 5,000), 6-portal scraping with full-jitter backoff and dlq_rejected_records.jsonl."
    ],
    outcomes: [
      "Live web client statically exported via Next.js 16 with TanStack Query and triple-tier useJobs failover (FastAPI -> Supabase PostgREST -> fallback dataset).",
      "Automated test suite covering security, SDET and regression flows (119 checks documented in repository notes).",
      "Zero external embedding API spend by running 384-dimensional ONNX vectorization directly on backend CPU threads."
    ],
    diagramTitle: "getArole.in — Ingestion, Local ONNX Matching & Dual-Pass Pipeline",
    diagramCaption:
      "Flow verified against repository modules (scrapers/aggregator.py, services/parser_service.py, services/embedding_service.py, services/screening_service.py, services/llm_service.py).",
    architectureStages: [
      {
        id: "sources",
        step: "01",
        title: "Job sources",
        detail: "Greenhouse, Lever, Ashby, Internshala, LinkedIn & Unstop",
        tech: "6 Portals"
      },
      {
        id: "ingestion",
        step: "02",
        title: "Ingestion pipeline",
        detail: "Isolated workers, stealth headers, jitter backoff & DLQ quarantine",
        tech: "scrapers/aggregator.py"
      },
      {
        id: "normalization",
        step: "03",
        title: "Normalization & parsing",
        detail: "Pydantic models, PII sanitization & PyMuPDF résumé text extraction",
        tech: "Pydantic + PyMuPDF"
      },
      {
        id: "vector",
        step: "04",
        title: "Local ONNX embeddings",
        detail: "In-process 384-d BAAI/bge-small-en-v1.5 vectors & Supabase pgvector",
        tech: "FastEmbed + NumPy"
      },
      {
        id: "matching",
        step: "05",
        title: "Hybrid scoring",
        detail: "Cosine similarity mapped 1–10 (40%) + LLM evaluation (60%)",
        tech: "screening_service.py"
      },
      {
        id: "drafter-reviewer",
        step: "06",
        title: "Drafter–Reviewer AI",
        detail: "Two-Pass Llama 3.1 70B 5D rubric + AsyncCircuitBreaker Jaccard fallback",
        tech: "NVIDIA NIM 70B"
      },
      {
        id: "ui",
        step: "07",
        title: "Static Edge UI",
        detail: "Next.js 16 static export + TanStack Query triple-tier useJobs failover",
        tech: "Next.js 16"
      }
    ],
    caseStudy: {
      overview:
        "getArole.in is a live job-discovery and candidate-evaluation platform connecting aggregated career listings, local 384-dimensional résumé matching, and a Two-Pass recruiter screening pipeline.",
      problemMotivation:
        "Job listings sit fragmented across ATS boards, keyword matching misses semantically related engineering roles, and naive single-pass LLM wrappers produce inconsistent JSON or generic résumé buzzwords while racking up embedding API costs.",
      roleContributions: [
        "Built the Next.js 16 statically exported frontend (App Router, React 19, TanStack Query v5, Zustand) and useJobs triple-tier failover.",
        "Implemented the FastAPI ASGI service with /healthz and /readyz probes, token-bucket rate limiting and _USER_LOCKS per-user write mutexes.",
        "Integrated PyMuPDF résumé parsing, local FastEmbed ONNX (BAAI/bge-small-en-v1.5) cosine similarity and the POST /api/v1/screener/screen pipeline.",
        "Built the 6-platform ingestion cluster with full-jitter backoff and dlq_rejected_records.jsonl quarantine."
      ],
      productWalkthrough: [
        {
          step: "01",
          title: "Job discovery & client resilience",
          detail:
            "Explore fetches normalized listings from FastAPI (with 15s L1 stampede cache), falling back to direct Supabase PostgREST or a curated dataset if upstream stores are empty."
        },
        {
          step: "02",
          title: "Local 384-d résumé vectorization",
          detail:
            "PyMuPDF extracts text from uploaded PDFs and FastEmbed ONNX generates 384-dimensional vectors locally on CPU without calling remote embedding APIs."
        },
        {
          step: "03",
          title: "Hybrid vector + 5D rubric screening",
          detail:
            "ScreeningService converts cosine similarity to a 1–10 vector score (40% weight) and combines it with a 5-dimensional NVIDIA NIM LLM score (60% weight)."
        },
        {
          step: "04",
          title: "Two-pass Drafter–Reviewer tailoring",
          detail:
            "Pass 1 drafts role-specific highlights and cover letters; Pass 2 critiques and audits the draft, backed by regex JSON rescue and an algorithmic Jaccard fallback."
        }
      ],
      systemArchitecture:
        "The statically exported Next.js 16 frontend interacts with a FastAPI ASGI backend over HTTP. Autonomous scraper workers harvest and sanitize job records across six portals, routing failures to a JSONL DLQ. On screening or matching requests, parser_service.py and embedding_service.py generate 384-d ONNX embeddings locally, while llm_service.py invokes NVIDIA NIM (Llama 3.1 70B) inside an AsyncCircuitBreaker.",
      technicalDecisions: [
        {
          decision: "Local CPU FastEmbed ONNX (BAAI/bge-small-en-v1.5) instead of paid embedding APIs",
          rationale:
            "Eliminates per-query token billing and external embedding network round-trips while keeping embedding generation deterministic on CPU threads."
        },
        {
          decision: "Next.js 16 static export (output: 'export') + TanStack Query",
          rationale:
            "Compiles all routes to static edge assets with zero Node.js server cold starts while handling dynamic queries via FastAPI and PostgREST."
        },
        {
          decision: "Global User Mutex Registry (_USER_LOCKS, bounded LRU max 5,000) + AsyncCircuitBreaker",
          rationale:
            "Prevents concurrent profile/résumé write races per Firebase UID and fast-fails to deterministic Jaccard scoring after 5 consecutive LLM timeouts."
        }
      ],
      challengesTradeoffs: [
        {
          challenge: "Preventing LLM timeouts or malformed JSON from breaking screening flows",
          tradeoff:
            "Added multi-pass regex JSON extraction plus an algorithmic Jaccard fallback when the circuit breaker trips, trading deep LLM prose for guaranteed response availability."
        },
        {
          challenge: "Distinguishing documented performance targets from benchmarked runtime SLAs",
          tradeoff:
            "Documented claims such as sub-15ms embedding latency, <8ms HNSW search and <200 MB RAM come from repository design notes and need formal load benchmarks before being cited as audited SLAs."
        }
      ],
      reliabilityConsiderations: [
        "Each ATS scraper runs in an isolated worker with randomized browser headers, full-jitter exponential backoff and a JSONL Dead-Letter Queue (dlq_rejected_records.jsonl).",
        "Dual health probes (/healthz liveness and /readyz asserting live Supabase connectivity and 384-d vector integrity).",
        "Triple-tier frontend failover (FastAPI -> Direct Supabase PostgREST -> fallback dataset) prevents empty screens when the backend restarts."
      ],
      performanceOutcomes: [
        {
          metric: "384-d CPU",
          note: "Local FastEmbed ONNX vectors with zero external embedding API dependency"
        },
        {
          metric: "0.4 / 0.6",
          note: "Implemented hybrid blend combining cosine similarity score (40%) and 5D LLM rubric (60%)"
        },
        {
          metric: "6 Portals",
          note: "Automated ingestion across Greenhouse, Lever, Ashby, Internshala, LinkedIn & Unstop"
        }
      ],
      lessonsLearned: [
        "Separating ingestion failure isolation (per-portal workers + DLQ) from interactive query paths keeps search predictable when external boards rate-limit scrapers.",
        "Always align documentation with code revisions — e.g. catching README vs. code mismatches (4-pillar vs. 5-dimensional LLM rubric) and distinguishing documented latency claims from benchmarked measurements."
      ],
      futureImprovements: [
        "Run reproducible hardware benchmarks for p50/p95 embedding and HNSW query latencies under representative loads.",
        "Replace heuristic keyword skill extraction with richer structured parsing."
      ]
    }
  },
  {
    slug: "mithra-life-os",
    number: "02",
    name: "Mithra Life OS",
    category: "AI-Powered Personal Productivity Platform",
    status: "Live",
    duration: "2025 – Present",
    role: "Product Builder & Full-Stack Engineer",
    shortDescription:
      "A local-first personal productivity platform combining tasks, habits, mood tracking, focus sessions and a context-aware AI assistant named Dost.",
    screenshot: "/projects/mithra.png",
    screenshotAlt: "Mithra Life OS web interface showing Dost AI scheduling, energy tracking and daily focus workflow",
    liveUrl: "https://www.mithra-lifeos.com",
    githubUrl: "https://github.com/hemasaivattikuti25/Mithra-AI-life-os",
    stack: [
      "React 18",
      "Vite 5",
      "FastAPI",
      "asyncpg",
      "PostgreSQL",
      "Firebase Auth",
      "NVIDIA NIM",
      "pgvector (schema)"
    ],
    challenge:
      "Keeping tasks, habits and AI assistance responsive on spotty networks while enforcing user-scoped PostgreSQL access and bounding LLM prompt costs.",
    decisions: [
      "Centralized React state in DataContext.jsx with local-first optimistic updates and a client regex matcher (dostLocalEngine.js, <=80 chars) + 4-hour localStorage response cache (excluding state-mutating actions).",
      "FastAPI + asyncpg connection pool (min_size=1, max_size=10, PgBouncer statement_cache_size=0), Firebase Admin ID token verification, SELECT ... FOR UPDATE habit completion transactions and user-scoped $1 SQL queries.",
      "Bounded Dost AI prompt assembly (ChatEngine: max 5 pending tasks, 8 habits, mood, calendar and 6 trimmed history messages <=200 chars) routing through ai_gateway.py to NVIDIA NIM with structured JSON actions."
    ],
    outcomes: [
      "941+ authenticated users reported on résumé through organic growth with zero marketing spend.",
      "Client-side intent handling and bounded context injection keep routine greetings offline-capable and limit per-request LLM token budgets.",
      "Row-level transaction locks (SELECT ... FOR UPDATE) prevent duplicate same-day habit completion races."
    ],
    diagramTitle: "Mithra Life OS — Local-First Client & Bounded Context AI Pipeline",
    diagramCaption:
      "Architecture verified across DataContext.jsx, dostLocalEngine.js, chat_router.py, chat_engine.py, ai_gateway.py and tasks_router.py.",
    architectureStages: [
      {
        id: "client",
        step: "01",
        title: "React SPA & local cache",
        detail: "DataContext.jsx optimistic UI, localStorage persistence & 4h non-action cache",
        tech: "React 18 + Vite 5"
      },
      {
        id: "local-dost",
        step: "02",
        title: "Regex local matcher",
        detail: "Handles common short messages (<=80 chars) locally without model calls",
        tech: "dostLocalEngine.js"
      },
      {
        id: "auth-api",
        step: "03",
        title: "Authenticated FastAPI",
        detail: "Firebase Admin verify_id_token(), plan/rate gates & thin routers",
        tech: "FastAPI + Firebase"
      },
      {
        id: "chat-engine",
        step: "04",
        title: "Bounded context assembly",
        detail: "Injects up to 5 tasks, 8 habits, mood, calendar & 6 trimmed messages",
        tech: "chat_engine.py"
      },
      {
        id: "ai-gateway",
        step: "05",
        title: "Model gateway & parser",
        detail: "AsyncOpenAI NVIDIA NIM client + structured action parsing & validation",
        tech: "ai_gateway.py"
      },
      {
        id: "postgres",
        step: "06",
        title: "PostgreSQL & asyncpg",
        detail: "User-scoped parameterized SQL, SELECT FOR UPDATE & pgvector schema",
        tech: "PostgreSQL + asyncpg"
      }
    ],
    caseStudy: {
      overview:
        "Mithra Life OS unifies tasks, habits, mood tracking, focus timers, calendar events and the Dost AI assistant inside a local-first React SPA backed by an asynchronous FastAPI and PostgreSQL service.",
      problemMotivation:
        "Users bounce between fragmented task lists, habit trackers and generic chatbots that have zero visibility into their daily schedule or pending commitments — while uncached LLM calls make free personal tools unsustainable.",
      roleContributions: [
        "Built the React 18 / Vite 5 SPA with centralized DataContext.jsx state and local-first updates.",
        "Implemented dostLocalEngine.js regex matching and 4-hour client caching for zero-API-cost responses on simple intents.",
        "Engineered the FastAPI backend (main.py lifespan, asyncpg pool with PgBouncer statement_cache_size=0, Firebase Auth verification and user-scoped SQL).",
        "Implemented ChatEngine bounded context injection, ai_gateway.py NVIDIA NIM orchestration and SELECT ... FOR UPDATE habit completion transactions."
      ],
      productWalkthrough: [
        {
          step: "01",
          title: "Unified productivity workspace",
          detail:
            "Tracks tasks, habits, daily mood logs, focus durations and calendar events inside one React SPA."
        },
        {
          step: "02",
          title: "Local intent & cache layer",
          detail:
            "Short conversational intents (<=80 chars) resolve locally via regex; non-action AI replies cache for up to 4 hours per user/message key."
        },
        {
          step: "03",
          title: "Context-injected Dost AI",
          detail:
            "ChatEngine fetches the user's top 5 tasks, 8 habits, mood and calendar into a token-budgeted prompt and parses structured JSON actions (create_task, create_habit, log_mood, etc.)."
        }
      ],
      systemArchitecture:
        "The React client handles optimistic local updates and short deterministic queries locally, forwarding authenticated requests with Firebase ID tokens to FastAPI. ChatEngine assembles bounded relational context from PostgreSQL via asyncpg and calls NVIDIA NIM through ai_gateway.py. Database mutations use parameterized $1 queries and row locking (SELECT ... FOR UPDATE) for concurrent habit updates.",
      technicalDecisions: [
        {
          decision: "Bounded context injection (MAX_TASKS=5, MAX_HABITS=8, MAX_HISTORY=6, 200 chars/msg)",
          rationale:
            "Keeps prompt token size, latency and inference costs predictable instead of dumping unbounded user histories into every request."
        },
        {
          decision: "Regex local engine + excluding action-bearing responses from 4h client cache",
          rationale:
            "Avoids LLM calls for simple greetings while ensuring stale cached responses never replay state-mutating actions."
        },
        {
          decision: "PgBouncer-aware asyncpg pool (statement_cache_size=0) + SELECT ... FOR UPDATE",
          rationale:
            "Prevents prepared-statement errors behind transaction poolers and serializes competing habit-completion requests on the same row."
        }
      ],
      challengesTradeoffs: [
        {
          challenge: "Semantic journal memory RAG vs. API cost constraints",
          tradeoff:
            "While the vector(768) pgvector schema is modeled in SQL migrations, memory_engine.py and create_embedding() currently return empty/zero-vector placeholders to control API costs — so live chat uses structured state context injection rather than active semantic RAG."
        },
        {
          challenge: "Database RLS when backend role has BYPASSRLS",
          tradeoff:
            "Enforced explicit user_id = $1 filtering and workspace membership checks across SQL queries rather than relying on RLS policies alone."
        }
      ],
      reliabilityConsiderations: [
        "Transactional row locks (SELECT ... FOR UPDATE) plus same-day duplicate checks make daily habit completion idempotent.",
        "Model-generated JSON actions pass server-side schema and authenticated ownership checks — the LLM never selects user_id or runs raw SQL.",
        "Global exception handler and GET /ping health checks support controlled fallback replies without falsely claiming a failed database write succeeded."
      ],
      performanceOutcomes: [
        {
          metric: "941+",
          note: "Authenticated Firebase users reported on résumé (organic growth with zero marketing spend)"
        },
        {
          metric: "4h Cache",
          note: "Non-action client cache window paired with <=80 char local regex intent matching"
        },
        {
          metric: "Bounded",
          note: "Prompt caps (5 tasks, 8 habits, 6 messages, 200 chars) keep AI payload sizes predictable"
        }
      ],
      lessonsLearned: [
        "An LLM should propose structured actions, while deterministic backend code always decides ownership, validation and persistence.",
        "Be explicit about what is implemented vs. disabled placeholders: distinguishing structured context injection from complete vector RAG builds real engineering credibility."
      ],
      futureImprovements: [
        "Enable live 768-d embeddings in memory_engine.py with user-scoped pgvector retrieval and Recall@K evaluation.",
        "Add consecutive-day yesterday verification to habit streak logic and idempotency keys across offline replay queues."
      ]
    }
  },
  {
    slug: "orion-movers",
    number: "03",
    name: "Orion Movers",
    category: "Commercial Web Application & CRM",
    status: "Live Commercial Project",
    duration: "June – July 2026",
    role: "Sole Full-Stack Developer, Remote",
    location: "New Zealand",
    shortDescription:
      "A commercial web platform for a New Zealand moving company combining a public quote-request website, technical SEO and an internal dispatch CRM.",
    screenshot: "/projects/orion-banner.jpg",
    screenshotAlt: "Orion Movers New Zealand commercial website showing quote workflow and service offerings",
    liveUrl: "https://www.orionmovers.co.nz",
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "FastAPI",
      "SQLAlchemy",
      "Supabase PostgreSQL & Auth",
      "Resend & Twilio"
    ],
    challenge:
      "Delivering an SEO-ready public relocation website and dispatch CRM independently while routing quote submissions cleanly across Next.js, FastAPI, PostgreSQL and notification services.",
    decisions: [
      "Built public service/area/quote pages in Next.js 15 App Router with React Server Components, OpenStreetMap Photon New Zealand address autocomplete, sitemap/robots and JSON-LD (Organization, MovingCompany, FAQPage).",
      "Implemented FastAPI backend with Pydantic validation, SQLAlchemy ORM (pool_pre_ping=True, pool_recycle=300), SlowAPI rate limiting (5 req/min on quotes) and BackgroundTasks triggering HTML-escaped Resend emails and Twilio WhatsApp alerts.",
      "Built an authenticated /crm dispatch board using Supabase Auth bearer tokens and admin allowlist checks for lead status tracking (New -> Contacted -> Quote Sent -> Booked -> Completed -> Lost) and truck/crew assignment."
    ],
    outcomes: [
      "Delivered commercial public site and internal dispatch CRM end to end as sole remote developer for a New Zealand client.",
      "Automated customer confirmation, operator email and WhatsApp dispatch notifications after lead persistence.",
      "The résumé reports Page 1 Google rankings for target New Zealand queries within weeks of launch (reported outcome, not a guaranteed permanent ranking)."
    ],
    diagramTitle: "Orion Movers — Public Portal, Lead Persistence & CRM Architecture",
    diagramCaption:
      "Request flow verified against quote/page.tsx, api/v1/quotes/route.ts, backend/app/main.py, notification_service.py and crm/page.tsx.",
    architectureStages: [
      {
        id: "seo-portal",
        step: "01",
        title: "Public Next.js portal",
        detail: "RSC service/area pages, JSON-LD, sitemap & Photon NZ address suggestions",
        tech: "Next.js 15 + React 19"
      },
      {
        id: "edge-route",
        step: "02",
        title: "Quote API route",
        detail: "Forwards /api/v1/quotes to FastAPI with Supabase fallback path",
        tech: "Next.js Route Handler"
      },
      {
        id: "fastapi",
        step: "03",
        title: "FastAPI + SQLAlchemy",
        detail: "Pydantic validation, SlowAPI (5/min), pool_pre_ping & pool_recycle=300",
        tech: "FastAPI (Sync Session)"
      },
      {
        id: "notify",
        step: "04",
        title: "Async notifications",
        detail: "FastAPI BackgroundTasks sending HTML-escaped Resend emails & Twilio alerts",
        tech: "Resend + Twilio"
      },
      {
        id: "crm",
        step: "05",
        title: "Dispatch CRM (/crm)",
        detail: "Supabase Auth bearer JWT + admin allowlist for truck/crew & lead pipeline",
        tech: "Supabase Auth + CRM"
      }
    ],
    caseStudy: {
      overview:
        "Orion Movers is a commercial web platform built for a New Zealand moving company, pairing an SEO-focused public website and quote intake flow with an authenticated internal dispatch CRM.",
      problemMotivation:
        "The business needed a modern customer-facing website for Auckland and New Zealand moving queries along with a central place for coordinators to review incoming quote requests, update lead statuses and assign trucks and crews.",
      roleContributions: [
        "Built the Next.js 15 / React 19 public pages (/, /services, /areas, /quote, /about, /contact) and internal /crm dashboard.",
        "Implemented OpenStreetMap Photon address autocomplete combined with local New Zealand street suggestions.",
        "Built the FastAPI + SQLAlchemy backend, Pydantic schemas, Supabase PostgreSQL persistence and Resend/Twilio notifications.",
        "Configured technical SEO tags, JSON-LD structured data (Organization, MovingCompany, FAQPage), sitemap.xml and robots.txt."
      ],
      productWalkthrough: [
        {
          step: "01",
          title: "Regional discovery & quote intake",
          detail:
            "Customers browse Auckland/NZ services and submit move type, property size, addresses and special items through a validated React quote form."
        },
        {
          step: "02",
          title: "Backend persistence & notifications",
          detail:
            "FastAPI validates inputs, persists the QuoteRequest record in PostgreSQL and schedules owner/customer Resend emails and WhatsApp alerts via BackgroundTasks."
        },
        {
          step: "03",
          title: "Dispatch & lead CRM",
          detail:
            "Coordinators sign in via Supabase Auth to move leads across pipeline stages (New -> Contacted -> Quote Sent -> Booked -> Completed -> Lost) and assign truck capacity and crew notes."
        }
      ],
      systemArchitecture:
        "Next.js 15 serves public SEO pages and forwards quote submissions to a Python FastAPI service backed by SQLAlchemy and Supabase PostgreSQL. FastAPI commits quote rows first and schedules Resend/Twilio notifications via BackgroundTasks, while /crm sends Supabase bearer JWTs for coordinator updates.",
      technicalDecisions: [
        {
          decision: "Separate FastAPI + SQLAlchemy service paired with SQLAlchemy pool_pre_ping=True and pool_recycle=300",
          rationale:
            "Keeps Pydantic validation, notification dispatching and CRM logic modular while preventing idle TCP disconnects against managed Supabase PostgreSQL pools."
        },
        {
          decision: "Persist quote first, then schedule BackgroundTasks notifications with _esc() HTML escaping",
          rationale:
            "Guarantees customer quote records are committed before external email/SMS calls run and prevents user inputs from injecting HTML into notification emails."
        },
        {
          decision: "JSON-LD + Open Graph + canonical + geographic metadata on public Next.js pages",
          rationale:
            "Helps search engines index regional New Zealand relocation services accurately."
        }
      ],
      challengesTradeoffs: [
        {
          challenge: "Dual-write Next.js edge fallback (api/v1/quotes) vs. single authoritative persistence",
          tradeoff:
            "Adding a direct Supabase fallback in the Next.js route handler was intended to keep quote forms responsive during Render cold starts, but code review surfaced that swallowing fallback errors and generating separate reference IDs can cause consistency/duplicate-write risks — making idempotency keys and consolidating onto one authoritative API the cleaner long-term fix."
        },
        {
          challenge: "Scope accuracy between prototype fields and live behavior",
          tradeoff:
            "The quote form submits placeholder 0 values for estimated price/volume and tasks.py holds Celery simulation stubs rather than active queue workers; keeping these distinctions clear ensures only verified capabilities are claimed."
        }
      ],
      reliabilityConsiderations: [
        "SlowAPI applies a 5 requests/minute IP rate limit on public quote creation to curb automated spam.",
        "Commit-before-notify ordering ensures notification failures do not discard saved quote leads.",
        "Planned operational improvements focus on managing PostgreSQL schema evolution via Alembic migrations, aligning lead analytics strictly to New Zealand timezones, and decoupling fallback proxy handling."
      ],
      performanceOutcomes: [
        {
          metric: "End-to-End",
          note: "Public quote portal, FastAPI persistence, CRM board and Resend/Twilio notification flow delivered remotely"
        },
        {
          metric: "Page 1 (reported)",
          note: "Résumé reports Google Page 1 rankings for target New Zealand queries within weeks of launch"
        }
      ],
      lessonsLearned: [
        "Edge fallback routes are only safe when paired with shared schema validation, client idempotency keys and explicit persistence confirmation — never swallow insert errors.",
        "Server-side authentication and authorization must guard every CRM endpoint and fallback handler equally."
      ],
      futureImprovements: [
        "Consolidate lead persistence onto one authoritative API with idempotency keys and transactional outbox notification retries.",
        "Implement server-side volume/price calculation and distance matrix logic if automated quote estimation is enabled."
      ]
    }
  }
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    id: "vitap-unios",
    name: "VitAp-UniOs",
    category: "Campus RAG Assistant",
    duration: "February 2026 – Present",
    summary:
      "Campus assistant answering VIT-AP University queries across notices, timetables, fees and faculty records using hybrid Qdrant + FastEmbed ONNX retrieval and Groq Llama-3 streaming.",
    verifiedMetric: "1,492+ student queries recorded in repository",
    stack: ["Next.js", "FastAPI", "Qdrant", "FastEmbed ONNX", "Groq Llama-3", "Playwright"],
    screenshot: "/projects/vitap-logo.png",
    liveUrl: "https://vitap-rag.vercel.app",
    githubUrl: "https://github.com/hemasaivattikuti25/vitap-rag"
  },
  {
    id: "projectile-simulator",
    name: "Projectile Simulator",
    category: "Real-Time 3D Physics Simulation",
    duration: "January 2026",
    summary:
      "Interactive 3D projectile ballistics simulator built with TypeScript and React Three Fiber featuring real-time RK4 kinematics and interactive controls for the Simverse Hackathon.",
    verifiedMetric: "7th place out of 490+ participants · Simverse Hackathon",
    stack: ["TypeScript", "React Three Fiber", "RK4 Physics"],
    screenshot: "/projects/projectile-logo.png",
    liveUrl: "https://projectile-simulator-rho.vercel.app",
    githubUrl: "https://github.com/hemasaivattikuti25/Projectile-simulator"
  }
];

const DRDO_DAMS_PROJECT: FeaturedProject = {
  slug: "drdo-dams",
  number: "04",
  name: "DRDO DAMS",
  category: "Distributed Systems & Backend Demonstration",
  status: "Internship Project",
  duration: "August – November 2025",
  role: "Project Intern — Backend & Distributed Systems",
  location: "DRDL, DRDO · Hyderabad, India",
  liveUrl: "https://github.com/hemasaivattikuti25/drdo_p1",
  githubUrl: "https://github.com/hemasaivattikuti25/drdo_p1",
  screenshot: "/projects/drdo-drdl.jpg",
  screenshotAlt:
    "External entrance signage of Defence Research and Development Laboratory (DRDL), DRDO Hyderabad where DAMS v3.0 was developed using simulated inventory data",
  shortDescription:
    "A demonstration asset-management and requisition platform built during my DRDL-DRDO internship using simulated equipment datasets, pairing an asynchronous FastAPI service with a three-node MongoDB replica set and Docker Compose orchestration.",
  challenge:
    "Building an inventory and requisition workflow capable of tolerating primary database node failure and surfacing aggregate inventory insights, using simulated demonstration records rather than operational defence data.",
  decisions: [
    "Configured a three-node MongoDB 6.0 replica set (rs0) across mongo1 (priority 3), mongo2 (priority 2) and mongo3 (priority 1) initialized via an automated mongo-init container.",
    "Distinguished native replica-set primary election and oplog replication from an application-level DatabaseManager standalone connection fallback and periodic health monitor.",
    "Implemented FastAPI endpoints backed by Motor (AsyncIOMotorClient), bcrypt password hashing, JWT authentication, SlowAPI rate limiting, process-local TTL analytics caching (60s) and MongoDB aggregation pipelines."
  ],
  outcomes: [
    "Delivered a reproducible five-service Docker Compose stack (Nginx reverse proxy, FastAPI backend, React frontend and 3-node MongoDB replica set) with /health monitoring.",
    "Demonstrated automatic replica-set election mechanics and requisition status tracking using simulated demonstration equipment records.",
    "Documented concrete post-internship security and async driver hardening targets, including migrating deprecated Motor drivers to PyMongo Async."
  ],
  stack: [
    "Python",
    "FastAPI",
    "MongoDB 6.0 (rs0)",
    "Motor Async",
    "Docker Compose",
    "Nginx",
    "JWT & bcrypt",
    "SlowAPI"
  ],
  diagramTitle:
    "DRDO DAMS — 3-Node MongoDB Replica Set (rs0) & FastAPI Demonstration Flow",
  diagramCaption:
    "Publicly releasable architectural topology built with simulated asset records; excludes internal laboratory configurations and unverified failover SLAs.",
  architectureStages: [
    {
      id: "nginx-gateway",
      step: "01",
      title: "Nginx Gateway",
      tech: "Reverse proxy",
      detail:
        "Routes API requests (/api/ and /health) to the FastAPI container and serves the built client bundle."
    },
    {
      id: "fastapi-motor",
      step: "02",
      title: "FastAPI Service",
      tech: "Motor + SlowAPI",
      detail:
        "Handles inventory, requisition, analytics and periodic 30s health monitoring behind rate-limiting and JWT cookie middleware."
    },
    {
      id: "db-manager",
      step: "03",
      title: "DatabaseManager",
      tech: "rs0 + fallback",
      detail:
        "Connects to the 3-member replica set (mongo1:27017, mongo2:27017, mongo3:27017) with a standalone mongo1 initialization fallback."
    },
    {
      id: "mongo-primary",
      step: "04",
      title: "mongo1 (Primary)",
      tech: "Priority 3 · R/W",
      detail:
        "Processes primary writes, updates the oplog and runs aggregation pipelines for dashboard analytics."
    },
    {
      id: "mongo-secondaries",
      step: "05",
      title: "mongo2 & mongo3",
      tech: "Priority 2 & 1",
      detail:
        "Replicate oplog mutations and participate in native replica-set election when a primary becomes unreachable."
    }
  ],
  caseStudy: {
    overview:
      "DRDO DAMS is a demonstration asset-management and equipment requisition system engineered during my Project Internship at the Defence Research and Development Laboratory (DRDL, DRDO) in Hyderabad. The public codebase operates purely on simulated inventory and requisition data to model high-availability database replication and backend workflows without exposing confidential defence systems.",
    problemMotivation:
      "Single-instance databases create a single point of failure for inventory tracking and internal requisition workflows. The project focused on learning how multi-node MongoDB replica sets, Docker networking, asynchronous FastAPI handlers and aggregation pipelines work together under simulated node loss.",
    roleContributions: [
      "Configured the multi-container Docker Compose stack spanning 3 MongoDB nodes, a one-shot mongo-init replica initializer, FastAPI backend and Nginx gateway.",
      "Implemented inventory CRUD endpoints, multi-stage requisition workflows (pending, approved, rejected, returned), role checks and bcrypt/JWT auth.",
      "Built MongoDB aggregation pipelines (inventory-by-category, requisition-trends, top-equipment and db-metrics) paired with a 60-second in-memory TTL cache.",
      "Implemented DatabaseManager startup health probes and a 30-second periodic replica-set topology monitor (/health)."
    ],
    productWalkthrough: [
      {
        step: "01",
        title: "Container & replica-set bootstrap",
        detail:
          "Docker Compose launches mongo1, mongo2 and mongo3 on port 27017 inside a shared bridge network, after which mongo-init executes rs.initiate() with weighted node priorities (3, 2, 1)."
      },
      {
        step: "02",
        title: "Authenticated asset & requisition workflow",
        detail:
          "Signed-in users browse simulated inventory items and submit equipment requisitions, while reviewer actions transition status records."
      },
      {
        step: "03",
        title: "Aggregation analytics & topology health check",
        detail:
          "Admin views query server-side MongoDB aggregation pipelines cached briefly in process memory alongside /health replica-set member state."
      }
    ],
    systemArchitecture:
      "HTTP traffic enters through Nginx and dispatches to an asynchronous FastAPI server connected via Motor to a 3-node MongoDB 6.0 replica set (rs0). DatabaseManager attempts a full replicaSet=rs0 connection and falls back to standalone mongo1 if the replica handshake is unavailable during local startup, distinct from native MongoDB election during runtime failover.",
    technicalDecisions: [
      {
        decision: "Three-node MongoDB replica set (rs0) with asymmetric priorities (3 / 2 / 1)",
        rationale:
          "Ensures deterministic primary preference under normal operation while preserving majority quorum (2 of 3 nodes) for automatic election if the primary container stops."
      },
      {
        decision: "Distinguishing native replica failover from application startup fallback",
        rationale:
          "MongoDB's replica-set heartbeat/election mechanism handles runtime primary replacement automatically, whereas DatabaseManager's standalone connection fallback is only a development-time startup guard."
      },
      {
        decision: "Server-side MongoDB aggregation pipelines with 60s process-local TTL cache",
        rationale:
          "Aggregating counts and requisition trends directly inside MongoDB avoids transferring full simulated collections to Python for summary dashboards."
      }
    ],
    challengesTradeoffs: [
      {
        challenge: "Node-loss simulation vs. independent SLA benchmarking",
        tradeoff:
          "Sub-10-second failover targets appear in project documentation and résumé summaries; however, without reproducible benchmark harnesses in the public repository, runtime latency is treated as an unverified target rather than an audited SLA."
      },
      {
        challenge: "Process-local TTL cache & legacy dependencies in an internship prototype",
        tradeoff:
          "Inspecting the repository surfaced that Pydantic v1 was pinned despite README notes mentioning v2, Motor is deprecated in favor of PyMongo Async, and process-local caching assumes a single Python worker."
      }
    ],
    reliabilityConsiderations: [
      "Majority quorum remains intact with 2 of 3 MongoDB containers running, preventing split-brain writes when one node drops.",
      "SlowAPI rate limiting (100/min configured) and JWT HttpOnly cookie patterns establish foundational API protections.",
      "Scoped as an internal academic/internship prototype; production deployment would require strict response filtering, server-side role enforcement and async email queues."
    ],
    performanceOutcomes: [
      {
        metric: "3-Node Topology",
        note: "Working Docker Compose configuration defining rs0 members (mongo1, mongo2, mongo3) and automated initiation."
      },
      {
        metric: "Sub-10s Failover (Documented Target)",
        note: "Reported in project summary and résumé; reproducible automated failover harness not yet published in the public repo."
      },
      {
        metric: "Public Demonstration Scope",
        note: "Uses simulated non-classified records; internal laboratory environments and real datasets remain strictly excluded."
      }
    ],
    lessonsLearned: [
      "Distinguish native database consensus protocols (MongoDB replica-set elections) accurately from application fallback helpers when explaining high availability.",
      "Keep security defaults strict even in demonstration codebases — role assignment, secret defaults and DTO field filtering matter from commit one."
    ],
    futureImprovements: [
      "Migrate deprecated Motor client calls to PyMongo's native asynchronous driver and upgrade Pydantic models cleanly to v2.",
      "Add an automated docker-compose chaos test script capturing timestamped primary step-down and re-election logs.",
      "Introduce strict registration role whitelists, minimal response DTO schemas, non-blocking async email dispatch and ownership checks across all API routes."
    ]
  }
};

export const ALL_CASE_STUDIES: FeaturedProject[] = [
  ...FEATURED_PROJECTS,
  DRDO_DAMS_PROJECT
];

export function getCaseStudyBySlug(slug: string): FeaturedProject | undefined {
  return ALL_CASE_STUDIES.find((project) => project.slug === slug);
}
