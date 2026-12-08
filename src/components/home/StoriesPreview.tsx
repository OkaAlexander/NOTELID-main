import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/common/FadeIn";
import { StoryCard } from "@/components/stories/StoryCard";
import { successStories } from "@/data/success-stories";

export function StoriesPreview() {
  const featured = successStories.slice(0, 3);

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-slate-50">
      <Container>
        <FadeIn>
          <SectionHeading title="Success Stories" />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {featured.map((story) => (
            <FadeIn key={story.id}>
              <StoryCard story={story} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/success-stories" variant="outline">
            View All Stories
          </Button>
        </div>
      </Container>
    </section>
  );
}
