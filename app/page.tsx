import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ContactFooter } from "@/components/sections/ContactFooter";
import { CredentialsSection } from "@/components/sections/CredentialsSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { Navbar } from "@/components/sections/Navbar";
import { buildHomeJsonLd } from "@/lib/seo";

export default function HomePage() {
  const homeJsonLd = buildHomeJsonLd();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--ink-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <JourneySection />
        <FeaturedProjectsSection />
        <CapabilitiesSection compact />
        <AboutSection compact />
        <CredentialsSection compact />
      </main>
      <ContactFooter compact />
    </div>
  );
}
