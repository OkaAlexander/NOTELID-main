"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/common/FadeIn";
import { areasOfOperation } from "@/data/areas-of-operation";

export function AreasCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 1024px)": { active: false },
    },
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-12 md:py-16 lg:py-24">
      <Container>
        <FadeIn>
          <SectionHeading title="Our Core Areas of Operation" />
        </FadeIn>

        {/* Desktop: 3-column grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {areasOfOperation.map((area) => (
            <FadeIn key={area.id}>
              <Card className="p-6 h-full">
                <h3 className="text-base font-semibold text-slate-900 mb-3 font-[family-name:var(--font-heading)]">
                  {area.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {area.description}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>

        {/* Mobile/Tablet: carousel */}
        <div className="lg:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {areasOfOperation.map((area) => (
                <div
                  key={area.id}
                  className="flex-[0_0_85%] min-w-0 sm:flex-[0_0_48%]"
                >
                  <Card className="p-5 h-full">
                    <h3 className="text-base font-semibold text-slate-900 mb-2 font-[family-name:var(--font-heading)]">
                      {area.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {area.description}
                    </p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-6">
            <button
              type="button"
              onClick={scrollPrev}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-slate-600 hover:bg-slate-50 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
