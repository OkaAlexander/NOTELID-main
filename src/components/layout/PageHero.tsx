import Link from "next/link";
import { Container } from "./Container";

interface PageHeroProps {
  title: string;
  breadcrumb?: string;
}

export function PageHero({ title, breadcrumb }: PageHeroProps) {
  const crumbLabel = breadcrumb || title;

  return (
    <section className="relative bg-primary-950 py-12 md:py-20 lg:py-28">
      <div className="absolute inset-0 bg-[url('/images/hero/index-bg.jpg')] bg-cover bg-center opacity-20" />
      <Container className="relative">
        <nav className="mb-3 text-sm text-primary-200">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span className="mx-2 text-primary-400">/</span>
          <span className="text-white">{crumbLabel}</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white font-[family-name:var(--font-heading)]">
          {title}
        </h1>
      </Container>
    </section>
  );
}
