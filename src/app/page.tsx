import { HeroSection } from "@/components/hero/HeroSection";
import { GlobalPresence } from "@/components/globe/GlobalPresence";
import { AboutSection } from "@/components/home/AboutSection";
import { CapabilitiesSection } from "@/components/capabilities/CapabilitiesSection";
import { VirtualTeamPricingSection } from "@/components/virtual-team/VirtualTeamPricingSection";
import { FeaturedProjects } from "@/components/projects/FeaturedProjects";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { TechnologyMarquee } from "@/components/technology/TechnologyMarquee";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { TeamSection } from "@/components/team/TeamSection";
import { TestimonialsFaqSection } from "@/components/home/TestimonialsFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <GlobalPresence />
      <AboutSection />
      <CapabilitiesSection />
      <VirtualTeamPricingSection />
      <FeaturedProjects />
      <WhyChooseSection />
      <TechnologyMarquee />
      <ProcessTimeline />
      <TeamSection />
      <TestimonialsFaqSection />
      <FinalCtaSection />
    </>
  );
}
