type SectionHeadingProps = {
  title: string;
  subtitle: string;
  align?: "left" | "center";
};

export function SectionHeading({ title, subtitle, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">Rockyng Enterprises</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-8 text-slate-600">{subtitle}</p>
    </div>
  );
}
