import type {
  AchievementItem,
  CapabilityGroup,
  CertificationItem,
  JournalNote,
  PhilosophyPrinciple
} from "./types";

export const CAPABILITIES: CapabilityGroup[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    summary:
      "Designing typed HTTP services with FastAPI, Pydantic validation, authentication boundaries, rate controls and structured error handling.",
    items: [
      "FastAPI",
      "Asynchronous Python",
      "REST APIs",
      "Pydantic",
      "JWT & bcrypt",
      "RBAC",
      "Rate Limiting",
      "TTL Caching"
    ]
  },
  {
    id: "distributed-db",
    title: "Distributed Systems & Databases",
    summary:
      "Modeling relational schemas, vector indexes and replica-set topologies with clear attention to concurrency locks and pool lifecycle.",
    items: [
      "PostgreSQL & asyncpg",
      "MongoDB Replica Sets",
      "Supabase",
      "pgvector (HNSW)",
      "Qdrant",
      "SQLAlchemy",
      "Replication & Quorum"
    ]
  },
  {
    id: "applied-ai",
    title: "Applied AI Engineering",
    summary:
      "Building practical AI pipelines using local CPU ONNX embeddings, bounded context injection, structured JSON action schemas and circuit-breaker fallbacks.",
    items: [
      "FastEmbed (ONNX)",
      "Vector Search",
      "RAG Pipelines",
      "NVIDIA NIM (Llama 3.1 70B)",
      "Gemini & Groq",
      "Structured JSON Actions",
      "Prompt Engineering"
    ]
  },
  {
    id: "product-frontend",
    title: "Product & Frontend Development",
    summary:
      "Shipping responsive web interfaces with Next.js, React and TypeScript backed by local-first state queues and clean technical SEO.",
    items: [
      "Next.js (App Router & Static Export)",
      "React 18 / 19",
      "TypeScript",
      "TanStack Query",
      "Offline-First State",
      "Technical SEO & JSON-LD"
    ]
  },
  {
    id: "infra-tools",
    title: "Cloud, Containers & Developer Tools",
    summary:
      "Containerising multi-service stacks and shipping production web apps across cloud PaaS and static edge deployments.",
    items: [
      "Docker",
      "Docker Compose",
      "Nginx",
      "Linux",
      "Git",
      "Vercel",
      "Render"
    ]
  },
  {
    id: "languages",
    title: "Programming Languages",
    summary:
      "Core languages used across backend services, relational SQL queries, web clients and coursework.",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Java"]
  }
];

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    number: "01",
    title: "Reliability is a feature.",
    statement:
      "Timeouts, circuit breakers, idempotency keys and database row locks determine whether software survives real traffic."
  },
  {
    number: "02",
    title: "Simplicity before complexity.",
    statement:
      "A deterministic regex matcher, local CPU ONNX model or plain SQL aggregate often beats distributed machinery you do not yet need."
  },
  {
    number: "03",
    title: "Distinguish implementation from aspiration.",
    statement:
      "A schema column or README target is not the same as an active, benchmarked system — honest engineering starts with verifying what the code actually executes."
  },
  {
    number: "04",
    title: "Build for real users.",
    statement:
      "Shipping live software exposes edge cases, API cost pressure and network failure modes that local demos never reveal."
  },
  {
    number: "05",
    title: "Understand the system, not just the framework.",
    statement:
      "Knowing how connection pools, JWT signature verification, replica elections and cosine indexes work underneath transfers across every stack."
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "google-cloud-hackathon",
    placement: "4th Place",
    title: "Google Cloud Hackathon",
    event: "GoogleDevs Sprint 2K25 · VIT-AP University",
    context: "486 participants",
    date: "March 2025"
  },
  {
    id: "simverse-hackathon",
    placement: "7th Place",
    title: "Simverse Hackathon",
    event: "Real-Time Physics Simulator · VIT-AP University",
    context: "490+ participants · Cash prize",
    date: "January 2026"
  },
  {
    id: "gssoc-2025",
    placement: "Contributor",
    title: "GirlScript Summer of Code 2025",
    event: "Open Source Tech Contributor · DataSentience-AIML",
    context: "FastAPI & ML repositories",
    date: "June – November 2025",
    assetUrl: "/certificates/gssoc.png",
    assetLabel: "View contributor badge"
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "vanderbilt-agents",
    title: "AI Agents and Agentic AI with Python & Generative AI",
    issuer: "Vanderbilt University (Coursera)",
    date: "October 2025",
    category: "course",
    summary:
      "Coursework covering agentic architectures, tool-calling workflows, multi-agent coordination and Python LLM integrations.",
    viewerAsset: "/certificates/Vanderbilt_AI_Agents_Certificate.pdf",
    viewerType: "pdf",
    verifiedNote: "Certificate PDF available for inspection"
  },
  {
    id: "stanford-ml",
    title: "Machine Learning Specialization (Supervised & Advanced Algorithms)",
    issuer: "Stanford University / DeepLearning.AI",
    date: "2025",
    category: "course",
    summary:
      "Supervised Machine Learning (Regression & Classification, April 2025) and Advanced Learning Algorithms (Neural Networks, Decision Trees & Ensembles, July 2025).",
    viewerAsset: "/certificates/Stanford_Advanced_ML_Certificate.pdf",
    viewerType: "pdf",
    verifiedNote: "Both Stanford specialization certificates on file"
  },
  {
    id: "packt-fastapi",
    title: "FastAPI & Backend Development",
    issuer: "Packt / Coursera",
    date: "August 2026",
    category: "course",
    summary:
      "Backend engineering program covering asynchronous FastAPI services, Pydantic validation, REST design and deployment.",
    verifiedNote: "Listed on verified résumé"
  },
  {
    id: "stanford-supervised",
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: "Stanford University / DeepLearning.AI",
    date: "April 2025",
    category: "course",
    summary:
      "Foundational supervised learning course covering linear/logistic regression, gradient descent and regularization.",
    viewerAsset: "/certificates/Stanford_Supervised_ML_Certificate.pdf",
    viewerType: "pdf",
    verifiedNote: "Certificate PDF available for inspection"
  }
];

export const JOURNAL_NOTES: JournalNote[] = [
  {
    id: "local-onnx-matching",
    date: "Architecture Note · getArole.in",
    topic: "Applied AI & FinOps",
    title: "Running 384-d FastEmbed ONNX vectors locally instead of calling paid embedding APIs",
    summary:
      "In getArole.in, parsing PDF résumés with PyMuPDF and vectorizing text in-process via BAAI/bge-small-en-v1.5 removes per-query external embedding calls and pairs cleanly with a deterministic Jaccard fallback when LLM timeouts trip the AsyncCircuitBreaker.",
    takeaway: "Keep semantic search independent of upstream LLM availability.",
    caseStudySlug: "getarole"
  },
  {
    id: "context-injection-vs-rag",
    date: "Architecture Note · Mithra Life OS",
    topic: "AI Systems & Cost Control",
    title: "Bounded prompt context injection vs. semantic RAG in production",
    summary:
      "Mithra's chat engine injects bounded live user state (up to 5 tasks, 8 habits, mood, calendar and 6 trimmed messages) plus regex local intent handling and a 4-hour client cache, while keeping vector(768) journal retrieval disabled until full relevance evaluation is ready.",
    takeaway: "Ship deterministic bounded context first; only claim RAG once real embeddings and Recall@K evals run end to end.",
    caseStudySlug: "mithra-life-os"
  },
  {
    id: "idempotent-edge-fallback",
    date: "Architecture Note · Orion Movers & DRDO",
    topic: "System Reliability",
    title: "Why fallback paths need idempotency keys and single authoritative APIs",
    summary:
      "Building an edge proxy fallback in Next.js taught me that dual writes to Supabase without idempotency keys or explicit error propagation create subtle duplicate/consistency risks — and why an authoritative persistence layer with an outbox queue is cleaner than swallowing fallback errors.",
    takeaway: "Fallback paths are only durable when writes are idempotent and failures surface clearly.",
    caseStudySlug: "orion-movers"
  }
];
