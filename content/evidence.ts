export interface ProjectEvidenceProfile {
  slug: "getarole" | "mithra-life-os" | "orion-movers" | "drdo-dams";
  displayLabel: string;
  dataBoundaryNote: string;
  verifiedImplemented: string[];
  personalContributions: string[];
  documentedUnverified: string[];
  measuredOrReportedStats: { label: string; value: string; attribution: string }[];
  plannedImprovements: string[];
}

const PROJECT_EVIDENCE_PROFILES: ProjectEvidenceProfile[] = [
  {
    slug: "getarole",
    displayLabel: "getArole.in",
    dataBoundaryNote:
      "Public showcase distinguishes live FASTAPI/Supabase job records from frontend fallback seed data (useJobs) and flags micro-benchmark numbers not backed by public load-test scripts.",
    verifiedImplemented: [
      "Next.js 16 static frontend (output: 'export', React 19, TanStack Query v5, Zustand) with useJobs triple-tier failover (FastAPI -> Supabase PostgREST -> local fallback store).",
      "FastAPI ASGI backend exposing /healthz and /readyz health probes, PyMuPDF PDF extraction, local FastEmbed ONNX (BAAI/bge-small-en-v1.5, 384-d) vectorization and NumPy cosine similarity.",
      "POST /api/v1/screener/screen hybrid blend (0.4 * vector_score + 0.6 * llm_score), 5-dimensional NVIDIA NIM (Llama 3.1 70B) rubric in llm_service.py and Drafter–Reviewer cover/bullet tailoring.",
      "6-portal ingestion orchestration (Greenhouse, Lever, Ashby, Internshala, LinkedIn, Unstop) with jittered retry backoff, dlq_rejected_records.jsonl quarantine, AsyncCircuitBreaker + Jaccard fallback, and _USER_LOCKS async mutex."
    ],
    personalContributions: [
      "Architected and built the end-to-end static web client, FastAPI matching/screening services, local ONNX embedding integration, and multi-portal ingestion worker pipeline.",
      "Designed the deterministic algorithmic Jaccard fallback and JSON-repair parsers so upstream NIM timeouts degrade gracefully."
    ],
    documentedUnverified: [
      "Sub-15ms embedding latency, <8ms HNSW vector search, <200 MB RAM footprint, and <50ms PDF parsing time appear in README/résumé documentation but lack reproducible benchmark logs in this workspace.",
      "Per-portal live listing counts (780+ Greenhouse, 250+ Ashby) and 119/119 passing test metrics are reported from prior runs rather than continuously attached CI badges here.",
      "Documentation reflects a 4-pillar README diagram vs. a 5-dimension rubric (Skills 30%, Experience 25%, Culture 15%, Location 15%, Growth 15%) in llm_service.py, and vector search in the Python screener runs via NumPy alongside Supabase PostgreSQL."
    ],
    measuredOrReportedStats: [
      {
        label: "Vector Dimension",
        value: "384-d ONNX",
        attribution: "Verified in code (BAAI/bge-small-en-v1.5 via FastEmbed)"
      },
      {
        label: "Embedding Latency / RAM",
        value: "Sub-15ms / <200 MB (Target / Résumé)",
        attribution: "Documented target on résumé & README; unverified by attached benchmark harness"
      },
      {
        label: "Automated Checks",
        value: "119 checks (Reported)",
        attribution: "Reported in project README/test summary prior to portfolio integration"
      }
    ],
    plannedImprovements: [
      "Publish reproducible latency/memory profiling scripts for embedding_service.py and unify documentation between the 4-pillar summary and 5-dimensional rubric.",
      "Surface explicit UI provenance tags distinguishing live scraped listings from seed/fallback dataset rows.",
      "Move active vector similarity filtering into indexed pgvector HNSW SQL queries as job catalog scale increases."
    ]
  },
  {
    slug: "mithra-life-os",
    displayLabel: "Mithra Life OS",
    dataBoundaryNote:
      "Distinguishes implemented local-first React state, PostgreSQL asyncpg persistence and NVIDIA NIM orchestration from disabled semantic-memory stubs; uses zero real user data.",
    verifiedImplemented: [
      "React 18 / Vite 5 SPA managing tasks, habits, focus sessions, mood logs, calendar events and DataContext.jsx optimistic client state updates.",
      "dostLocalEngine.js zero-API regex intent resolution (<= 80 chars) paired with a 4-hour localStorage response cache (skipping mutating actions, bounded at 50 entries).",
      "FastAPI backend with asyncpg pooling (min_size=1, max_size=10, PgBouncer statement_cache_size=0), Firebase Admin verify_id_token(), $1-parameterized user scoping and SELECT ... FOR UPDATE habit completion locking.",
      "Bounded ChatEngine prompt builder (<= 5 pending tasks, <= 8 habits, mood, calendar, <= 6 messages capped at 200 chars) invoking NVIDIA NIM via ai_gateway.py with structured JSON actions."
    ],
    personalContributions: [
      "Designed and shipped the full React web interface, local regex/caching layer, FastAPI backend, PostgreSQL schema/locking logic and Dost AI action protocol.",
      "Grew initial user adoption organically without paid acquisition campaigns."
    ],
    documentedUnverified: [
      "Semantic vector-memory RAG (vector(768) / memory_engine.py) is currently a disabled zero-vector/empty placeholder in the inspected code path to save API costs — NOT live vector RAG.",
      "Auth & LLM stack differs between historical materials (Gemini Flash/Pro + Docker + full LWW offline queue + Capacitor mobile described in résumé/docs vs. Firebase Auth + NVIDIA NIM + localStorage cache + asyncpg in the inspected codebase).",
      "Same-day habit locking uses SELECT ... FOR UPDATE, while full consecutive-day streak reset checks require an explicit yesterday-activity guard."
    ],
    measuredOrReportedStats: [
      {
        label: "User Milestone",
        value: "941+ authenticated users",
        attribution: "Previously reported milestone on latest résumé (organic growth, zero marketing spend; not active MAU)"
      },
      {
        label: "Alternative Repo Figure",
        value: "1,300+ mentioned in README",
        attribution: "Pending live analytics export reconciliation between résumé figure (941+) and GitHub README"
      },
      {
        label: "Context Bounds",
        value: "6 msgs / 5 tasks / 8 habits",
        attribution: "Verified constants inside ChatEngine prompt construction"
      }
    ],
    plannedImprovements: [
      "Re-enable real embedding generation + hybrid semantic memory retrieval only after running Recall@K relevance evaluations.",
      "Align README, résumé, and runtime sync queue architecture docs, and add consecutive-day streak boundary enforcement.",
      "Reconcile live Supabase/PostgreSQL user count telemetry with date-stamped analytics exports."
    ]
  },
  {
    slug: "orion-movers",
    displayLabel: "Orion Movers",
    dataBoundaryNote:
      "Public showcase covers approved commercial workflows and sanitized marketing capture; private CRM screens and security remediation items are intentionally withheld from public disclosure.",
    verifiedImplemented: [
      "Commercial Next.js 15 / React 19 website built for a New Zealand relocation business (/, /services, /areas, /quote, /about, /contact) plus authenticated /crm coordinator portal.",
      "Multi-step quote submission form with OpenStreetMap Photon New Zealand address autocomplete and local NZ street lookup.",
      "Python FastAPI service using synchronous SQLAlchemy (pool_pre_ping=True, pool_recycle=300) with Supabase PostgreSQL persistence and SlowAPI (5/min) throttling on public quote creation.",
      "Resend transactional emails and Twilio WhatsApp alerts dispatched via FastAPI BackgroundTasks with HTML escaping in the Python notification service, plus NZ LocalBusiness/MovingCompany/FAQPage JSON-LD and sitemap.xml."
    ],
    personalContributions: [
      "Acted as Sole Full-Stack Developer — handled technical architecture, UI/UX frontend, FastAPI backend, Supabase schema setup, Resend/Twilio wiring, and NZ local SEO implementation."
    ],
    documentedUnverified: [
      "Google Page 1 rankings for target Auckland/New Zealand queries were reported by the client/résumé following launch; presented strictly as a reported post-launch project outcome, not a permanent ranking guarantee.",
      "Quote submission fields (estimated_price_min, estimated_price_max, volume) currently submit 0 in inspected payloads — automated quote pricing or cubic-volume calculation is NOT advertised as live.",
      "Celery task files (tasks.py) exist in code as un-wired simulation stubs rather than active production workers; notifications run via FastAPI BackgroundTasks."
    ],
    measuredOrReportedStats: [
      {
        label: "Delivery Scope",
        value: "Sole Full-Stack Developer",
        attribution: "June – July 2026 commercial engagement (New Zealand)"
      },
      {
        label: "Search Outcome",
        value: "Reported Page 1 (Post-launch)",
        attribution: "Reported outcome on résumé/project notes; not claimed as an ongoing guaranteed SERP position"
      },
      {
        label: "Public Rate Limit",
        value: "5 requests / minute",
        attribution: "Configured in FastAPI SlowAPI quote endpoint"
      }
    ],
    plannedImprovements: [
      "Enforce unified server-side session validation and explicit error propagation across the intake API and coordinator routes.",
      "Replace cold-start Next.js edge dual-write masking with explicit outbox queuing and unified reference IDs.",
      "Add real volume/pricing estimation rules only after commercial tariff sign-off."
    ]
  },
  {
    slug: "drdo-dams",
    displayLabel: "DRDO DAMS",
    dataBoundaryNote:
      "Explicitly scopes this project to a simulated demonstration asset-management prototype built during my DRDL internship; excludes classified workflows, internal hosts and real data.",
    verifiedImplemented: [
      "5-container Docker Compose orchestration defining 3 MongoDB 6.0 containers (mongo1 prio 3, mongo2 prio 2, mongo3 prio 1), mongo-init (rs.initiate()), FastAPI API and Nginx proxy.",
      "Async FastAPI service with Motor (AsyncIOMotorClient), passlib[bcrypt] password hashing, HS256 JWT tokens, SlowAPI rate limits, and a 30-second periodic health check (monitor_health()).",
      "Server-side MongoDB aggregation pipelines (inventory-by-category, requisition-trends, top-equipment, db-metrics) paired with a 60s process-local TTL cache.",
      "Distinction between native MongoDB replica-set primary election (rs0) and DatabaseManager startup fallback to standalone mongo1."
    ],
    personalContributions: [
      "Designed and containerized the multi-node replica-set development environment, FastAPI inventory/requisition routes, aggregation pipelines and topology health endpoint during the Aug–Nov 2025 internship."
    ],
    documentedUnverified: [
      "Sub-10-second failover figure in résumé/project summaries is treated as a documented architectural target pending an automated chaos test log in the public repo.",
      "Pydantic v1 (1.10.17) is pinned in inspected requirements.txt rather than Pydantic v2 mentioned in some summaries, and top-equipment runs single-collection grouping rather than $lookup."
    ],
    measuredOrReportedStats: [
      {
        label: "Replica Topology",
        value: "3-Node rs0 Cluster",
        attribution: "Verified in Docker Compose and mongo-init configuration"
      },
      {
        label: "Failover Target",
        value: "Sub-10s (Documented Target)",
        attribution: "Reported on résumé; automated reproduction benchmark not yet committed publicly"
      },
      {
        label: "Dataset Scope",
        value: "Simulated Demonstration Data",
        attribution: "Public academic/internship demonstration; non-operational"
      }
    ],
    plannedImprovements: [
      "Migrate deprecated Motor calls to native PyMongo Async and upgrade schemas cleanly to Pydantic v2.",
      "Publish a sanitized chaos-test harness logging deterministic primary step-down and re-election timings.",
      "Complete planned authentication hardening, DTO response filtering, and async background task upgrades."
    ]
  }
];

export function getEvidenceBySlug(slug: string): ProjectEvidenceProfile | undefined {
  return PROJECT_EVIDENCE_PROFILES.find((item) => item.slug === slug);
}

export interface ExtendedJournalArticle {
  slug: string;
  id: string;
  title: string;
  topic: string;
  date: string;
  readTime: string;
  summary: string;
  takeaway: string;
  relatedProjectSlug: "getarole" | "mithra-life-os" | "orion-movers" | "drdo-dams";
  relatedProjectName: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export const EXTENDED_JOURNAL_ARTICLES: ExtendedJournalArticle[] = [
  {
    slug: "local-onnx-embeddings-getarole",
    id: "onnx-embeddings",
    title: "Running 384-d FastEmbed ONNX vectors locally instead of calling paid embedding APIs",
    topic: "Applied AI & FinOps",
    date: "Architecture Note · getArole.in",
    readTime: "3 min read",
    summary:
      "In getArole.in, parsing PDF résumés with PyMuPDF and vectorizing text in-process via BAAI/bge-small-en-v1.5 removes per-query external embedding calls and pairs cleanly with a deterministic Jaccard fallback when LLM timeouts trip the AsyncCircuitBreaker.",
    takeaway: "Keep semantic search independent of upstream LLM availability.",
    relatedProjectSlug: "getarole",
    relatedProjectName: "getArole.in",
    paragraphs: [
      "Early career-matching prototypes commonly route every résumé upload and job description straight to external embedding APIs. Even when token costs appear low per request, uncached uploads and interactive screener tweaks quickly create both latency variance and predictable bill shock.",
      "In getArole.in, uploaded PDFs are parsed into clean text via PyMuPDF and converted into 384-dimensional vectors locally inside Python using FastEmbed ONNX Runtime (BAAI/bge-small-en-v1.5) and NumPy cosine similarity. Because embeddings run alongside FastAPI on CPU threads, semantic ranking remains responsive without per-call remote API overhead.",
      "The second reliability boundary sits around the Two-Pass NVIDIA NIM Llama 3.1 70B evaluator: ScreeningService blends 40% vector similarity with 60% 5-dimensional LLM scoring, guarded by an AsyncCircuitBreaker (tripping after 5 failures with a 20s recovery window) and an algorithmic Jaccard similarity fallback when remote inference stalls."
    ],
    keyTakeaways: [
      "Decouple local retrieval scoring from remote generative LLM calls so discovery still renders during upstream model outages.",
      "Separate verified implementation details from benchmark targets until automated load harnesses run cleanly in CI."
    ]
  },
  {
    slug: "bounded-context-vs-vector-rag-mithra",
    id: "bounded-context-rag",
    title: "Bounded prompt context injection vs. semantic RAG in production",
    topic: "AI Systems & Cost Control",
    date: "Architecture Note · Mithra Life OS",
    readTime: "3 min read",
    summary:
      "Mithra's chat engine injects bounded live user state (up to 5 tasks, 8 habits, mood, calendar and 6 trimmed messages) plus regex local intent handling and a 4-hour client cache, while keeping vector(768) journal retrieval disabled until full relevance evaluation is ready.",
    takeaway:
      "Ship deterministic bounded context first; only claim RAG once real embeddings and Recall@K evals run end to end.",
    relatedProjectSlug: "mithra-life-os",
    relatedProjectName: "Mithra Life OS",
    paragraphs: [
      "Personal assistant products often over-engineer semantic memory early or silently leave empty embedding hooks running in production. In inspecting Mithra Life OS v2, an important engineering discipline stood out: keeping vector(768) journal retrieval disabled until embedding quality and Recall@K evaluation could be verified properly.",
      "Instead, Dost AI relies on two deterministic layers before touching any remote inference endpoint. First, dostLocalEngine.js resolves short conversational intents (up to 80 characters) directly via browser regex matching and caches non-mutating replies in localStorage for 4 hours (capped at 50 entries).",
      "When a query genuinely requires model synthesis, ChatEngine queries PostgreSQL via asyncpg and injects a strictly bounded snapshot: up to 5 pending tasks, 8 active habits, mood logs, schedule entries and at most 6 recent conversation messages capped at 200 characters each."
    ],
    keyTakeaways: [
      "Handle deterministic UI greetings and simple look-ups client-side before spending inference tokens.",
      "Inspect stubbed RAG modules honestly — never advertise vector-memory retrieval as live while embedding hooks return empty arrays."
    ]
  },
  {
    slug: "fallback-idempotency-single-authoritative-apis",
    id: "fallback-idempotency",
    title: "Why fallback paths need idempotency keys and single authoritative APIs",
    topic: "System Reliability",
    date: "Architecture Note · Orion Movers & DRDO",
    readTime: "4 min read",
    summary:
      "Building an edge proxy fallback in Next.js taught me that dual writes to Supabase without idempotency keys or explicit error propagation create subtle duplicate/consistency risks — and distinguishing native database consensus from app fallback logic avoids misleading claims.",
    takeaway:
      "Fallback paths are only durable when writes are idempotent, failures surface explicitly, and native failover isn't conflated with dev fallbacks.",
    relatedProjectSlug: "orion-movers",
    relatedProjectName: "Orion Movers",
    paragraphs: [
      "Across both Orion Movers (cloud cold-start proxy handling) and DRDO DAMS (replica-set startup fallback), code reviews revealed the same subtle architectural boundary: fallback convenience code behaves differently from true fault tolerance.",
      "In Orion Movers, Next.js forwards public quote requests to FastAPI and includes a Supabase fallback write path for cloud backend cold starts. Without shared idempotency keys and surfaced insert error checks, a partial timeout can diverge customer reference prefixes or mask failed database inserts behind HTTP 200 responses.",
      "Similarly, in DRDO DAMS, MongoDB's 3-node replica set (rs0) provides native majority-quorum primary election on container failure, whereas DatabaseManager's fallback to standalone mongo1 is strictly a startup aid — and documenting those two mechanisms separately keeps system claims technically accurate."
    ],
    keyTakeaways: [
      "Never swallow downstream database errors inside fallback API routes.",
      "Separate native distributed consensus (e.g., MongoDB rs0 replica elections) from application-level connection fallbacks."
    ]
  }
];
