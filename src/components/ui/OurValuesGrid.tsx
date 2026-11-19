import { Reveal } from "./Animations";
import { getAssetUrl } from "../../lib/assets";

export type ValueItem = {
  title: string;
  tagline: string;
  description: string;
  img: string;
  alt: string;
};

export const VALUES_ITEMS: ValueItem[] = [
  {
    title: "Caring",
    tagline: "People first in every decision",
    description:
      "Demonstrating genuine care and empathy for our people, client goals, site safety protocols, and community well-being.",
    img: "/Values (2).png",
    alt: "Caring - People first in every decision",
  },
  {
    title: "Customer Centricity",
    tagline: "Your outcomes. Our responsibility",
    description:
      "Placing long-term client objectives and operational success at the absolute center of every architecture we design.",
    img: "/Values (4).png",
    alt: "Customer Centricity - Your outcomes. Our responsibility",
  },
  {
    title: "Entrepreneurship",
    tagline: "Own it. Drive it. Deliver it",
    description:
      "Empowering proactive ownership, agility, and pragmatic problem-solving across all engagement levels.",
    img: "/Values (3).png",
    alt: "Entrepreneurship - Own it. Drive it. Deliver it",
  },
  {
    title: "Impact",
    tagline: "Outcomes that outlast the project",
    description:
      "Focusing strictly on delivering tangible, high-value operational outcomes and measurable P&L results.",
    img: "/Values (1).png",
    alt: "Impact - Outcomes that outlast the project",
  },
  {
    title: "Integrity",
    tagline: "Do right. Always",
    description:
      "Upholding complete transparency, uncompromising business ethics, and mutual trust in every partnership.",
    img: "/Values (5).png",
    alt: "Integrity - Do right. Always",
  },
  {
    title: "Innovation",
    tagline: "Think ahead. Build what's next",
    description:
      "Continuously harnessing cloud, predictive AI, and modern software paradigms to solve complex operational bottlenecks.",
    img: "/Values (6).png",
    alt: "Innovation - Think ahead. Build what's next",
  },
];

interface OurValuesSectionProps {
  className?: string;
  bg?: "default" | "muted" | "dark";
  kicker?: string;
  headline?: string;
  introCopy?: string;
}

export function OurValuesSection({
  className = "",
  bg = "default",
  kicker = "Guiding Principles",
  headline = "Our Values",
  introCopy = "The fundamental principles that shape our culture and guide every decision.",
}: OurValuesSectionProps) {
  return (
    <section
      className={`relative py-12 sm:py-16 border-b border-border ${
        bg === "muted"
          ? "bg-muted/30"
          : bg === "dark"
          ? "section-dark bg-background"
          : "bg-background"
      } ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="text-xs uppercase tracking-[0.25em] text-brand-red font-semibold mb-2">
              {kicker}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
              {headline.includes("Principles") ? (
                <>
                  The People and Principles Behind{" "}
                  <span className="text-foreground">Every Client Partnership</span>
                </>
              ) : (
                headline
              )}
            </h2>
            <p className="text-muted-foreground text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              {introCopy}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-4.5">
          {VALUES_ITEMS.map((val, idx) => (
            <Reveal key={val.title} delay={idx * 0.04} className="h-full">
              <div
                className="group relative rounded-lg border border-border/70 bg-card p-3.5 sm:p-4.5 shadow-xs hover:border-slate-400 dark:hover:border-slate-600 transition-all flex flex-col justify-between h-full overflow-hidden"
              >
                {/* Subtle top indicator accent on hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Top index & label header */}
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11px] font-mono font-medium text-muted-foreground/70 tracking-wider">
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
                      Guiding Principle
                    </span>
                  </div>

                  {/* Clean Image Container (Framed cleanly for both light & dark mode) */}
                  <div className="relative w-full aspect-[16/10] rounded-md bg-white p-2.5 sm:p-3 flex items-center justify-center border border-slate-100 dark:border-slate-800/90 shadow-2xs mb-3.5">
                    <img
                      src={getAssetUrl(val.img)}
                      alt={val.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain max-h-[135px] transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Refined typography - Clean, sleek, professional */}
                  <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1 group-hover:text-brand-red transition-colors">
                    {val.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed font-normal">
                    {val.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
