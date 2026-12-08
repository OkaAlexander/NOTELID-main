interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl mx-auto text-center mb-12 ${className}`}>
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-900 font-[family-name:var(--font-heading)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-600 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
