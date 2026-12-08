import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";

export function WhoWeAreSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-slate-50">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Who are we?"
            subtitle="NOTEL ID is a non-governmental organization based in Ghana west Africa. We train talented, creative, and innovative young people to build on their potential in the areas of agriculture, Entrepreneurship, and digital technology. We provide basic needs to students in the second cycle of education and tertiary education to ensure they have a good living and happy lifestyle."
          />
        </FadeIn>
      </Container>
    </section>
  );
}
