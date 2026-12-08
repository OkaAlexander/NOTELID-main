import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";

export function BeneficiarySection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-slate-50">
      <Container>
        <FadeIn>
          <SectionHeading
            title="What it takes to be a beneficiary of NOTEL ID"
            subtitle="Must be talented, creative and innovative young passionate person who prioritizes greatness for a better future."
          />
        </FadeIn>
      </Container>
    </section>
  );
}
