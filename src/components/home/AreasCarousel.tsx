"use client";

import {
  Droplets,
  Microscope,
  FlaskConical,
  Sprout,
  ShieldCheck,
  HeartPulse,
  GraduationCap,
  Users,
  Globe,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/common/FadeIn";
import { areasOfOperation } from "@/data/areas-of-operation";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Droplets,
  Microscope,
  FlaskConical,
  Sprout,
  ShieldCheck,
  HeartPulse,
  GraduationCap,
  Users,
  Globe,
};

function AreaCard({ area }: { area: (typeof areasOfOperation)[number] }) {
  const Icon = iconMap[area.icon];

  return (
    <div className="group h-full rounded-lg border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-primary-300 hover:shadow-md">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary-50 text-primary-600 transition-colors group-hover:bg-primary-100">
        {Icon && <Icon size={22} />}
      </div>
      <h3 className="text-base font-semibold text-slate-900 mb-2 font-[family-name:var(--font-heading)]">
        {area.title}
      </h3>
      <p className="text-sm text-slate-500 leading-relaxed">
        {area.description}
      </p>
    </div>
  );
}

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
        <div className="hidden lg:grid lg:grid-cols-3 gap-5">
          {areasOfOperation.map((area) => (
            <FadeIn key={area.id}>
              <AreaCard area={area} />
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
                  <AreaCard area={area} />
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
