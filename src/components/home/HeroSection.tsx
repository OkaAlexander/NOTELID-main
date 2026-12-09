"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

const slides = [
  { src: "/images/slides/slide1.jpg", alt: "Idea Focus agriculture program - community farming" },
  { src: "/images/slides/newslide1.jpg", alt: "Idea Focus program activity" },
  { src: "/images/slides/slide2.jpg", alt: "Idea Focus agriculture program - harvest celebration" },
  { src: "/images/slides/newslide2.png", alt: "Idea Focus community engagement" },
  { src: "/images/slides/slide4.jpg", alt: "Idea Focus agriculture program - field training" },
  { src: "/images/slides/newslide3.jpg", alt: "Idea Focus youth empowerment" },
  { src: "/images/slides/slide5.jpg", alt: "Idea Focus agriculture program - community outreach" },
  { src: "/images/slides/slide6.jpg", alt: "Idea Focus agriculture program - field gathering" },
];

export function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });
  const [activeIndex, setActiveIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();

    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

    return () => {
      clearInterval(interval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="relative min-h-[50vh] md:min-h-[70vh] flex items-center overflow-hidden">
      {/* Carousel - using native img to avoid Next.js image compression */}
      <div className="absolute inset-0" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide) => (
            <div key={slide.src} className="relative flex-[0_0_100%] min-w-0 h-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.src}
                alt={slide.alt}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-900/50" />

      {/* Content */}
      <Container className="relative py-16 md:py-24 lg:py-32">
        <div className="max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-[family-name:var(--font-heading)]">
            Sustainable Agriculture. Research. Community Development.
          </h1>
          <p className="mt-4 md:mt-6 text-base md:text-lg text-slate-200 leading-relaxed max-w-lg">
            A development-oriented agricultural enterprise contributing to
            food safety, public health, economic empowerment and community
            development in Ghana.
          </p>
          <div className="mt-6 md:mt-8 flex flex-wrap gap-3 md:gap-4">
            <Button href="/about">Learn More</Button>
            <Button
              href="/contact"
              variant="outline"
              className="border-white text-white hover:bg-white/10 hover:text-white"
            >
              Get in Touch
            </Button>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex gap-2 mt-6 md:mt-10">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-8 bg-white"
                  : "w-4 bg-white/40 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
