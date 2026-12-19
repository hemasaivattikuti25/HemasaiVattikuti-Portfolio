export interface ProfileData {
  name: string;
  shortBrand: string;
  wordmark: string;
  positioning: string;
  statusLabel: string;
  currentRole: {
    title: string;
    organization: string;
    period: string;
  };
  location: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  resumeUrl: string;
  portraitCutout: string;
  secondaryPhoto: string;
  portfolioUrls: {
    primary: string;
    githubPages: string;
  };
  hero: {
    designation: string;
    tagline: string;
    description: string;
    highlights: string[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    tertiaryCta: { label: string; href: string };
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
  };
  education: {
    institution: string;
    degree: string;
    duration: string;
    coursework: string[];
  };
  contact: {
    eyebrow: string;
    headlineLines: string[];
    supportingText: string;
  };
}

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  detail: string;
  tech: string;
}

export interface FeaturedProject {
  slug: "getarole" | "mithra-life-os" | "orion-movers" | "drdo-dams";
  number: string;
  name: string;
  category: string;
  status: string;
  duration: string;
  role: string;
  location?: string;
  shortDescription: string;
  screenshot: string;
  screenshotAlt: string;
  liveUrl: string;
  githubUrl?: string;
  stack: string[];
  challenge: string;
  decisions: string[];
  outcomes: string[];
  diagramTitle: string;
  diagramCaption: string;
  architectureStages: ArchitectureStage[];
  caseStudy: {
    overview: string;
    problemMotivation: string;
    roleContributions: string[];
    productWalkthrough: { step: string; title: string; detail: string }[];
    systemArchitecture: string;
    technicalDecisions: { decision: string; rationale: string }[];
    challengesTradeoffs: { challenge: string; tradeoff: string }[];
    reliabilityConsiderations: string[];
    performanceOutcomes: { metric: string; note: string }[];
    lessonsLearned: string[];
    futureImprovements: string[];
  };
}

export interface AdditionalProject {
  id: string;
  name: string;
  category: string;
  duration: string;
  summary: string;
  verifiedMetric: string;
  stack: string[];
  screenshot?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface JourneyMilestone {
  id: string;
  step: string;
  period: string;
  category: "Internship" | "Product" | "Commercial" | "Current Role";
  organization: string;
  role: string;
  location: string;
  summary: string;
  highlights: string[];
  stack?: string[];
  caseStudySlug?: string;
  liveUrl?: string;
  repoUrl?: string;
  documentUrl?: string;
  documentLabel?: string;
  isCurrent?: boolean;
}

export interface SupportingRole {
  id: string;
  organization: string;
  division: string;
  role: string;
  duration: string;
  summary: string;
  documentUrl?: string;
  documentLabel?: string;
}

export interface CapabilityGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  statement: string;
}

export interface AchievementItem {
  id: string;
  placement: string;
  title: string;
  event: string;
  context: string;
  date: string;
  assetUrl?: string;
  assetLabel?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "course" | "internship";
  summary: string;
  viewerAsset?: string;
  viewerType?: "pdf" | "image";
  verifiedNote: string;
}

export interface JournalNote {
  id: string;
  date: string;
  topic: string;
  title: string;
  summary: string;
  takeaway: string;
  caseStudySlug?: string;
}
