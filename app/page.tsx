import { AboutSection } from "@/components/sections/AboutSection";
import { CareerTimeline } from "@/components/sections/CareerTimeline";
import { ContactSection } from "@/components/sections/ContactSection";
import { EducationTimeline } from "@/components/sections/EducationTimeline";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { Footer } from "@/components/sections/Footer";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";

export default function Home() {
  return (
    <main id="content">
      <HeroSection />
      <AboutSection />
      <CareerTimeline />
      <ExpertiseSection />
      <LeadershipSection />
      <EducationTimeline />
      <GallerySection />
      <ContactSection />
      <Footer />
    </main>
  );
}
