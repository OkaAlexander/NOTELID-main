"use client";

import Image from "next/image";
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
          <SectionHeading title="Areas of Operation" />
        </FadeIn>

        {/* Desktop: grid */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-8">
          {areasOfOperation.map((area) => (
            <FadeIn key={area.id}>
              <Card>
                <div className="relative aspect-[16/10]">
                  <Image
                    src={area.image}
                    alt={area.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-3 font-[family-name:var(--font-heading)]">
                    {area.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="lg:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {areasOfOperation.map((area) => (
                <div
                  key={area.id}
                  className="flex-[0_0_85%] min-w-0 sm:flex-[0_0_48%]"
                >
                  <Card>
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={area.image}
                        alt={area.title}
                        fill
                        className="object-cover"
                        sizes="85vw"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-slate-900 mb-2 font-[family-name:var(--font-heading)]">
                        {area.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {area.description}
                      </p>
                    </div>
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
