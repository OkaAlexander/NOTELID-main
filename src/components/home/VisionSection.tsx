import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";

export function VisionSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Vision Statement"
            subtitle="Our vision is to ensure every passionate person under our mentorship program has a good living standard through creativity and innovation. Poverty eradication is our key focus."
          />
        </FadeIn>
      </Container>
    </section>
  );
}
