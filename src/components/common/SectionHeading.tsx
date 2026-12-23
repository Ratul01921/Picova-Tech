import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-3xl text-center",
        className
      )}
    >
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-balance font-display text-[clamp(2.1rem,4.3vw,3.7rem)] font-bold leading-[1.04] tracking-[-0.035em] text-white">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-sm leading-relaxed text-ink-muted sm:text-base",
            align === "center" ? "mx-auto max-w-xl" : "max-w-xl"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
