import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/common/FadeIn";

export function VisionSection() {
  return (
    <section className="py-12 md:py-16 lg:py-24">
      <Container>
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900 mb-4 font-[family-name:var(--font-heading)]">
                Our Mission
              </h2>
              <p className="text-slate-600 leading-relaxed">
                To promote sustainable agricultural development through
                accessible irrigation, agricultural and food research, safe
                organic food production, innovation, food safety, public health
                initiatives, youth empowerment and economic development.
              </p>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900 mb-4 font-[family-name:var(--font-heading)]">
                Our Vision
              </h2>
              <p className="text-slate-600 leading-relaxed">
                To build a prosperous and healthy society where agriculture is
                productive and sustainable, research drives development, food is
                safe and nutritious, farmers enjoy sustainable incomes, young
                people have employable skills, and communities have access to
                economic opportunities.
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
