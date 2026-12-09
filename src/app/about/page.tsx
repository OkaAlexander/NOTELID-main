import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/common/FadeIn";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Idea Focus Company Ltd, a development-oriented agricultural enterprise in Ghana contributing to sustainable agriculture, research, food safety and community development.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" />

      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/images/general/bg-3.jpg"
                  alt="Idea Focus community outreach"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900 mb-4 md:mb-6 font-[family-name:var(--font-heading)]">
                  Welcome to Idea Focus
                </h2>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  <p>
                    Idea Focus Company Ltd is a development-oriented agricultural
                    enterprise established to contribute to sustainable
                    agriculture, scientific research, food safety, public health,
                    economic empowerment and community development.
                  </p>
                  <p>
                    We believe agriculture is much more than the cultivation of
                    crops. It is a powerful instrument for creating employment,
                    reducing poverty, improving nutrition, strengthening public
                    health, promoting scientific innovation and building
                    economically independent communities.
                  </p>
                  <p>
                    Our approach integrates agricultural production with
                    research, technology, food quality assurance, safe organic
                    food production, environmental sustainability and human
                    capital development.
                  </p>
                  <p>
                    We work towards making reliable irrigation technologies
                    accessible and affordable to farmers, encouraging year-round
                    agricultural production and supporting the transition from
                    subsistence farming to productive and commercially
                    sustainable agribusiness.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Commitment to Future */}
      <section className="py-12 md:py-16 lg:py-24 bg-slate-50">
        <Container>
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900 mb-4 md:mb-6 font-[family-name:var(--font-heading)]">
                Our Commitment to the Future
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Our long-term ambition is to establish a replicable
                  agricultural and community development model that can be
                  expanded across districts and regions.
                </p>
                <p>
                  We envision productive agricultural communities supported by
                  reliable irrigation, agricultural research facilities, food
                  research and quality assurance systems, safe food production,
                  vocational training centres, youth employment opportunities and
                  community development initiatives.
                </p>
                <p>
                  We want to contribute to a future where agriculture becomes a
                  major driver of economic independence, food security, public
                  health and national prosperity.
                </p>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Partnerships */}
      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900 mb-4 md:mb-6 font-[family-name:var(--font-heading)]">
                Partnerships and Collaboration
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Idea Focus Company Ltd welcomes collaboration with government
                  institutions, District Assemblies, research institutions,
                  universities, agricultural experts, healthcare professionals,
                  development organisations, investors, private-sector
                  organisations and community leaders.
                </p>
                <p>
                  We believe partnerships, shared knowledge, research and
                  responsible investment are essential to achieving sustainable
                  development. We welcome organisations and individuals who share
                  our commitment to agricultural transformation, safe food
                  production, public health, employment creation and community
                  development.
                </p>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
