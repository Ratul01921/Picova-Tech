import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

const differentiators = [
  {
    number: "01",
    title: "Business-Focused Solutions",
    description:
      "Every decision ties back to your real goals, audience, and budget — never building complexity for its own sake.",
    accent: "#16D9E8",
    symbol: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="13" stroke="currentColor" strokeWidth="1.6" opacity="0.4" />
        <circle cx="18" cy="18" r="6.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18" cy="18" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Creative Thinking",
    description:
      "Distinctive visual craft, clear UX structure, and thoughtful motion that give your brand an unmistakable digital edge.",
    accent: "#FF8738",
    symbol: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
        <path d="M18 4L30 18L18 32L6 18L18 4Z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M18 11L23 18L18 25L13 18L18 11Z" fill="currentColor" opacity="0.35" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Quality-Driven Engineering",
    description:
      "Semantic architecture, responsive layouts, maintainable code, and careful testing before anything reaches your customers.",
    accent: "#8B5CF6",
    symbol: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="10" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="20" y="6" width="10" height="10" rx="2.5" fill="currentColor" opacity="0.28" stroke="currentColor" strokeWidth="1.7" />
        <rect x="6" y="20" width="24" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Reliable Long-Term Support",
    description:
      "Launch is the start of the partnership. We stay responsive for updates, refinements, and next-stage product evolution.",
    accent: "#00C9A7",
    symbol: (
      <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
        <path d="M7 22C11 10 25 10 29 22" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="9" cy="23" r="3" fill="currentColor" />
        <circle cx="27" cy="23" r="3" fill="currentColor" />
        <path d="M14 25h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
  },
];

export function WhyChooseSection() {
  return (
    <section className="relative w-full overflow-x-clip border-t border-white/[0.06] bg-[#08142B] py-12 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="07 · Why Picova Tech"
              title={
                <>
                  Built Around Your Vision.{" "}
                  <span className="text-ink-muted">Driven by Clarity.</span>
                </>
              }
              description="Direct collaboration, honest scoping, and intentional craft — so you always understand what is being built and why it matters."
            />
          </Reveal>

          <div className="lg:col-span-7">
            <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
              {differentiators.map((item, idx) => (
                <Reveal key={item.number} delay={0.06 * idx}>
                  <div className="group grid items-start gap-4 py-6 transition-all duration-300 hover:translate-x-1 sm:grid-cols-12 sm:items-center sm:py-7">
                    <div className="flex items-center gap-4 sm:col-span-5">
                      <span style={{ color: item.accent }} className="shrink-0">
                        {item.symbol}
                      </span>
                      <div>
                        <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-ink-dim">
                          {item.number}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-white transition-colors group-hover:text-cyan sm:text-2xl">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-ink-muted sm:col-span-7 sm:pl-6 sm:text-[0.96rem]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
