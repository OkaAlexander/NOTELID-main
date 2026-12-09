import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/common/FadeIn";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "View photos from Idea Focus programs, events, and community outreach activities across Ghana.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" />

      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <FadeIn>
            <GalleryGrid />
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
