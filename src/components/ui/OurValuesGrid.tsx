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
  bg: _bg = "default",
  kicker: _kicker = "Guiding Principles",
  headline = "Our Values",
  introCopy = "The fundamental principles that shape our culture and guide every decision.",
}: OurValuesSectionProps) {
  return (
    <section
      className={`relative py-12 sm:py-16 border-b border-neutral-200 bg-white text-black ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-black">
                {headline.includes("Principles") ? (
                  <>
                    The People and Principles Behind{" "}
                    <span className="text-black">Every Client Partnership</span>
                  </>
                ) : (
                  headline
                )}
              </h2>
            </div>
            <p className="text-black text-xs sm:text-sm max-w-md leading-relaxed">
              {introCopy}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative rounded-md border border-neutral-200 bg-neutral-200 overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px">
              {VALUES_ITEMS.map((val) => (
                <div
                  key={val.title}
                  className="group relative bg-white p-4 sm:p-5 flex flex-col justify-start h-full hover:bg-neutral-50 transition-colors duration-200"
                >
                  {/* Top accent bar on hover */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-transparent group-hover:bg-brand-red transition-colors duration-200" />

                  {/* Clean Value Emblem */}
                  <div className="relative w-full h-28 sm:h-32 rounded-sm bg-white p-1.5 sm:p-2 flex items-center justify-center mb-4">
                    <img
                      src={getAssetUrl(val.img)}
                      alt={val.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Value Title & Copy */}
                  <h3 className="text-sm sm:text-[15px] font-bold text-black mb-1.5 group-hover:text-brand-red transition-colors leading-snug">
                    {val.title}
                  </h3>

                  <p className="text-xs text-black leading-relaxed font-normal">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
