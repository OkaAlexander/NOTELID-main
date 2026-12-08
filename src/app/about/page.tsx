import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/common/FadeIn";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NOTEL ID, a Ghana-based NGO training talented young people in agriculture, entrepreneurship, and digital technology.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" />

      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/images/general/bg-3.jpg"
                  alt="NOTEL ID community outreach"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900 mb-4 md:mb-6 font-[family-name:var(--font-heading)]">
                  Welcome to NOTEL ID
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  NOTEL ID is a non-governmental organization based in Ghana
                  west Africa. We train talented, creative, and innovative young
                  people to build on their potential in the areas of agriculture,
                  Entrepreneurship, and digital technology. We provide basic
                  needs to students in the second cycle of education and tertiary
                  education to ensure they have a good living and happy
                  lifestyle.
                </p>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
