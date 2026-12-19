import type { JourneyMilestone, SupportingRole } from "./types";

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "target-india",
    step: "01",
    period: "Present",
    category: "Current Role",
    organization: "Target Corporation India",
    role: "Tech Apprentice @ Target",
    location: "India",
    summary:
      "Working at Target Corporation India as a Tech Apprentice, continuing my engineering progression across software systems and reliable application development.",
    highlights: [
      "Currently working as a Tech Apprentice at Target Corporation India alongside ongoing product engineering on getArole.in and Mithra Life OS."
    ],
    isCurrent: true
  },
  {
    id: "getarole-product",
    step: "02",
    period: "August 2026 – Present",
    category: "Product",
    organization: "getArole.in",
    role: "Creator & Full-Stack AI Engineer",
    location: "Live Web Product",
    summary:
      "Built a job discovery, semantic résumé matching and recruiter screening platform powered by local CPU FastEmbed ONNX vectors and a Two-Pass NVIDIA NIM evaluation pipeline.",
    highlights: [
      "Moved vector generation locally onto CPU with FastEmbed ONNX (BAAI/bge-small-en-v1.5, 384-d) and Supabase pgvector HNSW cosine indexing.",
      "Implemented Two-Pass Drafter–Reviewer screening on NVIDIA NIM (Llama 3.1 70B) guarded by AsyncCircuitBreaker and per-user async write mutexes."
    ],
    stack: ["Next.js 16", "FastAPI", "FastEmbed ONNX", "pgvector", "NVIDIA NIM"],
    caseStudySlug: "getarole",
    liveUrl: "https://getarole.in",
    repoUrl: "https://github.com/hemasaivattikuti25/getArole"
  },
  {
    id: "orion-movers",
    step: "03",
    period: "June – July 2026",
    category: "Commercial",
    organization: "Orion Movers",
    role: "Sole Full-Stack Developer",
    location: "New Zealand · Remote Client Delivery",
    summary:
      "Delivered a commercial web application and dispatch CRM for a New Zealand relocation business, automating quote capture into transactional email, WhatsApp alerts and lead tracking.",
    highlights: [
      "Built customer portal (Next.js 15, React 19, Photon NZ address autocomplete) and dispatch CRM (/crm) backed by FastAPI, SQLAlchemy and Supabase PostgreSQL.",
      "Implemented technical SEO (JSON-LD, canonical tags, Open Graph, geographic meta); the résumé reports Page 1 Google rankings for target New Zealand queries following launch."
    ],
    stack: ["Next.js", "FastAPI", "SQLAlchemy", "Supabase", "Resend & Twilio"],
    caseStudySlug: "orion-movers",
    liveUrl: "https://www.orionmovers.co.nz"
  },
  {
    id: "mithra-product",
    step: "04",
    period: "2025 – Present",
    category: "Product",
    organization: "Mithra Life OS",
    role: "Product Builder & Full-Stack Engineer",
    location: "Live Web Product",
    summary:
      "Designed and shipped a local-first AI productivity platform unifying tasks, habits, mood tracking, focus sessions and the Dost AI assistant — reaching 941+ authenticated users organically.",
    highlights: [
      "Built React 18 SPA with local-first state, optimistic UI, regex intent matching (<= 80 chars) and 4-hour response caching.",
      "Engineered FastAPI + asyncpg PostgreSQL backend with Firebase token verification, Row-Level Security migrations and NVIDIA NIM bounded context injection."
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "asyncpg", "Firebase Auth", "NVIDIA NIM"],
    caseStudySlug: "mithra-life-os",
    liveUrl: "https://www.mithra-lifeos.com",
    repoUrl: "https://github.com/hemasaivattikuti25/Mithra-AI-life-os"
  },
  {
    id: "drdo-drdl",
    step: "05",
    period: "August – November 2025",
    category: "Internship",
    organization: "DRDL, DRDO",
    role: "Project Intern — Backend & Distributed Systems",
    location: "Hyderabad, India · Ministry of Defence",
    summary:
      "Architected backend services and a three-member MongoDB replica-set setup for the demonstration Defence Asset Management System (DAMS v3.0) using simulated inventory records.",
    highlights: [
      "Configured a three-node MongoDB 6.0 replica set (rs0) with Docker Compose and primary-election priorities.",
      "Built FastAPI + Motor async endpoints with bcrypt hashing, HS256 JWT HttpOnly cookies, RBAC checks, SlowAPI rate limiting (100 req/min) and 60-second TTL caching.",
      "Implemented MongoDB aggregation pipelines ($match, $group, $sum, $avg, $multiply, $unwind) and a 30-second health-monitor task."
    ],
    stack: ["FastAPI", "Motor / MongoDB Replica Set", "Docker Compose", "JWT & RBAC", "Nginx"],
    caseStudySlug: "drdo-dams",
    repoUrl: "https://github.com/hemasaivattikuti25/drdo_p1",
    documentUrl: "/certificates/DRDL_HemaSai.pdf",
    documentLabel: "Internship certificate"
  }
];

export const SUPPORTING_INTERNSHIPS: SupportingRole[] = [
  {
    id: "launched-global",
    organization: "LaunchED Global",
    division: "In association with BTech Walleh",
    role: "Machine Learning Intern",
    duration: "January – July 2025",
    summary:
      "Built an end-to-end CNN image classification workflow covering dataset curation, preprocessing, hyperparameter tuning and regularization (99% test accuracy in project documentation).",
    documentUrl: "/certificates/lanched.pdf",
    documentLabel: "Completion certificate"
  },
  {
    id: "embrizon",
    organization: "Embrizon Technologies",
    division: "AI Engineering Programme",
    role: "Artificial Intelligence Intern",
    duration: "November 2024 – January 2025",
    summary:
      "Developed FastAPI backend endpoints and chatbot training pipelines, earning a Letter of Recommendation from the Founder & CEO.",
    documentUrl: "/certificates/Embrizon_Letter_of_Recommendation.pdf",
    documentLabel: "Recommendation letter"
  }
];
