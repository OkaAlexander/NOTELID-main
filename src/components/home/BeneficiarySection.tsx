import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { Card } from "@/components/ui/Card";

const principles = [
  {
    title: "Accessibility",
    description:
      "Making productive resources and technologies accessible and affordable.",
  },
  {
    title: "Knowledge",
    description:
      "Promoting research, training, innovation and practical education.",
  },
  {
    title: "Responsibility",
    description:
      "Encouraging safe food production, environmental protection and responsible resource utilisation.",
  },
  {
    title: "Empowerment",
    description:
      "Helping individuals and communities become economically independent.",
  },
  {
    title: "Sustainability",
    description:
      "Building programmes that can grow, generate lasting benefits and be replicated in other communities.",
  },
];

export function BeneficiarySection() {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-slate-50">
      <Container>
        <FadeIn>
          <SectionHeading
            title="Our Approach"
            subtitle="We believe sustainable development requires more than providing equipment or distributing agricultural inputs. Our approach is built around five principles."
          />
        </FadeIn>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {principles.map((p) => (
            <FadeIn key={p.title}>
              <Card className="p-5 h-full">
                <h3 className="text-base font-semibold text-slate-900 mb-2 font-[family-name:var(--font-heading)]">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {p.description}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
