import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Zap, Award, ArrowRight, FileText, Check, ChevronDown } from "lucide-react";
import { Reveal } from "./Animations";
import { PageHero } from "./PageHero";
import { type IndustryDetail } from "../../data/industriesData";

type IndustryTemplateProps = {
  data: IndustryDetail;
};

export function IndustryTemplate({ data }: IndustryTemplateProps) {
  const hasCaseStudies = Boolean(data.caseStudies && data.caseStudies.length > 0);

  // Default to having the first case study expanded so users immediately see the content depth
  const [openIds, setOpenIds] = useState<Set<string>>(() => {
    return new Set(hasCaseStudies && data.caseStudies![0] ? [data.caseStudies![0].id] : []);
  });

  const toggleCaseStudy = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <PageHero
        title={data.title}
        subtitle={data.subtitle}
        breadcrumbs={[
          { label: "Industries", href: "/industries" },
          { label: data.slug.replace(/-/g, " ") }
        ]}
        image={data.image}
        ctaText="Speak with Industry Practice Lead"
        ctaHref="/contact"
        secondaryCtaText={hasCaseStudies ? "View Case Studies" : undefined}
        secondaryCtaHref={hasCaseStudies ? "#case-studies" : undefined}
      />

      {/* Section 1: Overview & Challenges */}
      <section className="bg-white text-black border-b border-neutral-200 relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <Reveal>
            <div className="max-w-3xl mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-black mb-6">
                Navigating Modern{" "}
                <span className="text-black">
                  Operational Realities
                </span>
              </h2>
              <p className="text-black text-lg leading-relaxed">
                {data.overview}
              </p>
            </div>
          </Reveal>

          {/* Challenges Grid */}
          <div className="mb-4">
            <Reveal delay={0.1}>
              <h3 className="text-2xl font-bold text-black mb-8 flex items-center gap-3">
                <span className="h-[2px] w-5 bg-brand-red inline-block shrink-0" aria-hidden="true" />
                Core Industry Challenges We Solve
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {data.challenges.map((c, i) => (
                <Reveal key={c.title} delay={0.1 * i}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="rounded-md border border-neutral-200 bg-white p-6 sm:p-8 hover:border-black transition-all h-full"
                  >
                    <div className="text-xs font-bold text-brand-red uppercase tracking-wider mb-2">Challenge 0{i + 1}</div>
                    <h4 className="text-xl font-bold text-black mb-3">{c.title}</h4>
                    <p className="text-black text-sm leading-relaxed">{c.desc}</p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Proven Real-World Case Studies (MOVED UP WITH DOWNWARD ARROWS & EXPAND ON CLICK) */}
      {hasCaseStudies && (
        <section id="case-studies" className="bg-white text-black border-b border-neutral-200 relative z-10 py-14 sm:py-20 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
                <div>
                  <h2 className="text-3xl md:text-5xl font-bold text-black">
                    Industry Case Studies
                  </h2>
                </div>
                <p className="text-black text-sm sm:text-base max-w-md leading-relaxed">
                  Click any case study below to expand and explore operational challenges, our architectural solutions, and measurable P&amp;L impact.
                </p>
              </div>
            </Reveal>

            {/* Interactive Expandable Case Studies List with Downward Arrow */}
            <div className="space-y-4 sm:space-y-5">
              {data.caseStudies!.map((cs, idx) => {
                const isOpen = openIds.has(cs.id);
                return (
                  <Reveal key={cs.id} delay={idx * 0.08}>
                    <div
                      className={`rounded-md border transition-colors overflow-hidden shadow-xs ${isOpen
                        ? "border-brand-red bg-card"
                        : "border-border bg-card hover:border-black"
                        }`}
                    >
                      {/* Clickable Header with Downward Arrow Indicator */}
                      <button
                        type="button"
                        onClick={() => toggleCaseStudy(cs.id)}
                        className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none select-none group"
                        aria-expanded={isOpen}
                      >
                        <div className="flex-1 min-w-0 pr-2">
                          <div className="flex flex-wrap items-center gap-2.5 mb-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider bg-muted text-brand-red px-2.5 py-0.5 rounded-sm border border-border">
                              <FileText className="h-3.5 w-3.5" />
                              {cs.badge}
                            </span>
                            <span className="text-[11px] text-muted-foreground hidden sm:inline-block">
                              • Acceleron Domain Engagement
                            </span>
                          </div>

                          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground group-hover:text-brand-red transition-colors leading-snug">
                            {cs.title}
                          </h3>

                          {!isOpen && (
                            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1 mt-1.5">
                              {cs.challenge}
                            </p>
                          )}
                        </div>

                        {/* Downward Arrow Icon (Rotates 180deg when opened) */}
                        <div className="shrink-0 flex items-center gap-3">
                          <span className="text-xs font-semibold text-muted-foreground hidden md:inline-block">
                            {isOpen ? "Hide Details" : "View Details"}
                          </span>
                          <div
                            className={`h-9 w-9 rounded-md border flex items-center justify-center transition-all duration-300 ${isOpen
                              ? "bg-brand-red text-white border-brand-red rotate-180"
                              : "bg-white border-neutral-300 text-black group-hover:border-brand-red group-hover:text-brand-red"
                              }`}
                          >
                            <ChevronDown className="h-5 w-5 transition-transform duration-300" />
                          </div>
                        </div>
                      </button>

                      {/* Expandable Case Study Details */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={`content-${cs.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-7 pb-6 sm:pb-8 pt-2 border-t border-neutral-200">
                              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 pt-4">
                                {/* Operational Challenge */}
                                <div className="rounded-md border border-neutral-200 border-l-4 border-l-brand-red bg-white p-5 flex flex-col justify-between">
                                  <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-brand-red mb-2.5">
                                      Operational Challenge
                                    </div>
                                    <p className="text-xs sm:text-sm text-black leading-relaxed">
                                      {cs.challenge}
                                    </p>
                                  </div>
                                </div>

                                {/* Acceleron Solution */}
                                <div className="rounded-md border border-neutral-200 border-l-4 border-l-black bg-white p-5 flex flex-col justify-between">
                                  <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-black mb-2.5">
                                      Acceleron Solution
                                    </div>
                                    <p className="text-xs sm:text-sm text-black leading-relaxed">
                                      {cs.solution}
                                    </p>
                                  </div>
                                </div>

                                {/* Measurable Impact */}
                                <div className="rounded-md border border-neutral-200 border-l-4 border-l-brand-red bg-white p-5 flex flex-col justify-between">
                                  <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-brand-red mb-2.5">
                                      Measurable Impact
                                    </div>
                                    <p className="text-xs sm:text-sm text-black leading-relaxed">
                                      {cs.impact}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Acceleron Solutions */}
      <section className="bg-white text-black border-b border-neutral-200 relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-black mb-6">
                Acceleron Solutions &amp; Capabilities
              </h2>
              <p className="text-black text-lg">
                Enterprise platforms, custom applications, and domain-specific tools engineered to deliver measurable operational outcomes.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {data.solutions.map((s, idx) => (
              <Reveal key={s.title} delay={idx * 0.1}>
                <div className="group rounded-md border border-neutral-200 bg-white p-6 sm:p-8 hover:border-black transition-colors flex items-start gap-5">
                  <div className="flex items-center justify-center text-brand-red shrink-0 mt-0.5">
                    <Zap className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black group-hover:text-brand-red transition-colors mb-2">
                      {s.title}
                    </h3>
                    <p className="text-black text-sm leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Benefits & Why Acceleron */}
      <section className="bg-white text-black relative z-10 py-14 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <Reveal>
              <div>
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8">
                  Key Business Benefits
                </h2>
                <div className="space-y-3">
                  {data.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-md border border-border bg-card shadow-xs">
                      <CheckCircle2 className="h-5 w-5 text-brand-red shrink-0" />
                      <span className="text-base font-semibold text-foreground">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-md border border-neutral-200 bg-white p-8 sm:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="h-7 w-7 text-brand-red" strokeWidth={1.6} />
                  <h3 className="text-2xl font-bold text-black">Why Acceleron?</h3>
                </div>
                <ul className="space-y-4 text-sm text-black leading-relaxed mb-8">
                  {data.whyAcceleron.map((w, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-red shrink-0 mt-2" />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  hash="form"
                  className="btn btn-primary btn-lg inline-flex items-center gap-2"
                >
                  Schedule Executive Briefing <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="border-t border-neutral-200 bg-white text-black py-16">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-black mb-4">
              Ready to Transform Your Industry Operations?
            </h2>
            <p className="text-black text-base max-w-2xl mx-auto mb-8">
              Consult with our industry practice architects to benchmark your technology roadmap against sector leaders.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                hash="form"
                className="btn btn-primary btn-lg"
              >
                Schedule Executive Discovery
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
