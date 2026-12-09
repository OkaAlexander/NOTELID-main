import {
  HandHelping,
  BookOpen,
  Shield,
  Zap,
  Recycle,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";

const principles = [
  {
    title: "Accessibility",
    description:
      "Making productive resources and technologies accessible and affordable.",
    icon: HandHelping,
  },
  {
    title: "Knowledge",
    description:
      "Promoting research, training, innovation and practical education.",
    icon: BookOpen,
  },
  {
    title: "Responsibility",
    description:
      "Encouraging safe food production, environmental protection and responsible resource utilisation.",
    icon: Shield,
  },
  {
    title: "Empowerment",
    description:
      "Helping individuals and communities become economically independent.",
    icon: Zap,
  },
  {
    title: "Sustainability",
    description:
      "Building programmes that can grow, generate lasting benefits and be replicated in other communities.",
    icon: Recycle,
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {principles.map((p) => (
            <FadeIn key={p.title}>
              <div className="group h-full rounded-lg bg-white border border-slate-200 p-6 transition-all duration-200 hover:border-primary-300 hover:shadow-md">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary-950 text-white transition-colors group-hover:bg-primary-800">
                  <p.icon size={22} />
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2 font-[family-name:var(--font-heading)]">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {p.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
