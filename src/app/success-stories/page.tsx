import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/common/FadeIn";
import { StoryCard } from "@/components/stories/StoryCard";
import { successStories } from "@/data/success-stories";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Read the inspiring success stories of young people empowered by Idea Focus programs across Ghana.",
};

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero title="Success Stories" />

      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {successStories.map((story) => (
              <FadeIn key={story.id}>
                <StoryCard story={story} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
