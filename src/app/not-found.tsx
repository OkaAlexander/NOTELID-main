import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <Container className="text-center">
        <h1 className="text-6xl font-bold text-slate-900 font-[family-name:var(--font-heading)]">
          404
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          The page you are looking for does not exist.
        </p>
        <div className="mt-8">
          <Button href="/">Back to Home</Button>
        </div>
      </Container>
    </section>
  );
}
