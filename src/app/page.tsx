import { HeroSection } from "@/components/home/HeroSection";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { AreasCarousel } from "@/components/home/AreasCarousel";
import { BeneficiarySection } from "@/components/home/BeneficiarySection";
import { VisionSection } from "@/components/home/VisionSection";
import { StoriesPreview } from "@/components/home/StoriesPreview";
import { VolunteerForm } from "@/components/home/VolunteerForm";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhoWeAreSection />
      <AreasCarousel />
      <BeneficiarySection />
      <VisionSection />
      <StoriesPreview />
      <VolunteerForm />
    </>
  );
}
