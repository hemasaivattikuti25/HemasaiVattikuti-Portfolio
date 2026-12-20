import type { ProfileData } from "./types";

const targetStatus = "Tech Apprentice @ Target";

export const PROFILE: ProfileData = {
  name: "Hemasai Vattikuti",
  shortBrand: "Hemasai",
  wordmark: "HEMASAI.",
  positioning: "Software Engineer · Applied AI · Product Builder",
  statusLabel: targetStatus,
  currentRole: {
    title: targetStatus,
    organization: "Target Corporation India",
    period: "Present"
  },
  location: "India",
  email: "hemasaivattikuti2727@gmail.com",
  github: "https://github.com/hemasaivattikuti25",
  linkedin: "https://www.linkedin.com/in/hemasaivattikuti/",
  instagram: "https://www.instagram.com/hemasai_25",
  resumeUrl: "/resume/Hemasai_Vattikuti_Resume.pdf",
  portraitCutout: "/images/hemasai-portrait.png",
  secondaryPhoto: "/images/hemasai-profile.jpg",
  portfolioUrls: {
    primary: "https://hemasai-vattikuti-portfolio.vercel.app"
  },
  hero: {
    designation: "SOFTWARE ENGINEER · APPLIED AI · PRODUCT BUILDER",
    tagline: "Engineering intelligence. Building what comes next.",
    description:
      "I'm currently a Tech Apprentice at Target Corporation India, building software at the intersection of backend systems, applied AI and practical product engineering.",
    highlights: [
      targetStatus,
      "Former DRDO Project Intern",
      "Builder of getArole.in & Mithra Life OS"
    ],
    primaryCta: { label: "Explore my work", href: "#work" },
    secondaryCta: { label: "My professional journey", href: "#journey" },
    tertiaryCta: {
      label: "Download résumé",
      href: "/resume/Hemasai_Vattikuti_Resume.pdf"
    }
  },
  about: {
    eyebrow: "ABOUT ME",
    heading: "Thoughtful engineering, built to hold up in the real world.",
    paragraphs: [
      "I'm Hemasai Vattikuti, a software engineer currently working as a Tech Apprentice at Target Corporation India, building intelligent products and dependable backend systems.",
      "Prior to Target, my engineering work spanned database availability and backend architecture at DRDL, DRDO, independent commercial full-stack delivery for Orion Movers in New Zealand, and building live software products including getArole.in and Mithra Life OS.",
      "At Target Corporation India, I am continuing my professional growth across production software engineering, reliable system design and applied AI."
    ]
  },
  education: {
    institution: "Vellore Institute of Technology — Andhra Pradesh (VIT-AP)",
    degree: "B.Tech in Computer Science and Engineering",
    duration: "2023 – June 2027",
    coursework: [
      "Data Structures and Algorithms",
      "Machine Learning",
      "Natural Language Processing",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks"
    ]
  },
  contact: {
    eyebrow: "SOFTWARE ENGINEER · APPLIED AI · PRODUCT BUILDER",
    headlineLines: ["Let's build something", "that matters."],
    supportingText: `${targetStatus}. Open to engineering conversations, product collaborations and technical discussions.`
  }
};
