import type { ExtendedJournalArticle } from "@/content/evidence";
import { PROFILE } from "@/content/profile";
import type { FeaturedProject } from "@/content/types";

const BASE_URL = PROFILE.portfolioUrls.primary;

const SEO_IDS = {
  person: `${BASE_URL}/#person`,
  website: `${BASE_URL}/#website`,
  vitap: `${BASE_URL}/#vit-ap`
} as const;

function getCanonicalPersonNode() {
  return {
    "@type": "Person",
    "@id": SEO_IDS.person,
    name: PROFILE.name,
    alternateName: "Hemasai",
    url: BASE_URL,
    image: `${BASE_URL}${PROFILE.secondaryPhoto}`,
    email: `mailto:${PROFILE.email}`,
    jobTitle: PROFILE.positioning,
    description:
      "Hemasai Vattikuti is a Tech Apprentice at Target Corporation India and software engineer focused on backend systems, distributed databases and applied AI applications, former DRDL-DRDO Project Intern, and builder of getArole.in and Mithra Life OS.",
    worksFor: {
      "@type": "Organization",
      name: "Target Corporation India"
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Tech Apprentice @ Target",
      description:
        "Software Engineer focused on backend engineering, distributed systems and applied AI applications.",
      occupationLocation: {
        "@type": "Country",
        name: PROFILE.location
      }
    },
    homeLocation: {
      "@type": "Country",
      name: PROFILE.location
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      "@id": SEO_IDS.vitap,
      name: "Vellore Institute of Technology — Andhra Pradesh (VIT-AP)",
      sameAs: "https://vitap.ac.in/"
    },
    affiliation: {
      "@id": SEO_IDS.vitap
    },
    award: [
      "4th Place — Google Cloud Hackathon (GoogleDevs Sprint 2K25, VIT-AP, 486 participants)",
      "7th Place — Simverse Hackathon (Real-time Physics Simulator, VIT-AP, 490+ participants)"
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "AI Agents and Agentic AI with Python & Generative AI",
        credentialCategory: "Course Certificate",
        recognizedBy: { "@type": "Organization", name: "Vanderbilt University" }
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Machine Learning Specialization (Supervised & Advanced Learning Algorithms)",
        credentialCategory: "Specialization",
        recognizedBy: { "@type": "Organization", name: "Stanford University / DeepLearning.AI" }
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "FastAPI & Backend Development",
        credentialCategory: "Course Certificate",
        recognizedBy: { "@type": "Organization", name: "Packt / Coursera" }
      }
    ],
    sameAs: [
      PROFILE.github,
      PROFILE.linkedin,
      PROFILE.instagram,
      "https://getarole.in",
      "https://www.mithra-lifeos.com"
    ],
    knowsAbout: [
      "Software Engineering",
      "Backend Engineering",
      "Distributed Systems",
      "Applied AI",
      "Retrieval-Augmented Generation",
      "FastEmbed ONNX",
      "NVIDIA NIM",
      "Python",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "pgvector",
      "MongoDB Replica Sets",
      "Next.js",
      "React",
      "Docker"
    ]
  };
}

function getWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": SEO_IDS.website,
    url: BASE_URL,
    name: PROFILE.name,
    alternateName: "HEMASAI.",
    description:
      "Portfolio and engineering case studies of Hemasai Vattikuti — Tech Apprentice @ Target, Software Engineer & Applied AI Product Builder.",
    publisher: { "@id": SEO_IDS.person },
    inLanguage: "en"
  };
}

function buildBreadcrumbNode(
  idUrl: string,
  items: { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${idUrl}#breadcrumb`,
    itemListElement: items.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: crumb.path === "/" ? BASE_URL : `${BASE_URL}${crumb.path}`
    }))
  };
}

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      getWebSiteNode(),
      {
        "@type": "ProfilePage",
        "@id": `${BASE_URL}/#profilepage`,
        url: BASE_URL,
        name: "Hemasai Vattikuti | Tech Apprentice @ Target · Software Engineer",
        isPartOf: { "@id": SEO_IDS.website },
        mainEntity: { "@id": SEO_IDS.person },
        inLanguage: "en"
      },
      getPersonEntityWrapper(),
      buildBreadcrumbNode(BASE_URL, [{ name: "Home", path: "/" }])
    ]
  };
}

function getPersonEntityWrapper() {
  return getCanonicalPersonNode();
}

export function buildAboutJsonLd() {
  const url = `${BASE_URL}/about`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      getWebSiteNode(),
      getCanonicalPersonNode(),
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: "About Hemasai Vattikuti | Software Engineer · Applied AI",
        isPartOf: { "@id": SEO_IDS.website },
        mainEntity: { "@id": SEO_IDS.person },
        inLanguage: "en"
      },
      buildBreadcrumbNode(url, [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" }
      ])
    ]
  };
}

export function buildExperienceJsonLd() {
  const url = `${BASE_URL}/experience`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      getWebSiteNode(),
      getCanonicalPersonNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: "Experience & Engineering Journey | Hemasai Vattikuti",
        isPartOf: { "@id": SEO_IDS.website },
        about: { "@id": SEO_IDS.person },
        inLanguage: "en"
      },
      buildBreadcrumbNode(url, [
        { name: "Home", path: "/" },
        { name: "Experience", path: "/experience" }
      ])
    ]
  };
}

export function buildWorkHubJsonLd(projects: FeaturedProject[]) {
  const url = `${BASE_URL}/work`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      getWebSiteNode(),
      getCanonicalPersonNode(),
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Engineering Case Studies & Projects | Hemasai Vattikuti",
        isPartOf: { "@id": SEO_IDS.website },
        author: { "@id": SEO_IDS.person },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.name,
            url: `${BASE_URL}/work/${project.slug}`
          }))
        }
      },
      buildBreadcrumbNode(url, [
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" }
      ])
    ]
  };
}

export function buildCaseStudyJsonLd(project: FeaturedProject) {
  const url = `${BASE_URL}/work/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      getWebSiteNode(),
      getCanonicalPersonNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${project.name} — Engineering Case Study | Hemasai Vattikuti`,
        description: project.shortDescription,
        isPartOf: { "@id": SEO_IDS.website },
        author: { "@id": SEO_IDS.person },
        mainEntity: { "@id": `${url}#software` },
        inLanguage: "en"
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name: project.name,
        applicationCategory: project.category,
        operatingSystem: "Web",
        url: project.liveUrl,
        description: project.shortDescription,
        author: { "@id": SEO_IDS.person },
        creator: { "@id": SEO_IDS.person },
        ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
        keywords: project.stack.join(", ")
      },
      buildBreadcrumbNode(url, [
        { name: "Home", path: "/" },
        { name: "Work", path: "/work" },
        { name: project.name, path: `/work/${project.slug}` }
      ])
    ]
  };
}

export function buildJournalJsonLd(articles: ExtendedJournalArticle[]) {
  const url = `${BASE_URL}/journal`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      getWebSiteNode(),
      getCanonicalPersonNode(),
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Engineering Journal & Architecture Notes | Hemasai Vattikuti",
        isPartOf: { "@id": SEO_IDS.website },
        author: { "@id": SEO_IDS.person },
        hasPart: articles.map((article) => ({
          "@type": "TechArticle",
          "@id": `${url}#${article.slug}`,
          headline: article.title,
          description: article.summary,
          articleSection: article.topic,
          author: { "@id": SEO_IDS.person },
          url: `${url}#${article.slug}`
        })),
        inLanguage: "en"
      },
      buildBreadcrumbNode(url, [
        { name: "Home", path: "/" },
        { name: "Journal", path: "/journal" }
      ])
    ]
  };
}

export function buildContactJsonLd() {
  const url = `${BASE_URL}/contact`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      getWebSiteNode(),
      getCanonicalPersonNode(),
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "Contact Hemasai Vattikuti | Software Engineer",
        isPartOf: { "@id": SEO_IDS.website },
        mainEntity: { "@id": SEO_IDS.person },
        inLanguage: "en"
      },
      buildBreadcrumbNode(url, [
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" }
      ])
    ]
  };
}
