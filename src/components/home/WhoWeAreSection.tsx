import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";

export function WhoWeAreSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-slate-50">
      <Container>
        <FadeIn>
          <SectionHeading title="Who We Are" />
          <div className="max-w-3xl mx-auto space-y-4 text-center">
            <p className="text-slate-600 leading-relaxed">
              Idea Focus Company Ltd is a development-oriented agricultural
              enterprise established to contribute to sustainable agriculture,
              scientific research, food safety, public health, economic
              empowerment and community development.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We believe agriculture is much more than the cultivation of crops.
              It is a powerful instrument for creating employment, reducing
              poverty, improving nutrition, strengthening public health,
              promoting scientific innovation and building economically
              independent communities.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Our approach integrates agricultural production with research,
              technology, food quality assurance, safe organic food production,
              environmental sustainability and human capital development.
            </p>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
